(function(root){
  'use strict';
  const CATALOG_SCHEMA='avelith.plugin-catalog.v1',PACKAGE_SCHEMA='avelith.plugin-package.v1',RUNTIME_SCHEMA=1,MAX_CATALOG_BYTES=1024*1024,MAX_PACKAGE_BYTES=256*1024,MAX_PACKAGES=50,MAX_TOTAL_PACKAGE_BYTES=2*1024*1024;
  const RENDERERS=new Set(['hotspot','timeline']);
  const PACKAGE_KEYS=new Set(['schema','id','name','version','minimumRuntimeSchema','renderer','capabilities','outputs','accessibility']);
  const isRecord=value=>!!value&&typeof value==='object'&&!Array.isArray(value);
  const digest=async buffer=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',buffer))].map(byte=>byte.toString(16).padStart(2,'0')).join('');
  function validPackage(data){return isRecord(data)&&Object.keys(data).every(key=>PACKAGE_KEYS.has(key))&&data.schema===PACKAGE_SCHEMA&&typeof data.id==='string'&&/^[a-z0-9][a-z0-9.-]{2,100}$/.test(data.id)&&typeof data.name==='string'&&data.name.trim().length>0&&data.name.length<=120&&typeof data.version==='string'&&/^\d+\.\d+\.\d+(?:-[a-z0-9.-]+)?$/i.test(data.version)&&Number.isInteger(data.minimumRuntimeSchema)&&data.minimumRuntimeSchema>0&&RENDERERS.has(data.renderer)&&Array.isArray(data.capabilities)&&data.capabilities.length===1&&data.capabilities[0]==='activity:'+data.renderer&&Array.isArray(data.outputs)&&data.outputs.length>0&&data.outputs.length<=10&&data.outputs.every(item=>['html5','scorm12','scorm2004','xapi103','xapi20','cmi5'].includes(item))&&Array.isArray(data.accessibility)&&data.accessibility.length>0&&data.accessibility.length<=20&&data.accessibility.every(item=>typeof item==='string'&&item.length<=80)}
  async function readResponseWithinLimit(response,limit){const declared=Number(response.headers.get('content-length')||0);if(declared>limit)throw new Error('The static resource exceeds its size limit.');if(!response.body?.getReader){const buffer=await response.arrayBuffer();if(buffer.byteLength>limit)throw new Error('The static resource exceeds its size limit.');return buffer}const reader=response.body.getReader(),chunks=[];let total=0;while(true){const{done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>limit){try{await reader.cancel()}catch{}throw new Error('The static resource exceeds its size limit.')}chunks.push(value)}const bytes=new Uint8Array(total);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.byteLength}return bytes.buffer}
  async function readJsonResponse(response,limit){if(!response.ok)throw new Error('The static resource is unavailable.');const buffer=await readResponseWithinLimit(response,limit);return{buffer,data:JSON.parse(new TextDecoder().decode(buffer))}}
  async function load(){
    const {data}=await readJsonResponse(await fetch('./plugin-catalog.json',{cache:'no-store'}),MAX_CATALOG_BYTES);
    if(data?.schema!==CATALOG_SCHEMA||!Array.isArray(data.packages)||data.packages.length>MAX_PACKAGES||data.runtimeSchema!==RUNTIME_SCHEMA)throw new Error('The extension catalog is invalid.');
    const ids=new Set(),packages=[];let totalPackageBytes=0,packageBudgetExceeded=false;
    for(const entry of data.packages){
      if(!isRecord(entry)||typeof entry.id!=='string'||!/^[a-z0-9][a-z0-9.-]{2,100}$/.test(entry.id)||ids.has(entry.id)||typeof entry.name!=='string'||entry.name.length>120||!['approved','revoked','blocked'].includes(entry.status))throw new Error('The extension catalog contains an invalid entry.');
      ids.add(entry.id);const item={...entry,verified:false,package:null,verificationError:''};
      if(entry.status==='approved'){
        if(typeof entry.version!=='string'||!/^\d+\.\d+\.\d+(?:-[a-z0-9.-]+)?$/i.test(entry.version)||typeof entry.packageUrl!=='string'||!/^\.\/plugins\/[a-z0-9-]+\.json$/.test(entry.packageUrl)||typeof entry.sha256!=='string'||!/^([a-f0-9]{64})$/.test(entry.sha256))throw new Error('An approved extension is missing required integrity metadata.');
        if(packageBudgetExceeded)item.verificationError='The catalog package byte limit was reached before this entry.';
        else try{const response=await fetch(entry.packageUrl,{cache:'no-store'}),{buffer,data:pkg}=await readJsonResponse(response,MAX_PACKAGE_BYTES);if(buffer.byteLength>MAX_TOTAL_PACKAGE_BYTES-totalPackageBytes){packageBudgetExceeded=true;throw new Error('The package catalog exceeds its total size limit.')}totalPackageBytes+=buffer.byteLength;const hash=await digest(buffer);if(hash!==entry.sha256)throw new Error('SHA-256 does not match the catalog.');if(!validPackage(pkg)||pkg.id!==entry.id||pkg.version!==entry.version||pkg.minimumRuntimeSchema>RUNTIME_SCHEMA)throw new Error('The package manifest is invalid or requires a newer runtime.');item.verified=true;item.package=pkg}catch(error){item.verificationError=error.message||'Package verification failed.'}
      }
      packages.push(item);
    }
    return{schema:data.schema,version:String(data.version||'1').slice(0,40),runtimeSchema:data.runtimeSchema,packages};
  }
  async function reviewFile(file,catalog){
    if(!file)throw new Error('Choose a package manifest to review.');if(file.size>MAX_PACKAGE_BYTES)throw new Error('Package manifests must be 256 KB or smaller.');
    const buffer=await file.arrayBuffer(),data=JSON.parse(new TextDecoder().decode(buffer));if(!validPackage(data))throw new Error('This is not a supported declarative activity package. Unknown fields and executable code are rejected.');
    const sha256=await digest(buffer),match=catalog?.packages.find(item=>item.status==='approved'&&item.verified&&item.id===data.id&&item.version===data.version&&item.sha256===sha256);
    if(!match)return{status:'blocked',name:data.name,id:data.id,version:data.version,sha256,message:'This package is not an exact match for a verified, site-approved catalog entry. It was not installed or executed.'};
    return{status:'approved',name:data.name,id:data.id,version:data.version,sha256,message:'Exact SHA-256 match for a verified, site-approved package. This declarative manifest was inspected only; no package code was executed.'};
  }
  root.LessonGlyphPluginManager={load,reviewFile};
})(window);

globalThis.AvelithPluginManager=globalThis.LessonGlyphPluginManager;
