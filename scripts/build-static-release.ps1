[CmdletBinding()]
param(
  [string]$OutputPath = 'dist/lessonglyph-static.zip',
  [switch]$Force
)

$ErrorActionPreference = 'Stop'
$repositoryRoot = Split-Path -Parent $PSScriptRoot
$sourceRoot = Join-Path $repositoryRoot 'src'
if (-not (Test-Path -LiteralPath $sourceRoot -PathType Container)) {
  throw "Static source directory not found: $sourceRoot"
}
$repositoryLicense = Join-Path $repositoryRoot 'LICENSE'
$staticLicense = Join-Path $sourceRoot 'LICENSE'
if (-not (Test-Path -LiteralPath $repositoryLicense -PathType Leaf) -or -not (Test-Path -LiteralPath $staticLicense -PathType Leaf)) {
  throw 'The Apache-2.0 license must exist in both the repository root and static source tree.'
}
if ((Get-FileHash -LiteralPath $repositoryLicense -Algorithm SHA256).Hash -ne (Get-FileHash -LiteralPath $staticLicense -Algorithm SHA256).Hash) {
  throw 'The root and static-source Apache-2.0 license copies differ.'
}
$linkedSourcePaths = @(Get-ChildItem -LiteralPath $sourceRoot -Recurse -Force | Where-Object {
  ($_.Attributes -band [IO.FileAttributes]::ReparsePoint) -ne 0
})
if ($linkedSourcePaths.Count) {
  $linkedPaths = $linkedSourcePaths | ForEach-Object { $_.FullName }
  throw "Static source tree contains reparse points, which are not allowed in a release package: $($linkedPaths -join ', ')"
}

$outputFile = if ([IO.Path]::IsPathRooted($OutputPath)) { $OutputPath } else { Join-Path $repositoryRoot $OutputPath }
$outputFile = [IO.Path]::GetFullPath($outputFile)
$outputDirectory = Split-Path -Parent $outputFile
$outputStem = [IO.Path]::GetFileNameWithoutExtension($outputFile)
$sbomFile = Join-Path $outputDirectory "$outputStem.cdx.json"
$sourcePrefix = [IO.Path]::GetFullPath($sourceRoot).TrimEnd([IO.Path]::DirectorySeparatorChar) + [IO.Path]::DirectorySeparatorChar
if ($outputFile.StartsWith($sourcePrefix, [StringComparison]::OrdinalIgnoreCase)) {
  throw 'The release archive must be written outside src/.'
}
$manifestFile = "$outputFile.sha256"
if ((Test-Path -LiteralPath $outputFile) -or (Test-Path -LiteralPath $manifestFile) -or (Test-Path -LiteralPath $sbomFile)) {
  if (-not $Force) { throw "Output already exists. Pass -Force to replace it: $outputFile" }
}

$indexPath = Join-Path $sourceRoot 'index.html'
$workerPath = Join-Path $sourceRoot 'sw.js'
$index = [IO.File]::ReadAllText($indexPath)
$worker = [IO.File]::ReadAllText($workerPath)
$appMatch = [regex]::Match($index, 'app\.js\?v=(\d+)')
$styleMatch = [regex]::Match($index, 'styles\.css\?v=(\d+)')
$cacheMatch = [regex]::Match($worker, "const CACHE = 'lessonglyph-shell-v(\d+)'\s*;")
if (-not $appMatch.Success -or -not $styleMatch.Success -or -not $cacheMatch.Success) {
  throw 'Could not read the app, stylesheet, and service-worker versions.'
}
$appVersion = $appMatch.Groups[1].Value
$styleVersion = $styleMatch.Groups[1].Value
$shellVersion = $cacheMatch.Groups[1].Value
if ($worker -notmatch [regex]::Escape("'./app.js?v=$appVersion'") -or
    $worker -notmatch [regex]::Escape("'./styles.css?v=$styleVersion'")) {
  throw "Version mismatch: index.html uses app v$appVersion / CSS v$styleVersion, which do not match the service-worker shell entries. Align index.html and sw.js before packaging."
}

