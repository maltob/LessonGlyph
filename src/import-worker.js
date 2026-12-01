/* Bounded, read-only OOXML ZIP extraction for local course imports. */
'use strict';
const crcTable=new Uint32Array(256);
for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;crcTable[n]=c>>>0}
function crc32(bytes){let c=0xffffffff;for(const b of bytes)c=crcTable[(c^b)&255]^(c>>>8);return(c^0xffffffff)>>>0}
function u16(v,o){return v.getUint16(o,true)}function u32(v,o){return v.getUint32(o,true)}function bytesToBase64(bytes){let out='';for(let i=0;i<bytes.length;i+=0x8000)out+=String.fromCharCode(...bytes.subarray(i,i+0x8000));return btoa(out)}
function mediaPayload(bytes,mimeType){return bytes.byteLength>1024*1024?{mediaBlob:new Blob([bytes],{type:mimeType})}:{data:'data:'+mimeType+';base64,'+bytesToBase64(bytes)}}
async function extractMediaBlob(file,method,expectedSize,expectedCrc,mimeType){let stream=file.stream();if(method===8){if(typeof DecompressionStream!=='function')throw Error('This browser cannot unpack compressed Office media.');try{stream=stream.pipeThrough(new DecompressionStream('deflate-raw'))}catch{throw Error('This browser cannot unpack compressed Office media.')}}const reader=stream.getReader(),chunks=[];let total=0,crc=0xffffffff;try{while(true){const{done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>expectedSize){await reader.cancel();throw Error('A document part expands beyond its declared size.')}for(const byte of value)crc=crcTable[(crc^byte)&255]^(crc>>>8);chunks.push(value)}}catch(error){try{await reader.cancel()}catch{}throw error}if(total!==expectedSize||((crc^0xffffffff)>>>0)!==expectedCrc)throw Error('A document part failed its size or CRC integrity check.');return new Blob(chunks,{type:mimeType})}
async function inflateRaw(bytes,expectedSize){if(typeof DecompressionStream!=='function')throw Error('This browser cannot unpack compressed Office documents offline. Import a plain-text source or use a supported browser.');let stream;try{stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'))}catch{throw Error('This browser cannot unpack compressed Office documents offline. Import a plain-text source or use a supported browser.')}const reader=stream.getReader(),chunks=[];let total=0;try{while(true){const{done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>expectedSize){await reader.cancel();throw Error('A document part expands beyond its declared size.')}chunks.push(value)}}catch(error){try{await reader.cancel()}catch{}throw error}if(total!==expectedSize)throw Error('A document part did not match its declared size.');const result=new Uint8Array(total);let offset=0;for(const chunk of chunks){result.set(chunk,offset);offset+=chunk.byteLength}return result}
async function readEntries(file,kind,onProgress=()=>{},maxMediaBytes=2048*1024*1024){
 if(!(file instanceof Blob)||file.size>2048*1024*1024)throw Error('Office documents must be 2,048 MB or smaller.');
 const tailStart=Math.max(0,file.size-65557),tailBuffer=await file.slice(tailStart).arrayBuffer(),bytes=new Uint8Array(tailBuffer),view=new DataView(tailBuffer);let end=-1;
 for(let i=bytes.length-22;i>=Math.max(0,bytes.length-65557);i--)if(u32(view,i)===0x06054b50){end=i;break}
 if(end<0)throw Error('This file is not a supported Office Open XML document.');
 const eocdOffset=tailStart+end,commentLength=u16(view,end+20),count=u16(view,end+10),diskCount=u16(view,end+8),centralSize=u32(view,end+12),centralOffset=u32(view,end+16),centralEnd=centralOffset+centralSize;
 if(u16(view,end+4)!==0||u16(view,end+6)!==0||diskCount!==count||count>2000||centralSize>16*1024*1024||end+22+commentLength!==bytes.length||centralEnd!==eocdOffset)throw Error('The document archive has an invalid directory or too many entries.');
 const directoryBuffer=await file.slice(centralOffset,centralEnd).arrayBuffer();if(directoryBuffer.byteLength!==centralSize)throw Error('The document archive directory is truncated.');const directoryBytes=new Uint8Array(directoryBuffer),directoryView=new DataView(directoryBuffer);
 let p=0,total=0,mediaTotal=0,audioVideoTotal=0,otherMediaTotal=0,otherAttachmentCount=0,found=[];const names=new Set(),ranges=[];
 for(let i=0;i<count;i++){
  if(i===0||i%32===0||i+1===count)onProgress(i+1,count);
  if(p+46>centralSize||u32(directoryView,p)!==0x02014b50)throw Error('The document archive directory is malformed.');
  const madeBy=u16(directoryView,p+4),version=u16(directoryView,p+6),flags=u16(directoryView,p+8),method=u16(directoryView,p+10),crc=u32(directoryView,p+16),compressed=u32(directoryView,p+20),size=u32(directoryView,p+24),nameLen=u16(directoryView,p+28),extraLen=u16(directoryView,p+30),commentLen=u16(directoryView,p+32),diskStart=u16(directoryView,p+34),external=u32(directoryView,p+38),local=u32(directoryView,p+42),recordEnd=p+46+nameLen+extraLen+commentLen;
  if(!nameLen||recordEnd>centralSize||diskStart!==0||version>45||compressed===0xffffffff||size===0xffffffff||local===0xffffffff)throw Error('The document archive contains an unsupported or truncated entry.');
  let name;try{name=new TextDecoder('utf-8',{fatal:true}).decode(directoryBytes.subarray(p+46,p+46+nameLen))}catch{throw Error('The document archive contains an invalid file name.')}
  const directory=name.endsWith('/'),path=directory?name.slice(0,-1):name,parts=path.split('/'),canonical=path;
  if(!path||name.length>1000||name.includes('\\')||name.includes('\0')||name.startsWith('/')||/^[A-Za-z]:/.test(name)||parts.some(part=>!part||part==='.'||part==='..')||names.has(canonical))throw Error('The document archive contains an unsafe or duplicate path.');
  names.add(canonical);
  if(flags&0x41)throw Error('Encrypted Office documents are not supported.');
  if(flags&~0x080e)throw Error('The document uses unsupported ZIP flags.');
  if(method!==0&&method!==8)throw Error('The document uses an unsupported compression method.');
  if(method===0&&(flags&0x0006))throw Error('The document uses unsupported ZIP options.');
  const host=madeBy>>>8,mode=external>>>16,fileType=mode&0xf000;
  if((host===3||host===19)&&fileType&&fileType!==0x8000&&fileType!==0x4000)throw Error('The document archive contains a special file or symbolic link.');
  total+=size;if(total>4096*1024*1024)throw Error('The document expands beyond the 4,096 MB import expansion limit.');
  if(size>1024*1024&&(compressed===0||size/compressed>2000))throw Error('A document part has a suspicious compression ratio.');
  if(directory&&(size!==0||compressed!==0||method!==0))throw Error('The document archive contains a malformed directory entry.');
  const localHeaderBuffer=await file.slice(local,local+30+nameLen).arrayBuffer();if(localHeaderBuffer.byteLength!==30+nameLen)throw Error('A document part has an invalid local header.');const localHeader=new DataView(localHeaderBuffer),localNameBytes=new Uint8Array(localHeaderBuffer,30,nameLen);
  if(local+30>centralOffset||u32(localHeader,0)!==0x04034b50)throw Error('A document part has an invalid local header.');
  const localVersion=u16(localHeader,4),localFlags=u16(localHeader,6),localMethod=u16(localHeader,8),localCrc=u32(localHeader,14),localCompressed=u32(localHeader,18),localSize=u32(localHeader,22),localNameLen=u16(localHeader,26),localExtraLen=u16(localHeader,28),start=local+30+localNameLen+localExtraLen;
  if(localVersion>45||localFlags!==flags||localMethod!==method||localNameLen!==nameLen||start>centralOffset||start+compressed>centralOffset)throw Error('A document part header does not match its directory.');
  let localName;try{localName=new TextDecoder('utf-8',{fatal:true}).decode(localNameBytes)}catch{throw Error('A document part contains an invalid local file name.')}
  if(localName!==name)throw Error('A document part name does not match its directory entry.');
  const hasDescriptor=!!(flags&8),valuesMatch=hasDescriptor?(localCrc===0||localCrc===crc)&&(localCompressed===0||localCompressed===compressed)&&(localSize===0||localSize===size):localCrc===crc&&localCompressed===compressed&&localSize===size;
  if(!valuesMatch)throw Error('A document part header does not match its directory.');
  let dataEnd=start+compressed,rangeEnd=dataEnd;
  if(hasDescriptor){
   if(dataEnd+12>centralOffset)throw Error('A document part descriptor is truncated.');
   const descriptorBuffer=await file.slice(dataEnd,Math.min(dataEnd+16,centralOffset)).arrayBuffer(),descriptorView=new DataView(descriptorBuffer);let descriptor=0;
   const hasSignature=u32(descriptorView,descriptor)===0x08074b50&&descriptor+16<=descriptorBuffer.byteLength&&u32(descriptorView,descriptor+4)===crc&&u32(descriptorView,descriptor+8)===compressed&&u32(descriptorView,descriptor+12)===size;
   if(hasSignature)descriptor+=4;
   if(descriptor+12>descriptorBuffer.byteLength||u32(descriptorView,descriptor)!==crc||u32(descriptorView,descriptor+4)!==compressed||u32(descriptorView,descriptor+8)!==size)throw Error('A document part descriptor does not match its directory.');
   rangeEnd=dataEnd+descriptor+12;
  }
  ranges.push([local,rangeEnd]);p=recordEnd;
  if(directory)continue;
  const embeddedPart=/^(?:word|ppt)\/(media|embeddings)\/.+$/i.exec(name),embeddedImage=embeddedPart?.[1].toLowerCase()==='media'&&/\.(png|jpe?g|gif|webp)$/i.test(name),embeddedSvg=embeddedPart?.[1].toLowerCase()==='media'&&/\.svg$/i.test(name),embeddedAudio=embeddedPart?.[1].toLowerCase()==='media'&&/\.(mp3|m4a|aac|ogg|oga|wav)$/i.test(name),embeddedVideo=embeddedPart?.[1].toLowerCase()==='media'&&/\.(mp4|webm)$/i.test(name),visualImage=embeddedImage||embeddedSvg,officeAudioVideo=embeddedAudio||embeddedVideo,officeMediaKind=visualImage?'image':embeddedAudio?'audio':embeddedVideo?'video':'other',contentPart=/^(?:word|ppt)\/(charts|diagrams)\/[^/]+\.xml$/i.exec(name),officeMetadataPart=/^docProps\/(core|custom)\.xml$/.test(name),isXml=/\.xml$/i.test(name);
  if(contentPart){found.push({name,size,contentPart:contentPart[1].toLowerCase(),omitted:true,reason:size>15*1024*1024?'part-limit':'unsupported'});continue}
  if(officeMetadataPart&&size>256*1024){found.push({name,size,metadataPart:true,omitted:true,reason:'metadata-size-limit'});continue}
  if(isXml&&size>15*1024*1024)throw Error('An XML part exceeds the 15 MB extraction limit.');
  if(embeddedPart&&size>512*1024*1024){found.push({name,size,mediaPart:true,mediaKind:officeMediaKind,omitted:true,reason:'oversized',detailReason:'part-limit'});continue}
  const wantedText=kind==='docx'?/^word\/(document|footnotes|endnotes)\.xml$/.test(name)||name==='word/_rels/document.xml.rels'||name==='word/numbering.xml':(/^ppt\/(slides\/slide\d+|notesSlides\/notesSlide\d+)\.xml$/.test(name)||/^ppt\/slides\/_rels\/slide\d+\.xml\.rels$/.test(name)),wanted=!!embeddedPart||wantedText||officeMetadataPart;
  if(!wanted)continue;
  if(embeddedPart){let omissionReason='';if(mediaTotal+audioVideoTotal+otherMediaTotal+size>Math.max(0,Math.min(2048*1024*1024,maxMediaBytes)))omissionReason='project-media-budget';else if(visualImage&&size>50*1024*1024)omissionReason='image-part-limit';else if(visualImage&&mediaTotal+size>512*1024*1024)omissionReason='image-total-limit';else if(officeAudioVideo&&size>512*1024*1024)omissionReason='audio-video-part-limit';else if(officeAudioVideo&&audioVideoTotal+size>1536*1024*1024)omissionReason='audio-video-budget';else if(!visualImage&&!officeAudioVideo&&otherAttachmentCount>=100)omissionReason='attachment-count-limit';else if(!visualImage&&!officeAudioVideo&&size>512*1024*1024)omissionReason='attachment-part-limit';else if(!visualImage&&!officeAudioVideo&&otherMediaTotal+size>512*1024*1024)omissionReason='attachment-budget';if(omissionReason){found.push({name,size,mediaPart:true,mediaKind:officeMediaKind,omitted:true,reason:'oversized',detailReason:omissionReason});continue}}
  if(visualImage)mediaTotal+=size;if(officeAudioVideo)audioVideoTotal+=size;
  if(embeddedPart&&size>1024*1024){const extension=name.split('.').pop().toLowerCase(),mime=embeddedImage?(extension==='jpg'||extension==='jpeg'?'image/jpeg':'image/'+extension):embeddedSvg?'image/svg+xml':embeddedAudio?({mp3:'audio/mpeg',m4a:'audio/mp4',aac:'audio/aac',ogg:'audio/ogg',oga:'audio/ogg',wav:'audio/wav'})[extension]:embeddedVideo?'video/'+extension:'application/octet-stream',mediaKind=embeddedImage?'image':embeddedSvg?'svg':embeddedAudio?'audio':embeddedVideo?'video':'other',mediaBlob=await extractMediaBlob(file.slice(start,dataEnd),method,size,crc,mime);if(mediaKind==='other'){otherMediaTotal+=size;otherAttachmentCount++}found.push({name,size,mediaPart:true,mediaKind,mimeType:mime,mediaBlob});continue}
  const rawBuffer=await file.slice(start,dataEnd).arrayBuffer();if(rawBuffer.byteLength!==compressed)throw Error('A document part is truncated.');const raw=new Uint8Array(rawBuffer);let data;if(method===0)data=raw;else data=await inflateRaw(raw,size);
  if(data.length!==size||crc32(data)!==crc)throw Error('A document part failed its integrity check.');
  if(embeddedImage){const ext=name.split('.').pop().toLowerCase(),mime=ext==='jpg'||ext==='jpeg'?'image/jpeg':'image/'+ext;found.push({name,size,mediaPart:true,mediaKind:'image',mimeType:mime,...mediaPayload(data,mime)})}
  else if(embeddedSvg)found.push({name,size,mediaPart:true,mediaKind:'svg',mimeType:'image/svg+xml',...mediaPayload(data,'image/svg+xml')});
  else if(officeAudioVideo){const extension=name.split('.').pop().toLowerCase(),mime=embeddedAudio?({mp3:'audio/mpeg',m4a:'audio/mp4',aac:'audio/aac',ogg:'audio/ogg',oga:'audio/ogg',wav:'audio/wav'})[extension]:'video/'+extension,mediaKind=embeddedAudio?'audio':'video';found.push({name,size,mediaPart:true,mediaKind,mimeType:mime,...mediaPayload(data,mime)})}
  else if(embeddedPart){otherMediaTotal+=size;otherAttachmentCount++;found.push({name,size,mediaPart:true,mediaKind:'other',mimeType:'application/octet-stream',...mediaPayload(data,'application/octet-stream')})}
  else found.push({name,text:new TextDecoder('utf-8',{fatal:true}).decode(data)});
 }
  if(p!==centralSize)throw Error('The document archive directory has trailing or unparsed data.');
 ranges.sort((a,b)=>a[0]-b[0]);for(let i=1;i<ranges.length;i++)if(ranges[i][0]<ranges[i-1][1])throw Error('The document archive contains overlapping file entries.');
 if(!found.length)throw Error(kind==='docx'?'The Word document has no readable main document text.':'The PowerPoint document has no readable slides.');
 return found
}
self.onmessage=async event=>{const {id,kind,file,maxMediaBytes}=event.data||{};try{const entries=await readEntries(file,kind,(part,partCount)=>self.postMessage({id,progress:{part,partCount}}),maxMediaBytes);self.postMessage({id,entries})}catch(error){self.postMessage({id,error:String(error?.message||'The document could not be parsed.')})}};