# The web manifest resolves paths relative to its own URL. Validate these
# references too so a root-relative or escaping URL cannot break subdirectory hosting.
$webManifestPath = Join-Path $sourceRoot 'manifest.webmanifest'
if (-not (Test-Path -LiteralPath $webManifestPath -PathType Leaf)) {
  throw 'The installable web manifest is missing from src/.'
}
try {
  $webManifest = [IO.File]::ReadAllText($webManifestPath) | ConvertFrom-Json
} catch {
  throw "The web manifest is not valid JSON: $($_.Exception.Message)"
}
function Get-ManifestRelativeFilePath([string]$value, [string]$label, [switch]$AllowQuery) {
  if ([string]::IsNullOrWhiteSpace($value) -or $value.StartsWith('/') -or $value.StartsWith('\') -or
      $value.Contains('\') -or $value -match '^[A-Za-z][A-Za-z0-9+.-]*:' -or $value.StartsWith('//')) {
    throw "$label must be an app-relative URL."
  }
  if (-not $AllowQuery -and ($value.Contains('?') -or $value.Contains('#'))) {
    throw "$label must not contain a query or fragment."
  }
  $urlPath = ($value -split '[?#]', 2)[0]
  $decodedPath = [Uri]::UnescapeDataString($urlPath)
  if ($decodedPath.Contains('\') -or $decodedPath.Split('/') -contains '..') {
    throw "$label must not escape the app directory."
  }
  return $decodedPath
}
foreach ($field in @('id', 'start_url', 'scope')) {
  $value = [string]$webManifest.$field
  if ([string]::IsNullOrWhiteSpace($value)) { throw "The web manifest is missing $field." }
  $null = Get-ManifestRelativeFilePath $value "Web manifest $field" -AllowQuery
}
if (-not $webManifest.scope.EndsWith('/')) {
  throw 'The web manifest scope must end with a slash so it covers the app directory.'
}
try {
  $manifestBase = [Uri]'https://lessonglyph.invalid/app/manifest.webmanifest'
  $manifestScopeUrl = [Uri]::new($manifestBase, [string]$webManifest.scope)
  $manifestStartUrl = [Uri]::new($manifestBase, [string]$webManifest.start_url)
} catch {
  throw "The web manifest scope or start_url is not a valid relative URL: $($_.Exception.Message)"
}
if (-not $manifestScopeUrl.IsBaseOf($manifestStartUrl)) {
  throw 'The web manifest start_url must remain within its declared app scope.'
}
if ($webManifest.icons -isnot [array] -or -not $webManifest.icons.Count) {
  throw 'The web manifest must declare at least one icon.'
}
foreach ($icon in $webManifest.icons) {
  $iconPath = Get-ManifestRelativeFilePath ([string]$icon.src) 'Web manifest icon'
  if ([string]::IsNullOrWhiteSpace($iconPath) -or $iconPath.EndsWith('/')) {
    throw 'Web manifest icons must point to files within the app directory.'
  }
  $iconFile = Join-Path $sourceRoot ($iconPath.Replace('/', [IO.Path]::DirectorySeparatorChar))
  if (-not (Test-Path -LiteralPath $iconFile -PathType Leaf)) {
    throw "Web manifest icon is missing from src/: $iconPath"
  }
}

$shellMatch = [regex]::Match($worker, 'const SHELL = \[(?<entries>[\s\S]*?)\]\s*;')
if (-not $shellMatch.Success) { throw 'Could not read the service-worker shell file list.' }
$shellPaths = [regex]::Matches($shellMatch.Groups['entries'].Value, "'(?<path>[^']+)'")
if (-not $shellPaths.Count) { throw 'The service-worker shell file list is empty.' }
if (-not ($shellPaths | Where-Object { $_.Groups['path'].Value -ceq './manifest.webmanifest' })) {
  throw 'The installable web manifest must be included in the service-worker shell for offline use.'
}
foreach ($shellEntry in $shellPaths) {
  $relativePath = ($shellEntry.Groups['path'].Value -split '\?', 2)[0]
  if ($relativePath -eq './' -or $relativePath -eq '.') { $relativePath = 'index.html' }
  elseif ($relativePath.StartsWith('./')) { $relativePath = $relativePath.Substring(2) }
  if ([IO.Path]::IsPathRooted($relativePath) -or $relativePath.Split('/') -contains '..') {
    throw "Service-worker shell path is not a safe relative file path: $relativePath"
  }
  $shellFile = Join-Path $sourceRoot ($relativePath.Replace('/', [IO.Path]::DirectorySeparatorChar))
  if (-not (Test-Path -LiteralPath $shellFile -PathType Leaf)) {
    throw "Service-worker shell file is missing from src/: $relativePath"
  }
}

# Every first-party local asset URL carrying a cache-busting version must
# match the service-worker shell entry exactly. This includes dynamically
# created workers and references introduced in future first-party modules.
$versionedSources = [Collections.Generic.List[object]]::new()
$versionedSources.Add([PSCustomObject]@{ Name = 'index.html'; Content = $index })
foreach ($scriptFile in Get-ChildItem -LiteralPath $sourceRoot -Filter '*.js' -File -Recurse) {
  $relativeScript = $scriptFile.FullName.Substring($sourcePrefix.Length).Replace('\', '/')
  if ($relativeScript.StartsWith('vendor/', [StringComparison]::OrdinalIgnoreCase)) { continue }
  $versionedSources.Add([PSCustomObject]@{ Name = $relativeScript; Content = [IO.File]::ReadAllText($scriptFile.FullName) })
}
foreach ($source in $versionedSources) {
  foreach ($reference in [regex]::Matches($source.Content, '(?<path>(?:\./)?[A-Za-z0-9_./-]+\.(?:js|css))\?v=(?<version>\d+)')) {
    $path = $reference.Groups['path'].Value
    if ($path.StartsWith('./')) { $path = $path.Substring(2) }
    $shellEntry = "./$path`?v=$($reference.Groups['version'].Value)"
    if (-not ($shellPaths | Where-Object { $_.Groups['path'].Value -ceq $shellEntry })) {
      throw "Versioned asset reference in $($source.Name) is missing or mismatched in the service-worker shell: $shellEntry"
    }
  }
}

# Static resources must resolve from the app directory so the published app
# continues to work when hosted beneath a URL prefix (for example, /tools/lessonglyph/).
$pathSensitiveSources = [Collections.Generic.List[object]]::new()
$pathSensitiveSources.Add([PSCustomObject]@{ Name = 'index.html'; Content = $index })
foreach ($firstPartyFile in Get-ChildItem -LiteralPath $sourceRoot -File -Recurse | Where-Object {
  $_.Extension -in @('.js', '.html', '.css') -and -not $_.FullName.Substring($sourcePrefix.Length).Replace('\', '/').StartsWith('vendor/', [StringComparison]::OrdinalIgnoreCase)
}) {
  $relativeFile = $firstPartyFile.FullName.Substring($sourcePrefix.Length).Replace('\', '/')
  $pathSensitiveSources.Add([PSCustomObject]@{ Name = $relativeFile; Content = [IO.File]::ReadAllText($firstPartyFile.FullName) })
}
$quotedRootPath = '["'']/'
$rootRelativeResourcePatterns = @(
  ('\b(?:fetch|importScripts)\s*\(\s*' + $quotedRootPath),
  ('\bnew\s+(?:Worker|URL)\s*\(\s*' + $quotedRootPath),
  ('\bnavigator\.serviceWorker\.register\s*\(\s*' + $quotedRootPath),
  ('<(?:script|link|img|source|video|audio|iframe)\b[^>]*\b(?:src|href)\s*=\s*' + $quotedRootPath),
  ('\b(?:script|link|worker|image)\.(?:src|href)\s*=\s*' + $quotedRootPath),
  ('\bsetAttribute\s*\(\s*["''](?:src|href)["'']\s*,\s*' + $quotedRootPath),
  'url\(\s*["'']?/'
)
foreach ($source in $pathSensitiveSources) {
  foreach ($pattern in $rootRelativeResourcePatterns) {
    if ([regex]::IsMatch($source.Content, $pattern, [Text.RegularExpressions.RegexOptions]::IgnoreCase)) {
      throw "Root-relative first-party resource reference in $($source.Name) breaks path-prefixed static hosting. Resolve app assets relative to the app directory."
    }
  }
}

$pdfAssetManifest = Join-Path $sourceRoot 'pdfjs-assets.json'
if (-not (Test-Path -LiteralPath $pdfAssetManifest -PathType Leaf)) {
  throw 'The PDF.js offline asset manifest is missing from src/.'
}
try {
  $pdfAssets = [IO.File]::ReadAllText($pdfAssetManifest) | ConvertFrom-Json
} catch {
  throw "The PDF.js offline asset manifest is not valid JSON: $($_.Exception.Message)"
}
if ($pdfAssets -isnot [array] -or -not $pdfAssets.Count) {
  throw 'The PDF.js offline asset manifest must be a non-empty JSON array.'
}
$seenPdfAssets = [Collections.Generic.HashSet[string]]::new([StringComparer]::OrdinalIgnoreCase)
foreach ($pdfAsset in $pdfAssets) {
  if ($pdfAsset -isnot [string] -or [string]::IsNullOrWhiteSpace($pdfAsset)) {
    throw 'The PDF.js offline asset manifest contains an empty or non-string path.'
  }
  $relativePath = $pdfAsset
  if ($relativePath.StartsWith('./')) { $relativePath = $relativePath.Substring(2) }
  if ([IO.Path]::IsPathRooted($relativePath) -or $relativePath.Split('/') -contains '..' -or $relativePath.Contains('\') -or $relativePath.Contains('?') -or $relativePath.Contains('#') -or $relativePath -eq '.') {
    throw "PDF.js offline asset path is not a safe relative file path: $pdfAsset"
  }
  if (-not $seenPdfAssets.Add($relativePath)) {
    throw "PDF.js offline asset is listed more than once: $pdfAsset"
  }
  $pdfAssetFile = Join-Path $sourceRoot ($relativePath.Replace('/', [IO.Path]::DirectorySeparatorChar))
  if (-not (Test-Path -LiteralPath $pdfAssetFile -PathType Leaf)) {
    throw "PDF.js offline asset is missing from src/: $relativePath"
  }
}

$pluginCatalogPath = Join-Path $sourceRoot 'plugin-catalog.json'
if (-not (Test-Path -LiteralPath $pluginCatalogPath -PathType Leaf)) {
  throw 'The approved plugin catalog is missing from src/.'
}
$pluginCatalogFile = Get-Item -LiteralPath $pluginCatalogPath
if ($pluginCatalogFile.Length -gt 1MB) { throw 'The approved plugin catalog exceeds its 1 MB runtime limit.' }
try {
  $pluginCatalog = [IO.File]::ReadAllText($pluginCatalogPath) | ConvertFrom-Json
} catch {
  throw "The approved plugin catalog is not valid JSON: $($_.Exception.Message)"
}
if ($pluginCatalog.schema -cne 'avelith.plugin-catalog.v1' -or $pluginCatalog.runtimeSchema -ne 1 -or
    $pluginCatalog.packages -isnot [array] -or $pluginCatalog.packages.Count -gt 50) {
  throw 'The approved plugin catalog has an unsupported schema, runtime, or package count.'
}
$pluginIds = [Collections.Generic.HashSet[string]]::new([StringComparer]::Ordinal)
$pluginOutputs = @('html5', 'scorm12', 'scorm2004', 'xapi103', 'xapi20', 'cmi5')
$verifiedPackageBytes = [long]0
foreach ($plugin in $pluginCatalog.packages) {
  if ($plugin.id -isnot [string] -or [string]::IsNullOrWhiteSpace($plugin.id) -or $plugin.id -cnotmatch '^[a-z0-9][a-z0-9.-]{2,100}$' -or
      -not $pluginIds.Add([string]$plugin.id) -or [string]::IsNullOrWhiteSpace($plugin.name) -or
      $plugin.name -isnot [string] -or $plugin.name.Length -gt 120 -or $plugin.status -cnotin @('approved', 'revoked', 'blocked')) {
    throw 'The approved plugin catalog contains an invalid or duplicate entry.'
  }
  if ($plugin.status -ne 'approved') { continue }
  if ($plugin.version -notmatch '^\d+\.\d+\.\d+(?:-[a-z0-9.-]+)?$' -or
      $plugin.packageUrl -cnotmatch '^\./plugins/[a-z0-9-]+\.json$' -or
      $plugin.sha256 -cnotmatch '^[a-f0-9]{64}$') {
    throw "Approved plugin integrity metadata is invalid: $($plugin.id)"
  }
  $packagePath = Join-Path $sourceRoot $plugin.packageUrl.Substring(2).Replace('/', [IO.Path]::DirectorySeparatorChar)
  if (-not (Test-Path -LiteralPath $packagePath -PathType Leaf)) {
    throw "Approved plugin manifest is missing: $($plugin.packageUrl)"
  }
  $packageFile = Get-Item -LiteralPath $packagePath
  if ($packageFile.Length -gt 256KB -or $verifiedPackageBytes + $packageFile.Length -gt 2MB) {
    throw 'Approved plugin manifests exceed the runtime per-file or total size limit.'
  }
  $verifiedPackageBytes += $packageFile.Length
  $packageHash = (Get-FileHash -LiteralPath $packagePath -Algorithm SHA256).Hash.ToLowerInvariant()
  if ($packageHash -ne $plugin.sha256) { throw "Approved plugin SHA-256 does not match its catalog entry: $($plugin.id)" }
  try {
    $packageManifest = [IO.File]::ReadAllText($packagePath) | ConvertFrom-Json
  } catch {
    throw "Approved plugin manifest is not valid JSON: $($plugin.packageUrl)"
  }
  $allowedPackageKeys = @('schema', 'id', 'name', 'version', 'minimumRuntimeSchema', 'renderer', 'capabilities', 'outputs', 'accessibility')
  $minimumRuntimeIsInteger = $packageManifest.minimumRuntimeSchema -is [int] -or $packageManifest.minimumRuntimeSchema -is [long]
  $extraPackageKeys = @($packageManifest.PSObject.Properties.Name | Where-Object { $_ -cnotin $allowedPackageKeys })
  if ($packageManifest -isnot [pscustomobject] -or $extraPackageKeys.Count -gt 0 -or
      $packageManifest.schema -cne 'avelith.plugin-package.v1' -or
      $packageManifest.id -isnot [string] -or $packageManifest.id -cnotmatch '^[a-z0-9][a-z0-9.-]{2,100}$' -or $packageManifest.id -cne $plugin.id -or
      $packageManifest.name -isnot [string] -or [string]::IsNullOrWhiteSpace($packageManifest.name) -or $packageManifest.name.Length -gt 120 -or
      $packageManifest.version -isnot [string] -or $packageManifest.version -cnotmatch '^\d+\.\d+\.\d+(?:-[a-z0-9.-]+)?$' -or $packageManifest.version -cne $plugin.version -or
      -not $minimumRuntimeIsInteger -or $packageManifest.minimumRuntimeSchema -le 0 -or $packageManifest.minimumRuntimeSchema -gt $pluginCatalog.runtimeSchema -or
      $packageManifest.renderer -cnotin @('hotspot', 'timeline') -or $packageManifest.capabilities -isnot [array] -or
      $packageManifest.capabilities.Count -ne 1 -or $packageManifest.capabilities[0] -cne "activity:$($packageManifest.renderer)" -or
      $packageManifest.outputs -isnot [array] -or -not $packageManifest.outputs.Count -or $packageManifest.outputs.Count -gt 10 -or
      @($packageManifest.outputs | Where-Object { $_ -cnotin $pluginOutputs }).Count -gt 0 -or
      $packageManifest.accessibility -isnot [array] -or -not $packageManifest.accessibility.Count -or
      $packageManifest.accessibility.Count -gt 20 -or @($packageManifest.accessibility | Where-Object { $_ -isnot [string] -or $_.Length -gt 80 }).Count -gt 0) {
    throw "Approved plugin manifest does not satisfy the runtime contract: $($plugin.id)"
  }
}

$files = @(Get-ChildItem -LiteralPath $sourceRoot -File -Recurse -Force | Sort-Object FullName)
if (-not $files.Count) { throw 'No static files were found under src/.' }
$sourcePrefix = [IO.Path]::GetFullPath($sourceRoot).TrimEnd([IO.Path]::DirectorySeparatorChar) + [IO.Path]::DirectorySeparatorChar
$entries = [Collections.Generic.List[object]]::new()
$totalBytes = [long]0
foreach ($file in $files) {
  $relativePath = $file.FullName.Substring($sourcePrefix.Length).Replace('\', '/')
  $entries.Add([ordered]@{
    path = $relativePath
    size = [long]$file.Length
    sha256 = (Get-FileHash -LiteralPath $file.FullName -Algorithm SHA256).Hash.ToLowerInvariant()
  })
  $totalBytes += $file.Length
}

$inventoryPath = Join-Path $PSScriptRoot 'third-party-components.json'
$inventory = [IO.File]::ReadAllText($inventoryPath) | ConvertFrom-Json
if ($inventory.schema -ne 'lessonglyph.third-party-components.v1' -or -not $inventory.components) {
  throw 'The declared third-party component inventory is missing or has an unsupported schema.'
}
$applicationRef = 'urn:lessonglyph:learning-studio'
$sbomComponents = [Collections.Generic.List[object]]::new()
$dependencyRefs = [Collections.Generic.List[string]]::new()
foreach ($record in $inventory.components) {
  if ([string]::IsNullOrWhiteSpace($record.name) -or $record.type -notin @('library', 'data')) {
    throw 'Every SBOM component must have a name and a supported library or data type.'
  }
  $slug = ([regex]::Replace($record.name.ToLowerInvariant(), '[^a-z0-9]+', '-')).Trim('-')
  $bomRef = "urn:lessonglyph:third-party:$slug"
  if ($dependencyRefs.Contains($bomRef)) { throw "Duplicate SBOM component name: $($record.name)" }
  $dependencyRefs.Add($bomRef)
  $component = [ordered]@{ 'bom-ref' = $bomRef; type = $record.type; name = $record.name }
  if (-not [string]::IsNullOrWhiteSpace($record.version)) { $component.version = $record.version }
  if (-not [string]::IsNullOrWhiteSpace($record.purl)) { $component.purl = $record.purl }
  if ($record.licenseId) { $license = [ordered]@{ id = $record.licenseId } }
  elseif ($record.licenseExpression) { $license = [ordered]@{ expression = $record.licenseExpression } }
  elseif ($record.licenseName) { $license = [ordered]@{ name = $record.licenseName } }
  else { throw "SBOM component has no declared license evidence: $($record.name)" }
  $component.licenses = @([ordered]@{ license = $license })
  $properties = [Collections.Generic.List[object]]::new()
  foreach ($relativePath in @($record.bundledPaths) + @($record.licenseEvidence)) {
    if ([string]::IsNullOrWhiteSpace($relativePath) -or [IO.Path]::IsPathRooted($relativePath) -or $relativePath.Replace('\', '/') -split '/' -contains '..') {
      throw "SBOM path is not a safe relative path for $($record.name): $relativePath"
    }
    $path = Join-Path $sourceRoot ($relativePath.Replace('/', [IO.Path]::DirectorySeparatorChar))
    if (-not (Test-Path -LiteralPath $path)) { throw "SBOM path for $($record.name) is missing: $relativePath" }
    $properties.Add([ordered]@{ name = 'lessonglyph:bundled-or-license-path'; value = $relativePath.Replace('\', '/') })
  }
  $component.properties = @($properties)
  if (-not [string]::IsNullOrWhiteSpace($record.sourceUrl)) {
    $component.externalReferences = @([ordered]@{ type = 'website'; url = $record.sourceUrl })
  }
  $sbomComponents.Add($component)
}

$sbom = [ordered]@{
  bomFormat = 'CycloneDX'
  specVersion = '1.7'
  serialNumber = "urn:uuid:$([guid]::NewGuid().ToString('D'))"
  version = 1
  metadata = [ordered]@{
    timestamp = [DateTime]::UtcNow.ToString('yyyy-MM-ddTHH:mm:ss.fffZ')
    component = [ordered]@{ 'bom-ref' = $applicationRef; type = 'application'; name = 'LessonGlyph Learning Studio'; licenses = @([ordered]@{ license = [ordered]@{ id = 'Apache-2.0' } }) }
    properties = @([ordered]@{ name = 'lessonglyph:inventory-scope'; value = 'Declared vendored libraries and offline dictionaries, sourced from bundled notices; not a vulnerability scan.' })
  }
  components = @($sbomComponents)
  dependencies = @([ordered]@{ ref = $applicationRef; dependsOn = @($dependencyRefs) }) + @($dependencyRefs | ForEach-Object { [ordered]@{ ref = $_; dependsOn = @() } })
}
$sbomJson = ConvertTo-Json -InputObject $sbom -Depth 32
$temporarySbom = Join-Path $outputDirectory ('.lessonglyph-sbom-' + [guid]::NewGuid().ToString('N') + '.tmp')

$manifest = [ordered]@{
  schema = 'lessonglyph.static-release.v1'
  appVersion = $appVersion
  stylesheetVersion = $styleVersion
  serviceWorkerCache = "lessonglyph-shell-v$shellVersion"
  sbom = "$outputStem.cdx.json (CycloneDX 1.7; also bundled as bom.json)"
  publishRoot = 'archive root'
  fileCount = $files.Count
  totalBytes = $totalBytes
  files = @($entries)
}
$manifestJson = ConvertTo-Json -InputObject $manifest -Depth 8

New-Item -ItemType Directory -Path $outputDirectory -Force | Out-Null
$temporaryArchive = Join-Path $outputDirectory ('.lessonglyph-static-' + [guid]::NewGuid().ToString('N') + '.tmp')
try {
  Add-Type -AssemblyName System.IO.Compression
  $fileStream = [IO.File]::Open($temporaryArchive, [IO.FileMode]::CreateNew, [IO.FileAccess]::ReadWrite, [IO.FileShare]::None)
  try {
    $archive = [IO.Compression.ZipArchive]::new($fileStream, [IO.Compression.ZipArchiveMode]::Create, $false)
    try {
      foreach ($file in $files) {
        $relativePath = $file.FullName.Substring($sourcePrefix.Length).Replace('\', '/')
        $entry = $archive.CreateEntry($relativePath, [IO.Compression.CompressionLevel]::Optimal)
        $entryStream = $entry.Open()
        $inputStream = [IO.File]::OpenRead($file.FullName)
        try { $inputStream.CopyTo($entryStream) }
        finally { $inputStream.Dispose(); $entryStream.Dispose() }
      }
      $sbomEntry = $archive.CreateEntry('bom.json', [IO.Compression.CompressionLevel]::Optimal)
      $sbomStream = $sbomEntry.Open()
      $sbomWriter = [IO.StreamWriter]::new($sbomStream, [Text.UTF8Encoding]::new($false))
      try { $sbomWriter.Write($sbomJson) }
      finally { $sbomWriter.Dispose() }
      $manifestEntry = $archive.CreateEntry('release-manifest.json', [IO.Compression.CompressionLevel]::Optimal)
      $manifestStream = $manifestEntry.Open()
      $writer = [IO.StreamWriter]::new($manifestStream, [Text.UTF8Encoding]::new($false))
      try { $writer.Write($manifestJson) }
      finally { $writer.Dispose() }
    }
    finally { $archive.Dispose() }
  }
  finally { $fileStream.Dispose() }

  [IO.File]::WriteAllText($temporarySbom, $sbomJson, [Text.UTF8Encoding]::new($false))
  Move-Item -LiteralPath $temporaryArchive -Destination $outputFile -Force:$Force
  Move-Item -LiteralPath $temporarySbom -Destination $sbomFile -Force:$Force
  $archiveHash = (Get-FileHash -LiteralPath $outputFile -Algorithm SHA256).Hash.ToLowerInvariant()
  Set-Content -LiteralPath $manifestFile -Value "$archiveHash *$(Split-Path -Leaf $outputFile)" -Encoding ascii -NoNewline
  Write-Output "Created $outputFile"
  Write-Output "SHA-256 $archiveHash"
  Write-Output "SBOM $sbomFile · CycloneDX 1.7 · $($sbomComponents.Count) components"
  Write-Output "$($files.Count) files · $totalBytes source bytes · app v$appVersion · CSS v$styleVersion"
}
catch {
  if (Test-Path -LiteralPath $temporaryArchive) { Remove-Item -LiteralPath $temporaryArchive -Force }
  if (Test-Path -LiteralPath $temporarySbom) { Remove-Item -LiteralPath $temporarySbom -Force }
  throw
}
