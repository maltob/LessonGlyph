/* LessonGlyph project contract v3. No runtime code is stored in a project. */
(function (root) {
  'use strict';
  const SCHEMA = 'avelith.project.v3', PREVIOUS_SCHEMA = 'avelith.project.v2';
  const PROJECT_MIGRATIONS = new Map([
    ['avelith.project.v1', { to: PREVIOUS_SCHEMA, migrate: normalizeCurrent }],
    ['avelith.project.v2', { to: SCHEMA, migrate: migrateStarterScenarioSemantics }]
  ]);
  const IMAGE_MIME = new Set(['image/png','image/jpeg','image/gif','image/webp']);
  const VIDEO_MIME = new Set(['video/mp4','video/webm']);
  const AUDIO_MIME = new Set(['audio/mpeg','audio/mp4','audio/aac','audio/ogg','audio/webm','audio/wav']);
  const DOWNLOAD_MIME = new Set(['application/pdf','text/plain','text/csv','application/rtf','application/zip','application/octet-stream']);
  function externalEmbedSource(value) {
    try {
      const url = new URL(String(value || '').trim());
      if (url.protocol !== 'https:' || url.username || url.password || url.port) return null;
      const host = url.hostname.toLowerCase();
      const youtubeHosts = new Set(['www.youtube.com', 'youtube.com']);
      if ((youtubeHosts.has(host) || host === 'm.youtube.com') && url.pathname === '/watch') {
        const id = url.searchParams.get('v');
        return /^[A-Za-z0-9_-]{11}$/.test(id || '') ? 'https://www.youtube-nocookie.com/embed/' + id : null;
      }
      if (host === 'youtu.be' && /^\/[A-Za-z0-9_-]{11}\/?$/.test(url.pathname)) {
        return 'https://www.youtube-nocookie.com/embed/' + url.pathname.replaceAll('/', '');
      }
      if (youtubeHosts.has(host) && /^\/(?:embed|shorts)\/[A-Za-z0-9_-]{11}\/?$/.test(url.pathname)) {
        return 'https://www.youtube-nocookie.com/embed/' + url.pathname.split('/')[2];
      }
      const parts = url.pathname.split('/').filter(Boolean);
      let id = '', hash = '';
      if (host === 'player.vimeo.com' && parts.length === 2 && parts[0] === 'video' && /^\d{1,20}$/.test(parts[1])) id = parts[1];
      if ((host === 'vimeo.com' || host === 'www.vimeo.com') && parts.length >= 1 && parts.length <= 2 && /^\d{1,20}$/.test(parts[0])) {
        id = parts[0];
        if (parts[1] && /^[A-Za-z0-9]+$/.test(parts[1])) hash = parts[1];
      }
      if (!id) return null;
      const queryHash = url.searchParams.get('h');
      if (!hash && /^[A-Za-z0-9]+$/.test(queryHash || '')) hash = queryHash;
      return 'https://player.vimeo.com/video/' + id + (hash ? '?h=' + hash : '');
    } catch { return null; }
  }
  const CODE_LANGUAGES = new Set(['text','html','css','javascript','typescript','python','sql','bash','json','xml','yaml','markdown','other']);
  const GRANDFATHERED_LANGUAGE_TAGS = new Set(['art-lojban','cel-gaulish','en-gb-oed','i-ami','i-bnn','i-default','i-enochian','i-hak','i-klingon','i-lux','i-mingo','i-navajo','i-pwn','i-tao','i-tay','i-tsu','no-bok','no-nyn','sgn-be-fr','sgn-be-nl','sgn-ch-de','zh-guoyu','zh-hakka','zh-min','zh-min-nan','zh-xiang']);
  const MAX_PROJECT_MEDIA_BYTES = 2048 * 1024 * 1024;
  const BRAND_COLORS=['canvas','surface','ink','muted','line','accent','accentDeep','accentSoft','focus','positive','positiveSoft','warning','alertSoft'];
  function validLanguageTag(value){const tag=String(value||'').trim();if(!tag||tag.length>255||!/^[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*$/.test(tag))return null;const lowered=tag.toLowerCase();if(GRANDFATHERED_LANGUAGE_TAGS.has(lowered))return tag;if(/^x(?:-[A-Za-z0-9]{1,8})+$/i.test(tag))return lowered;try{return Intl.getCanonicalLocales(tag)[0]||null}catch{return null}}
  function validCourseIdentifier(value){if(typeof value!=='string'||!value||value!==value.trim()||value.length>500||/[\s<>"{}|\\^`]/.test(value))return false;if(/^https?:\/\//i.test(value)){try{const parsed=new URL(value);return(parsed.protocol==='https:'||parsed.protocol==='http:')&&!!parsed.hostname&&!parsed.username&&!parsed.password}catch{return false}}return /^urn:[A-Za-z][A-Za-z0-9-]{0,30}[A-Za-z0-9]:[^\s<>"{}|\\^`]+$/i.test(value)}
  function validBrandPack(pack){if(!pack||pack.schema!=='avelith.ui.design-tokens.v1'||typeof pack.name!=='string'||pack.name.length>100||!pack.colors||!Object.keys(pack.colors).every(key=>BRAND_COLORS.includes(key))||!BRAND_COLORS.every(key=>typeof pack.colors[key]==='string'&&/^#[0-9a-f]{6}$/i.test(pack.colors[key])))return false;const logo=pack.logo;return logo==null||!!logo&&typeof logo==='object'&&typeof logo.dataUrl==='string'&&logo.dataUrl.length<=174787&&/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(logo.dataUrl)&&typeof logo.alt==='string'&&!!logo.alt.trim()&&logo.alt.length<=250}
  const uid = () => crypto.randomUUID();
function createProject(title = 'Car Oil Change Basics') {
    const lessons = [
      ['Welcome', 'Learn how to prepare safely for an oil change, follow vehicle-specific service information, and handle used oil responsibly.'],
      ['Check the service information', 'Oil grades, specifications, filters, and service procedures vary by vehicle. Start with the owner’s manual or manufacturer service information.'],
      ['Prepare safely', 'Plan the work area and supplies before beginning. If the car must be raised, follow its specified lifting points and use properly rated supports.'],
      ['Practice an oil change', 'Choose a safe setup for a car that is due for an oil change.'],
      ['Finish responsibly', 'Follow the vehicle-specific procedure, verify the oil level as directed, and take used oil to an approved collection point.']
    ].map(([name, introduction]) => ({ id: uid(), title: name, introduction, locale: '', blocks: [] }));
    const module={id:uid(),title:'Core concepts'};lessons.forEach(lesson=>lesson.moduleId=module.id);
    const demoMedia=root.LessonGlyphDemoMedia||{},assets={},preparationImageId=uid(),preparationVideoId=uid(),hasImage=typeof demoMedia.preparationImage==='string'&&demoMedia.preparationImage.startsWith('data:image/webp;base64,'),hasVideo=typeof demoMedia.preparationVideo==='string'&&demoMedia.preparationVideo.startsWith('data:video/webm;base64,');
    if(hasImage)assets[preparationImageId]={id:preparationImageId,name:'Oil change preparation example.webp',mimeType:'image/webp',data:demoMedia.preparationImage};
    if(hasVideo)assets[preparationVideoId]={id:preparationVideoId,name:'Oil change preparation overview.webm',mimeType:'video/webm',data:demoMedia.preparationVideo};
    lessons[0].blocks = [{ id: uid(), type: 'text', title: 'What you’ll learn', content: 'Prepare for an oil change safely, identify the correct oil and filter using service information, and plan for responsible used-oil handling.' }];
    lessons[1].blocks = [
      { id: uid(), type: 'callout', title: 'Start with the manual', content: 'Before buying supplies or starting work, confirm the specified oil, filter, service interval, and procedure in the vehicle owner’s manual or manufacturer service information.' },
      ...(hasImage?[{id:uid(),type:'image',title:'Example preparation workspace',content:'An example of supplies to gather before starting.',alt:'Four illustrated panels show a person checking the vehicle manual beside a car, gathering oil supplies, preparing tools beside a parked car, and taking used oil to a collection point. The car stays on level ground and nobody is under it.',longDescription:'The four panels show: a person reading the vehicle manual beside a parked car; oil, a filter, gloves, and a drain pan gathered on a bench; tools prepared beside a parked car with its hood open; and used oil carried to a collection point. The illustration shows preparation, not the vehicle-specific service procedure. The car remains on level ground and nobody is underneath it.',attribution:'AI-generated for LessonGlyph sample course',source:'LessonGlyph sample course',license:'Apache-2.0',assetId:preparationImageId}]:[]),
      { id: uid(), type: 'quiz', title: 'Where do you confirm the oil and filter requirements?', content: '', points:10, maxAttempts:2, answers: [{id:uid(),text:'The vehicle owner’s manual or manufacturer service information',correct:true}, {id:uid(),text:'The oil color and a filter that looks similar'}, {id:uid(),text:'A specification from a different vehicle'}], correctFeedback:'Correct. Requirements vary by vehicle, so use its service information.', incorrectFeedback:'Check the owner’s manual or manufacturer service information for the vehicle-specific requirements.', feedback:'Use vehicle-specific service information.', category:'Vehicle-specific requirements', objectiveTags:['use-service-information'], difficulty:'easy', version:1 }
    ];
    lessons[2].blocks = [
      ...(hasVideo?[{id:uid(),type:'video',title:'Oil-change preparation in four steps',content:'A short planning overview. Always follow the service information for the specific vehicle.',assetId:preparationVideoId,attribution:'AI-generated for LessonGlyph sample course',source:'LessonGlyph sample course',license:'Apache-2.0',language:'en-US',transcript:'Check the vehicle manual for oil, filter, and service steps. Set up on level ground with the engine off. Prepare a pan to collect used oil. Take used oil to an approved collection point.',captionsVtt:'WEBVTT\n\n00:00:00.000 --> 00:00:01.200\nCheck the vehicle manual for oil, filter, and service steps.\n\n00:00:01.200 --> 00:00:02.400\nSet up on level ground with the engine off.\n\n00:00:02.400 --> 00:00:03.600\nPrepare a pan to collect used oil.\n\n00:00:03.600 --> 00:00:05.000\nTake used oil to an approved collection point.',visualDescription:'An animated four-step sequence: check service information, set up safely, collect used oil, and recycle it responsibly.',duration:5,checkpoints:[]}]:[]),
      { id: uid(), type: 'sort', title: 'Put the preparation steps in order', content: 'Arrange these general planning steps before carrying out the vehicle-specific service procedure.', points:0, maxAttempts:2, items:[{id:uid(),text:'Review the owner’s manual for the specified oil, filter, and procedure'},{id:uid(),text:'Set up on stable, level ground with the engine off'},{id:uid(),text:'Prepare the correct supplies and a pan to collect used oil'},{id:uid(),text:'Follow the manual, check the result as directed, and arrange used-oil recycling'}], correctFeedback:'That is a safe general preparation sequence. Follow the vehicle-specific instructions throughout.', incorrectFeedback:'Start by checking the vehicle’s service information, then prepare the work area and supplies.', category:'Oil change preparation', objectiveTags:['prepare-safely','handle-used-oil'], difficulty:'medium', version:1 },
      { id: uid(), type: 'matching', title: 'Match each item to its purpose', content: 'Match each supply or tool to the role it plays in planning an oil change.', points:10, maxAttempts:2, pairs:[{id:uid(),left:'Owner’s manual or service information',right:'Specifies vehicle requirements and procedure'},{id:uid(),left:'Drain pan',right:'Collects used oil'},{id:uid(),left:'Properly rated vehicle supports',right:'Support a raised vehicle at specified points'},{id:uid(),left:'Approved collection point',right:'Accepts used oil for recycling or disposal'}], correctFeedback:'Each item is matched to its role.', incorrectFeedback:'Review the purpose of each item and try the matches again.', category:'Oil change preparation', objectiveTags:['prepare-safely','handle-used-oil'], difficulty:'easy', version:1 }
    ];
    lessons[3].blocks = [{ id: uid(), type: 'scenario', title: 'Preparing for an oil change', content: 'A car is due for an oil change. Before beginning, choose the safest way to prepare.', interaction:createStarterScenario('Preparing for an oil change','A car is due for an oil change. Before beginning, choose the safest way to prepare.') }];
    lessons[4].blocks = [{ id: uid(), type: 'callout', title: 'Remember', content: 'Use the vehicle owner’s manual for service requirements, never work beneath a car supported only by a jack, and take used oil to an approved collection point.' }];
    return { schema: SCHEMA, spellingDictionary:{terms:['four-step','oil-change','used-oil','vehicle-specific'],ignoredWords:[]}, objectives:[{id:uid(),label:'Prepare safely for an oil change',description:'Plan the work area and supplies while following vehicle-specific safety requirements.',tags:['prepare-safely']},{id:uid(),label:'Use vehicle-specific service information',description:'Identify the correct oil, filter, and procedure for a particular vehicle.',tags:['use-service-information']},{id:uid(),label:'Handle used oil responsibly',description:'Collect used oil and arrange proper recycling or disposal.',tags:['handle-used-oil']}], questionBank: [], assessmentPolicy: { type: 'formative', passingPercent: 70, randomizeQuestions: false, partialCredit: false, answerReview: 'after-completion', poolCategory: '', poolSize: 0, poolSource: 'lesson', poolLessonId: lessons[1]?.id||lessons[0]?.id||'' }, id: 'local-default-course', title, locale: 'en-US', theme: 'warm', appearance:{font:'editorial',density:'comfortable',reduceMotion:true}, modules:[module], lessons, assets, metadata: { createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), courseIdentifier:'urn:uuid:local-default-course', importSources:[] } };
  }
  function createBlankProject(title = 'Untitled course') {
    const id=uid(),module={id:uid(),title:'Module 1'},lessons=[{ id: uid(), moduleId:module.id, title: 'Untitled lesson', introduction: 'Add a short introduction to this lesson.', locale: '', blocks: [] }];
    return { schema: SCHEMA, spellingDictionary:{terms:[],ignoredWords:[]}, objectives:[], questionBank: [], assessmentPolicy: { type: 'formative', passingPercent: 70, randomizeQuestions: false, partialCredit: false, answerReview: 'after-completion', poolCategory: '', poolSize: 0, poolSource: 'lesson', poolLessonId: lessons[0].id }, id, title, locale: 'en-US', theme: 'warm', appearance:{font:'editorial',density:'comfortable',reduceMotion:true}, modules:[module], lessons, assets, metadata: { createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), courseIdentifier:'urn:uuid:'+id, importSources:[] } };
  }
  function createScenario(title = 'A blank screen', content = 'A learner arrives to find the projector showing no image. What would they check first?', visual = '') {
    const start=uid(),decision=uid(),source=uid(),projector=uid(),end=uid();
    return { startNodeId:start, variables:[], nodes:[
      {id:start,type:'start',title,content,...(visual==='signal-path'?{visual}:{}),choices:[]},
      {id:decision,type:'decision',title:'What would you check first?',content:'Choose a step in the signal path.',choices:[
        {id:uid(),text:'Check the source',nextNodeId:source,feedback:'Start at the source and follow the signal.',scoreDelta:1},
        {id:uid(),text:'Check the projector first',nextNodeId:projector,feedback:'The source is the first point in the signal path.',scoreDelta:0}
      ]},
      {id:source,type:'scene',title:'Check the source',content:'The laptop is sending a signal. Continue along the path.',choices:[]},
      {id:projector,type:'scene',title:'Check the projector',content:'The projector is downstream. Trace the signal from its source first.',choices:[]},
      {id:end,type:'end',title:'Scenario complete',content:'Review the signal path before changing classroom equipment.',choices:[]}
    ], edges:[{id:uid(),from:start,to:decision,label:'Continue'},{id:uid(),from:source,to:end,label:'Continue'},{id:uid(),from:projector,to:end,label:'Continue'}] };
  }
  function createStarterScenario(title, content) {
    const graph=createScenario(title,content);
    const start=graph.nodes.find(node=>node.type==='start'),decision=graph.nodes.find(node=>node.type==='decision'),outcome=graph.nodes.find(node=>node.type==='end');
    if(!start||!decision||!outcome)return graph;
    const safety={...outcome,id:uid(),type:'scene',flowLabel:'Safety feedback',title:'Pause and review',content:'Never work beneath a vehicle supported only by a jack. If access requires lifting, use the vehicle maker’s specified lift points and properly rated supports, or have a qualified technician do the work.',choices:[]};
    graph.variables=[
      {id:uid(),name:'unsafeChoices',type:'number',initialValue:0,scope:'interaction'},
      {id:uid(),name:'safeSetupConfirmed',type:'boolean',initialValue:false,scope:'interaction'},
      {id:uid(),name:'score',type:'number',initialValue:0,scope:'interaction'}
    ];
    outcome.flowLabel='Safe preparation';
    outcome.title='Ready to begin';
    outcome.content='Good preparation. Follow the vehicle owner’s manual for the specified oil and filter, service procedure, and disposal guidance. Keep the car on a stable, level surface; if it must be raised, never rely on a jack alone.';
    decision.title='Choose a safe setup';
    decision.content='What should you do before draining the oil?';
    decision.choices=[
      {id:uid(),text:'Park on level ground, switch off the engine, check the owner’s manual for the correct oil and filter, and prepare a drain pan.',nextNodeId:outcome.id,feedback:'Correct. Confirm vehicle-specific requirements before starting.',scoreDelta:1,actions:[{type:'setVariable',variableId:graph.variables.find(variable=>variable.name==='safeSetupConfirmed').id,value:true},{type:'incrementVariable',variableId:graph.variables.find(variable=>variable.name==='score').id,value:1}]},
      {id:uid(),text:'Use whatever oil is available and choose a filter that looks similar.',nextNodeId:safety.id,feedback:'Oil and filter requirements vary by vehicle. Check the owner’s manual or service information first.',scoreDelta:0,actions:[{type:'incrementVariable',variableId:graph.variables.find(variable=>variable.name==='unsafeChoices').id,value:1}]},
      {id:uid(),text:'Raise the car with a jack and crawl underneath without adding supports.',nextNodeId:safety.id,feedback:'Never work beneath a vehicle supported only by a jack.',scoreDelta:0,actions:[{type:'incrementVariable',variableId:graph.variables.find(variable=>variable.name==='unsafeChoices').id,value:1}]}
    ];
    graph.nodes=[start,decision,outcome,safety];
    graph.edges=[{id:uid(),from:start.id,to:decision.id,label:'Continue'},{id:uid(),from:safety.id,to:decision.id,label:'Review and choose again'}];
    return graph;
  }
  function migrateStarterScenarioSemantics(project) {
    if (!project || typeof project !== 'object' || project.id !== 'local-default-course' || !Array.isArray(project.lessons)) return project;
    const copy = JSON.parse(JSON.stringify(project));
    for (const lesson of copy.lessons) for (const block of Array.isArray(lesson?.blocks) ? lesson.blocks : []) {
      if (block?.type !== 'scenario' || !Array.isArray(block.interaction?.nodes)) continue;
      const edges = Array.isArray(block.interaction.edges) ? block.interaction.edges : [];
      for (const node of block.interaction.nodes) if (node?.type === 'outcome' && (edges.some(edge => edge?.from === node.id) || node.choices?.length)) node.type = 'scene';
    }
    return copy;
  }
  function normalizeCurrent(project) {
    if (!project || typeof project !== 'object' || !Array.isArray(project.lessons)) return project;
    const copy = JSON.parse(JSON.stringify(project));
if(copy.id==='local-default-course'){
      const lessons=copy.lessons||[],oldQuestion=lessons[1]?.blocks?.find(block=>block?.type==='quiz'&&block.title==='Where would you check first?'),oldScenario=lessons[3]?.blocks?.find(block=>block?.type==='scenario'),scenarioDecision=oldScenario?.interaction?.nodes?.find(node=>node.type==='decision'),starterQuizAnswers=['The projector','The input switcher','The laptop (source)'];
      const originalOpening=lessons[0]?.blocks?.[0]?.content==='Identify the source, signal path, and display. Practice choosing safe troubleshooting steps before applying them in a classroom.';
      const originalDiagram=lessons[1]?.blocks?.some(block=>block?.type==='image'&&block.title==='Signal path diagram'&&block.alt==='The video signal flows from the laptop source through the input switcher to the projector. When troubleshooting, check each connection in that order.');
      const originalAssessments=!!oldQuestion&&starterQuizAnswers.every(text=>oldQuestion.answers?.some(answer=>answer.text===text))&&lessons[2]?.blocks?.some(block=>block?.type==='sort'&&block.title==='Put the troubleshooting steps in order');
      const originalScenario=oldScenario?.title==='A blank screen'&&scenarioDecision&&starterQuizAnswers.every(text=>scenarioDecision.choices?.some(choice=>choice.text===text))||oldScenario?.title==='Preparing for an oil change'&&scenarioDecision?.title==='Choose a safe setup';
      const originalWrapUp=['Start with the source. Trace the signal path. Verify each change before proceeding.','Check the vehicle owner’s manual for service requirements, use proper support if lifting the car, and recycle used oil through an approved collection point.'].includes(lessons[4]?.blocks?.[0]?.content);
      if(copy.title==='Classroom Technology Basics'&&lessons.length===5&&originalOpening&&originalDiagram&&originalAssessments&&originalScenario&&originalWrapUp){
        const updated=createProject('Car Oil Change Basics');
        copy.title=updated.title;copy.modules=updated.modules;copy.lessons=updated.lessons;copy.objectives=updated.objectives;copy.questionBank=updated.questionBank;copy.assessmentPolicy={...copy.assessmentPolicy,poolSource:'lesson',poolLessonId:updated.assessmentPolicy.poolLessonId,poolCategory:'',poolSize:0};copy.metadata={...copy.metadata,updatedAt:new Date().toISOString()};
      }
    }
const oilStarter=copy.lessons||[],starterOpening='Prepare for an oil change safely, identify the correct oil and filter using service information, and plan for responsible used-oil handling.',starterReminder='Use the vehicle owner’s manual for service requirements, never work beneath a car supported only by a jack, and take used oil to an approved collection point.';
    const currentStarter=copy.title==='Car Oil Change Basics'&&oilStarter.length===5&&oilStarter[0]?.title==='Welcome'&&oilStarter[0]?.blocks?.[0]?.title==='What you’ll learn'&&oilStarter[0]?.blocks?.[0]?.content===starterOpening&&oilStarter[1]?.title==='Check the service information'&&oilStarter[1]?.blocks?.some(block=>block?.type==='quiz'&&block.title==='Where do you confirm the oil and filter requirements?')&&oilStarter[2]?.title==='Prepare safely'&&oilStarter[2]?.blocks?.some(block=>block?.type==='sort'&&block.title==='Put the preparation steps in order')&&oilStarter[2]?.blocks?.some(block=>block?.type==='matching'&&block.title==='Match each item to its purpose')&&oilStarter[3]?.title==='Practice an oil change'&&oilStarter[3]?.blocks?.some(block=>block?.type==='scenario'&&block.title==='Preparing for an oil change'&&block.content==='A car is due for an oil change. Before beginning, choose the safest way to prepare.')&&oilStarter[4]?.title==='Finish responsibly'&&oilStarter[4]?.blocks?.[0]?.content===starterReminder;
    if(currentStarter){
      let starterChanged=false;
      const image=oilStarter.flatMap(lesson=>lesson.blocks||[]).find(block=>block.type==='image'&&block.title==='Example preparation workspace');
      const video=oilStarter.flatMap(lesson=>lesson.blocks||[]).find(block=>block.type==='video'&&block.title==='Oil-change preparation in four steps');
      const legacyAlt='A car sits on level garage flooring with its hood open. A vehicle manual, generic oil container, new oil filter, gloves, and drain pan are arranged on a workbench; no one is beneath the car.';
      const revisedAlt='Four illustrated panels show a person checking the vehicle manual beside a car, gathering oil supplies, preparing tools beside a parked car, and taking used oil to a collection point. The car stays on level ground and nobody is under it.';
      if(image){
        if(image.alt===legacyAlt){image.alt=revisedAlt;starterChanged=true}
        if(!image.license&&image.attribution==='Generated for the LessonGlyph sample course'){image.attribution='AI-generated for LessonGlyph sample course';image.source='LessonGlyph sample course';image.license='Apache-2.0';starterChanged=true}
        if(image.longDescription?.startsWith('The car remains on level ground.')){image.longDescription='The four panels show: a person reading the vehicle manual beside a parked car; oil, a filter, gloves, and a drain pan gathered on a bench; tools prepared beside a parked car with its hood open; and used oil carried to a collection point. The illustration shows preparation, not the vehicle-specific service procedure. The car remains on level ground and nobody is underneath it.';starterChanged=true}
      }
      if(video){
        if(!video.license&&!video.attribution){video.attribution='AI-generated for LessonGlyph sample course';video.source='LessonGlyph sample course';video.license='Apache-2.0';starterChanged=true}
        const oldSentence='Recycle used oil at an approved collection point.',newSentence='Take used oil to an approved collection point.';
        if(String(video.transcript||'').includes(oldSentence)){video.transcript=video.transcript.replace(oldSentence,newSentence);starterChanged=true}
        if(String(video.captionsVtt||'').includes(oldSentence)){video.captionsVtt=video.captionsVtt.replace(oldSentence,newSentence);starterChanged=true}
      }
      const matching=oilStarter.flatMap(lesson=>lesson.blocks||[]).find(block=>block.type==='matching'&&block.title==='Match each item to its purpose');
      if(matching&&String(matching.content||'').includes('Connect each resource or tool to the role it plays')){matching.content=matching.content.replace('Connect each resource or tool to the role it plays','Match each supply or tool to the role it plays');starterChanged=true}
      copy.spellingDictionary||={terms:[],ignoredWords:[]};
      const starterTerms=['four-step','oil-change','used-oil','vehicle-specific'],currentTerms=copy.spellingDictionary.terms||[],nextTerms=[...new Set([...currentTerms,...starterTerms])].slice(0,5000);
      if(JSON.stringify(nextTerms)!==JSON.stringify(currentTerms)){copy.spellingDictionary.terms=nextTerms;starterChanged=true}
      if(starterChanged){copy.metadata||={};copy.metadata.updatedAt=new Date().toISOString()}
    }
    if(currentStarter&&Object.keys(copy.assets||{}).length===0){
      const updated=createProject('Car Oil Change Basics');
      copy.modules=updated.modules;copy.lessons=updated.lessons;copy.objectives=updated.objectives;copy.questionBank=updated.questionBank;copy.assets=updated.assets;copy.assessmentPolicy={...copy.assessmentPolicy,poolSource:'lesson',poolLessonId:updated.assessmentPolicy.poolLessonId,poolCategory:'',poolSize:0};copy.metadata={...copy.metadata,updatedAt:new Date().toISOString()};
    }
    const answerIds = new Set();
    for(const [id,asset]of Object.entries(project.assets||{}))if(asset?.mediaBlob instanceof Blob&&copy.assets?.[id])copy.assets[id].mediaBlob=asset.mediaBlob;
    const moduleIds=new Set();if(!Array.isArray(copy.modules))copy.modules=[];copy.modules=copy.modules.filter(module=>{if(!module||typeof module.id!=='string'||!module.id||moduleIds.has(module.id)||typeof module.title!=='string'||!module.title.trim())return false;moduleIds.add(module.id);return true}).map(module=>{module.title=module.title.trim().slice(0,500);return module});if(!copy.modules.length){const module={id:uid(),title:'Module 1'};copy.modules.push(module);moduleIds.add(module.id)}if(copy.id==='local-default-course'&&copy.modules.length===1&&copy.modules[0].title==='Module 1')copy.modules[0].title='Core concepts';for(const lesson of copy.lessons){if(!lesson||typeof lesson!=='object')continue;if(!moduleIds.has(lesson.moduleId))lesson.moduleId=copy.modules[0].id}const moduleOrder=new Map(copy.modules.map((module,index)=>[module.id,index]));copy.lessons.sort((a,b)=>(moduleOrder.get(a?.moduleId)??Number.MAX_SAFE_INTEGER)-(moduleOrder.get(b?.moduleId)??Number.MAX_SAFE_INTEGER));
    if (!copy.assets) copy.assets = {};if(!copy.metadata||typeof copy.metadata!=='object'||Array.isArray(copy.metadata))copy.metadata={createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()};if(!Array.isArray(copy.metadata.importSources))copy.metadata.importSources=[];if(typeof copy.metadata.publicationVersion!=='string'||!copy.metadata.publicationVersion.trim())copy.metadata.publicationVersion='1.0.0';else copy.metadata.publicationVersion=copy.metadata.publicationVersion.trim().slice(0,50);if(typeof copy.metadata.courseIdentifier!=='string'||!copy.metadata.courseIdentifier.trim())copy.metadata.courseIdentifier='urn:uuid:'+copy.id;
    if(copy.theme==='custom'&&!validBrandPack(copy.brandPack)){copy.theme='warm';copy.brandPack=null}
    const appearanceDefaults={font:'editorial',density:'comfortable',reduceMotion:true};copy.appearance={...appearanceDefaults,...(copy.appearance&&typeof copy.appearance==='object'?copy.appearance:{})};if(!['editorial','modern','system'].includes(copy.appearance.font))copy.appearance.font='editorial';if(!['compact','comfortable','relaxed'].includes(copy.appearance.density))copy.appearance.density='comfortable';if(typeof copy.appearance.reduceMotion!=='boolean')copy.appearance.reduceMotion=true;
    if(!copy.spellingDictionary||typeof copy.spellingDictionary!=='object')copy.spellingDictionary={terms:[],ignoredWords:[]};
    if(!Array.isArray(copy.spellingDictionary.terms))copy.spellingDictionary.terms=[];
    copy.spellingDictionary.terms=[...new Set(copy.spellingDictionary.terms.filter(term=>typeof term==='string').map(term=>term.trim()).filter(Boolean))].slice(0,5000);
    if(!Array.isArray(copy.spellingDictionary.ignoredWords))copy.spellingDictionary.ignoredWords=[];
    copy.spellingDictionary.ignoredWords=[...new Set(copy.spellingDictionary.ignoredWords.filter(word=>typeof word==='string').map(word=>word.trim().normalize('NFKC').toLowerCase()).filter(word=>word&&word.length<=100))].slice(0,5000);
    if (!Array.isArray(copy.objectives)) copy.objectives = [];
    copy.objectives = copy.objectives.filter(item => item && typeof item.id === 'string' && item.id && typeof item.label === 'string').map(item => ({id:item.id.startsWith('objective-')?uid():item.id,label:item.label.trim().slice(0,500),description:typeof item.description==='string'?item.description.slice(0,2000):'',tags:[...new Set((Array.isArray(item.tags)?item.tags:[]).filter(tag=>typeof tag==='string').map(tag=>tag.trim()).filter(Boolean))].slice(0,100)}));
    if (!Array.isArray(copy.questionBank)) copy.questionBank = [];
    const policyDefaults={type:'formative',passingPercent:70,randomizeQuestions:false,partialCredit:false,answerReview:'after-completion',poolCategory:'',poolSize:0,poolSource:'lesson',poolLessonId:copy.lessons[0]?.id||''};
    copy.assessmentPolicy={...policyDefaults,...(copy.assessmentPolicy&&typeof copy.assessmentPolicy==='object'?copy.assessmentPolicy:{})};
    if(!copy.lessons.some(lesson=>lesson?.id===copy.assessmentPolicy.poolLessonId))copy.assessmentPolicy.poolLessonId=copy.lessons[0]?.id||'';
    for (const lesson of copy.lessons) for (const block of (Array.isArray(lesson?.blocks) ? lesson.blocks : [])) {
      if(block?.type==='sorting')block.type='sort';
      if(copy.id==='local-default-course'&&block?.type==='image'&&block.alt==='A laptop sends a video signal to an input switcher, which routes it to a projector.')block.alt='The video signal flows from the laptop source through the input switcher to the projector. When troubleshooting, check each connection in that order.';
      if(block?.type==='callout'){
        for(const field of ['calloutTextColor','calloutBackgroundColor'])if(typeof block[field]!=='string'||!/^#[0-9a-f]{6}$/i.test(block[field]))delete block[field];
      }else{delete block.calloutTextColor;delete block.calloutBackgroundColor}
      if(block?.type==='text'&&block.headingLevel!=null&&(!Number.isInteger(block.headingLevel)||block.headingLevel<2||block.headingLevel>6))delete block.headingLevel;
      if(block?.type==='code'&&!CODE_LANGUAGES.has(block.language))block.language='text';
      if(block?.type==='hotspot'&&!Array.isArray(block.hotspots))block.hotspots=[];
      if(['accordion','tabs','flashcards','timeline','cards'].includes(block?.type)&&!Array.isArray(block.items)){
        const title=typeof block.title==='string'&&block.title.trim()?block.title:'New item',content=typeof block.content==='string'?block.content:'';
        if(block.type==='flashcards')block.items=[{id:uid(),front:title,back:content||'Add the answer or explanation here.'}];
        else if(block.type==='timeline')block.items=[{id:uid(),date:'',title,content}];
        else if(block.type==='tabs')block.items=[{id:uid(),title:'Tab 1',content},{id:uid(),title:'Tab 2',content:'Add content for this tab.'}];
        else block.items=[{id:uid(),title:block.type==='cards'?'Card 1':'Details',content}];
      }
      if (block?.type === 'scenario' && (!block.interaction || typeof block.interaction !== 'object')) block.interaction = createScenario(block.title,block.content);
      if(block?.type==='scenario'&&Array.isArray(block.interaction?.variables))for(const variable of block.interaction.variables){if(!variable||typeof variable!=='object')continue;if(!['boolean','number','string','selection','enum','array'].includes(variable.type))variable.type='string';if(!['interaction','project'].includes(variable.scope))variable.scope='interaction';if(variable.type==='number'){const value=typeof variable.initialValue==='number'?variable.initialValue:Number(variable.initialValue);variable.initialValue=Number.isFinite(value)?value:0;delete variable.options}else if(variable.type==='boolean'){variable.initialValue=typeof variable.initialValue==='boolean'?variable.initialValue:String(variable.initialValue).toLowerCase()==='true';delete variable.options}else if(variable.type==='array'){variable.initialValue=Array.isArray(variable.initialValue)?variable.initialValue.filter(item=>typeof item==='string'||typeof item==='boolean'||typeof item==='number'&&Number.isFinite(item)).slice(0,100):[];delete variable.options}else if(variable.type==='enum'||variable.type==='selection'){const initial=String(variable.initialValue??''),options=[...new Set((Array.isArray(variable.options)?variable.options:[]).filter(item=>typeof item==='string'&&item.trim()).map(item=>item.trim()))].slice(0,100);variable.options=options.length?options:[initial||'Option 1'];variable.initialValue=variable.options.includes(initial)?initial:variable.options[0]}else{variable.initialValue=String(variable.initialValue??'').slice(0,10000);delete variable.options}}
      if (block?.type === 'quiz' && !['single','multiple','trueFalse','textEntry'].includes(block.questionType)) block.questionType='single';
      if (block?.type === 'video') { if (!Array.isArray(block.checkpoints)) block.checkpoints=[]; for(const checkpoint of block.checkpoints)if(checkpoint&&typeof checkpoint==='object'){if(!['question','reflection','explanation'].includes(checkpoint.activityType))checkpoint.activityType='question';if(typeof checkpoint.pause!=='boolean')checkpoint.pause=true;if(typeof checkpoint.responseRequired!=='boolean')checkpoint.responseRequired=false;if(checkpoint.responseRequired)checkpoint.pause=true} if (typeof block.transcript !== 'string') block.transcript=''; if (typeof block.visualDescription !== 'string') block.visualDescription=''; if (typeof block.captionsVtt !== 'string') block.captionsVtt=''; if (typeof block.language !== 'string') block.language='en-US'; if (typeof block.attribution !== 'string') block.attribution='';if(!Array.isArray(block.chapters))block.chapters=[];block.chapters=block.chapters.slice(0,100).filter(chapter=>chapter&&typeof chapter==='object').map(chapter=>({id:typeof chapter.id==='string'&&chapter.id?chapter.id:uid(),title:String(chapter.title||'').slice(0,120),at:Number.isFinite(Number(chapter.at))&&Number(chapter.at)>=0?Number(chapter.at):0})); }
      if (block?.type === 'audio') { if (typeof block.transcript !== 'string') block.transcript=''; if (typeof block.language !== 'string') block.language='en-US'; if (typeof block.attribution !== 'string') block.attribution=''; if(!Array.isArray(block.chapters))block.chapters=[];block.chapters=block.chapters.slice(0,100).filter(chapter=>chapter&&typeof chapter==='object').map(chapter=>({id:typeof chapter.id==='string'&&chapter.id?chapter.id:uid(),title:String(chapter.title||'').slice(0,120),at:Number.isFinite(Number(chapter.at))&&Number(chapter.at)>=0?Number(chapter.at):0})); }
      if (!['quiz','matching','sort'].includes(block?.type)) continue;
      if (!Array.isArray(block.objectiveTags)) block.objectiveTags=[];
      if (!Number.isInteger(block.version)||block.version<1) block.version=1;
      if (!['easy','medium','hard'].includes(block.difficulty)) block.difficulty='medium';
      if (typeof block.category!=='string') block.category='';
      if (!Array.isArray(block.answers)) continue;
      if (block.points == null) block.points = 1;
      if (block.maxAttempts == null) block.maxAttempts = 2;
      if (typeof block.correctFeedback !== 'string') block.correctFeedback = block.feedback ? `Correct. ${block.feedback}` : 'Correct.';
      if(!Array.isArray(block.objectiveTags))block.objectiveTags=[];
      if(!Number.isInteger(block.version)||block.version<1)block.version=1;
      if(!['easy','medium','hard'].includes(block.difficulty))block.difficulty='medium';
      if (typeof block.incorrectFeedback !== 'string') block.incorrectFeedback = block.feedback ? `Not quite. ${block.feedback}` : 'Review the lesson and try again.';
      for (const answer of block.answers) {
        if (!answer || typeof answer !== 'object') continue;
        if (typeof answer.id !== 'string' || !answer.id || answerIds.has(answer.id)) answer.id = uid();
        answerIds.add(answer.id);
      }
    }
    const bankIds=new Set(copy.questionBank.map(item=>item?.bankId||item?.id).filter(Boolean));
    for(const lesson of copy.lessons)for(const block of (Array.isArray(lesson?.blocks)?lesson.blocks:[]))if(['quiz','matching','sort'].includes(block?.type)){
      block.bankId=block.bankId||block.id;
      if(!bankIds.has(block.bankId)){const record=JSON.parse(JSON.stringify(block));record.id=block.bankId;record.bankId=block.bankId;record.version=record.version||1;record.difficulty=record.difficulty||'medium';copy.questionBank.push(record);bankIds.add(block.bankId)}
    }
    for(const item of copy.questionBank){if(!item||typeof item!=='object')continue;if(!item.bankId)item.bankId=item.id;else item.id=item.bankId;if(!Number.isInteger(item.version)||item.version<1)item.version=1;if(!['easy','medium','hard'].includes(item.difficulty))item.difficulty='medium';if(typeof item.category!=='string')item.category='';if(!Array.isArray(item.objectiveTags))item.objectiveTags=[]}
    if(!copy.objectives.length){const tags=new Set([...copy.lessons.flatMap(lesson=>(lesson.blocks||[]).flatMap(block=>block.objectiveTags||[])),...copy.questionBank.flatMap(item=>item.objectiveTags||[])].filter(tag=>typeof tag==='string'&&tag.trim()));copy.objectives=[...tags].map(tag=>{const label=tag.replace(/[-_]+/g,' ').replace(/^./,letter=>letter.toUpperCase());return{id:uid(),label,description:`Demonstrate ${label.toLowerCase()}.`,tags:[tag]}})}
    return copy;
  }
  function normalize(project) {
    if (!project || typeof project !== 'object' || Array.isArray(project)) return project;
    let migrated = project;
    const visited = new Set();
    while (migrated.schema !== SCHEMA) {
      const from = migrated.schema, migration = PROJECT_MIGRATIONS.get(from);
      if (!migration || visited.has(from) || typeof migration.to !== 'string' || typeof migration.migrate !== 'function') return project;
      visited.add(from);
      const next = migration.migrate(migrated);
      if (!next || typeof next !== 'object' || Array.isArray(next)) return project;
      next.schema = migration.to;
      migrated = next;
    }
    return normalizeCurrent(migrated);
  }

  function validScenarioAction(action,variables){if(!action||typeof action!=='object'||Array.isArray(action)||Object.keys(action).some(key=>!['type','variableId','value'].includes(key)))return false;const variable=variables.find(item=>item?.id===action.variableId);if(!variable)return false;const numberValue=typeof action.value==='number'&&Number.isFinite(action.value),array=Array.isArray(action.value)&&action.value.length<=100&&action.value.every(value=>typeof value==='string'&&value.length<=10000||typeof value==='boolean'||typeof value==='number'&&Number.isFinite(value));const setValid=action.type==='setVariable'&&(variable.type==='number'?numberValue:variable.type==='boolean'?typeof action.value==='boolean':variable.type==='array'?array:typeof action.value==='string'&&action.value.length<=10000&&(!['enum','selection'].includes(variable.type)||variable.options.includes(action.value)));return setValid||action.type==='incrementVariable'&&variable.type==='number'&&numberValue}
  function validScenarioConditionExpression(expression,variables,depth=0,budget={count:0}){if(!expression||typeof expression!=='object'||Array.isArray(expression)||depth>8||++budget.count>100)return false;if(expression.type==='all'||expression.type==='any')return Object.keys(expression).every(key=>['type','conditions'].includes(key))&&Array.isArray(expression.conditions)&&expression.conditions.length>0&&expression.conditions.length<=100&&expression.conditions.every(item=>validScenarioConditionExpression(item,variables,depth+1,budget));if(expression.type==='not')return Object.keys(expression).every(key=>['type','condition'].includes(key))&&validScenarioConditionExpression(expression.condition,variables,depth+1,budget);if(expression.type!=='compare'||Object.keys(expression).some(key=>!['type','variableId','operator','value'].includes(key)))return false;const variable=variables.find(item=>item?.id===expression.variableId),operator=expression.operator||'equals';if(!variable)return false;const numeric=['equals','notEquals','greaterThan','lessThan'].includes(operator),logical=['equals','notEquals','truthy'].includes(operator);if(variable.type==='number')return numeric&&Number.isFinite(expression.value);if(variable.type==='array')return logical&&(operator==='truthy'||Array.isArray(expression.value)&&expression.value.length<=100&&expression.value.every(item=>typeof item==='string'&&item.length<=10000||typeof item==='boolean'||typeof item==='number'&&Number.isFinite(item)));if(!logical||operator!=='truthy'&&typeof expression.value!==(variable.type==='boolean'?'boolean':'string'))return false;return !['enum','selection'].includes(variable.type)||operator==='truthy'||variable.options.includes(expression.value)}
  function validScenarioVariable(variable){if(!variable||typeof variable!=='object'||typeof variable.id!=='string'||!variable.id||typeof variable.name!=='string'||!variable.name.trim()||variable.name.length>100||!['boolean','number','string','selection','enum','array'].includes(variable.type)||!['interaction','project'].includes(variable.scope))return false;if(variable.type==='number')return Number.isFinite(variable.initialValue);if(variable.type==='boolean')return typeof variable.initialValue==='boolean';if(variable.type==='array')return Array.isArray(variable.initialValue)&&variable.initialValue.length<=100&&variable.initialValue.every(item=>typeof item==='string'&&item.length<=10000||typeof item==='boolean'||typeof item==='number'&&Number.isFinite(item));if(variable.type==='enum'||variable.type==='selection')return Array.isArray(variable.options)&&variable.options.length>=1&&variable.options.length<=100&&variable.options.every(item=>typeof item==='string'&&!!item.trim()&&item.length<=1000)&&new Set(variable.options).size===variable.options.length&&variable.options.includes(variable.initialValue);return typeof variable.initialValue==='string'&&variable.initialValue.length<=10000}
  function validate(project) {
    const errors = [];
    if (!project || project.schema !== SCHEMA) errors.push('Unsupported project schema.');
    if (typeof project?.id !== 'string' || !project.id) errors.push('Project ID is required.');
    if (typeof project?.title !== 'string' || !project.title.trim()) errors.push('Project title is required.');
    if (typeof project?.title === 'string' && project.title.length > 500) errors.push('Project title exceeds the 500 character limit.');
    if (typeof project?.locale !== 'string' || !validLanguageTag(project.locale)) errors.push('Project language must be a valid BCP 47 language tag.');
    if(!project?.appearance||!['editorial','modern','system'].includes(project.appearance.font)||!['compact','comfortable','relaxed'].includes(project.appearance.density)||typeof project.appearance.reduceMotion!=='boolean')errors.push('Course appearance settings are invalid.');
    if(project?.theme==='custom'&&!validBrandPack(project.brandPack))errors.push('The custom brand pack is invalid.');
    if(!project?.spellingDictionary||!Array.isArray(project.spellingDictionary.terms)||project.spellingDictionary.terms.length>5000||project.spellingDictionary.terms.some(term=>typeof term!=='string'||!term.trim()||term.length>100)||project.spellingDictionary.ignoredWords!=null&&(!Array.isArray(project.spellingDictionary.ignoredWords)||project.spellingDictionary.ignoredWords.length>5000||project.spellingDictionary.ignoredWords.some(word=>typeof word!=='string'||!word.trim()||word.length>100)))errors.push('Project spelling dictionary is invalid.');
    if (!Array.isArray(project?.lessons)) errors.push('Lessons must be a list.');
    else if (project.lessons.length < 1 || project.lessons.length > 500) errors.push('A project must contain between 1 and 500 lessons.');
    const moduleIds=new Set();if(!Array.isArray(project?.modules)||project.modules.length<1||project.modules.length>100)errors.push('A project must contain between 1 and 100 modules.');else for(const [i,module] of project.modules.entries()){if(!module||typeof module.id!=='string'||!module.id||moduleIds.has(module.id)||typeof module.title!=='string'||!module.title.trim()||module.title.length>500)errors.push(`Module ${i+1} has an invalid or duplicate ID or title.`);if(module?.id)moduleIds.add(module.id)}
    if (!project?.metadata || typeof project.metadata.updatedAt !== 'string') errors.push('Project metadata is required.');
    if(project?.metadata?.publicationVersion!==undefined&&(typeof project.metadata.publicationVersion!=='string'||!/^\d+(?:\.\d+){0,3}(?:[-+][A-Za-z0-9.-]+)?$/.test(project.metadata.publicationVersion)||project.metadata.publicationVersion.length>50))errors.push('Course publication version must use a version such as 1.0 or 1.2.3-beta.');
    if(project?.metadata?.courseIdentifier!==undefined&&!validCourseIdentifier(project.metadata.courseIdentifier))errors.push('Course identifier must be an absolute HTTP(S) URL with a host and no credentials, or a valid URN.');
    const importSources=project?.metadata?.importSources;if(!Array.isArray(importSources)||importSources.length>10)errors.push('Project import sources must be a list of at most 10 files.');else{let sourceBytes=0;const sourceIds=new Set();for(const [index,source] of importSources.entries()){const mimeSet=new Set(['application/vnd.openxmlformats-officedocument.wordprocessingml.document','application/vnd.openxmlformats-officedocument.presentationml.presentation','application/pdf','text/markdown','text/plain','image/png','image/jpeg','image/gif','image/webp','image/svg+xml','audio/mpeg','audio/mp4','audio/aac','audio/ogg','audio/webm','audio/wav','video/mp4','video/webm']);const prefix=typeof source?.mimeType==='string'?`data:${source.mimeType.replace('/', '\/')};base64,`:'';if(!source||typeof source.id!=='string'||!source.id||sourceIds.has(source.id)||typeof source.name!=='string'||!source.name.trim()||source.name.length>500||!mimeSet.has(source.mimeType)||!Number.isInteger(source.size)||source.size<0||source.size>16*1024*1024||typeof source.sha256!=='string'||!/^[0-9a-f]{64}$/.test(source.sha256)||typeof source.data!=='string'||!source.data.startsWith(prefix)||!/^\d{4}-\d\d-\d\dT/.test(source.importedAt||'')){errors.push(`Import source ${index+1} is invalid.`);continue}sourceIds.add(source.id);const encoded=source.data.slice(source.data.indexOf(',')+1);if(!/^[A-Za-z0-9+/]*={0,2}$/.test(encoded)){errors.push(`Import source ${index+1} has invalid encoded data.`);continue}const size=Math.floor(encoded.length*3/4)-(encoded.endsWith('==')?2:encoded.endsWith('=')?1:0);if(size!==source.size)errors.push(`Import source ${index+1} has an invalid size.`);sourceBytes+=size}if(sourceBytes>16*1024*1024)errors.push('Retained source files exceed the 16 MB project limit.')}
    const policy=project?.assessmentPolicy;if(!policy||!['formative','summative'].includes(policy.type)||!Number.isFinite(policy.passingPercent)||policy.passingPercent<0||policy.passingPercent>100||typeof policy.randomizeQuestions!=='boolean'||typeof policy.partialCredit!=='boolean'||!['after-completion','after-each-attempt','never'].includes(policy.answerReview)||typeof policy.poolCategory!=='string'||policy.poolCategory.length>500||!Number.isInteger(policy.poolSize)||policy.poolSize<0||policy.poolSize>100||!['lesson','bank'].includes(policy.poolSource)||typeof policy.poolLessonId!=='string'||!project.lessons.some(lesson=>lesson.id===policy.poolLessonId))errors.push('Assessment policy settings are invalid.');
    const ids = new Set(), blockIds = new Set(), answerIds = new Set();
    const assets = project?.assets == null ? {} : project.assets;
    if (!assets || typeof assets !== 'object' || Array.isArray(assets)) errors.push('Project assets must be a map.');
    let mediaBytes = 0, imageBytes = 0;
    for (const [assetId, asset] of Object.entries(assets && typeof assets === 'object' && !Array.isArray(assets) ? assets : {})) {
      const allowedMime=IMAGE_MIME.has(asset?.mimeType)||VIDEO_MIME.has(asset?.mimeType)||AUDIO_MIME.has(asset?.mimeType)||DOWNLOAD_MIME.has(asset?.mimeType);
      const blobAsset=asset?.mediaBlob instanceof Blob,blobRef=['opfs-blob-v2','idb-blob-v2'].includes(asset?.mediaRef?.store),blobUrl=typeof asset?.data==='string'&&asset.data.startsWith('blob:')&&globalThis.LessonGlyphAssetStore?.sizeOf?.(asset.data)>0,validData=typeof asset?.data==='string'&&(new RegExp(`^data:${asset.mimeType?.replace('/', '\\/')};base64,[A-Za-z0-9+/]+={0,2}$`).test(asset.data)||(blobAsset||blobRef||blobUrl)&&asset.data.startsWith('blob:'));
      if (!assetId || assetId.length > 100 || !asset || asset.id !== assetId || typeof asset.name !== 'string' || asset.name.length > 500 || !allowedMime || !validData) { errors.push('An embedded media asset is invalid.'); continue; }
      if (asset.durationSeconds != null && (!(VIDEO_MIME.has(asset.mimeType) || AUDIO_MIME.has(asset.mimeType)) || !Number.isFinite(asset.durationSeconds) || asset.durationSeconds <= 0)) errors.push('An embedded audio or video duration is invalid.');
      if ((asset.width != null || asset.height != null) && (!IMAGE_MIME.has(asset.mimeType) || !Number.isInteger(asset.width) || !Number.isInteger(asset.height) || asset.width < 1 || asset.height < 1 || asset.width > 8000 || asset.height > 8000 || asset.width * asset.height > 40000000)) errors.push('Embedded image dimensions are invalid.');
      const encoded=typeof asset.data==='string'&&asset.data.startsWith('data:')?asset.data.slice(asset.data.indexOf(',')+1):'',encodedLength=encoded.length;
      const size=blobAsset?asset.mediaBlob.size:blobRef?asset.mediaRef.bytes:blobUrl?globalThis.LessonGlyphAssetStore.sizeOf(asset.data):Math.floor(encodedLength*3/4)-(encoded.endsWith('==')?2:encoded.endsWith('=')?1:0);
      if (IMAGE_MIME.has(asset.mimeType)) { if (size > 50 * 1024 * 1024) errors.push('An embedded image exceeds the 50 MB limit.'); imageBytes += size; }
      else if (size > 512 * 1024 * 1024) errors.push('An embedded non-image file exceeds the 512 MB limit.');
      mediaBytes += size;
    }
    if (Object.keys(assets && typeof assets === 'object' && !Array.isArray(assets) ? assets : {}).length > 500) errors.push('A project cannot contain more than 500 media assets.');
    if (imageBytes > 512 * 1024 * 1024) errors.push('Embedded images exceed the 512 MB project limit.');
    if (mediaBytes > MAX_PROJECT_MEDIA_BYTES) errors.push('All embedded media together exceed the 2,048 MB project limit.');
    const lessons = Array.isArray(project?.lessons) ? project.lessons : [];
    for (const [i, lesson] of lessons.entries()) {
      if (!lesson || typeof lesson !== 'object' || Array.isArray(lesson)) { errors.push(`Lesson ${i + 1} is invalid.`); continue; }
      if (typeof lesson.id !== 'string' || !lesson.id || ids.has(lesson.id)) errors.push(`Lesson ${i + 1} has a missing or duplicate ID.`);
      ids.add(lesson.id);
      if(typeof lesson.moduleId!=='string'||!moduleIds.has(lesson.moduleId))errors.push(`Lesson ${i+1} must belong to a valid module.`);
      if (typeof lesson.title !== 'string' || !lesson.title.trim()) errors.push(`Lesson ${i + 1} needs a title.`);
      if (typeof lesson.title === 'string' && lesson.title.length > 1000) errors.push(`Lesson ${i + 1} title exceeds the 1,000 character limit.`);
      if (lesson.locale != null && lesson.locale !== '' && (typeof lesson.locale !== 'string' || !validLanguageTag(lesson.locale))) errors.push(`Lesson ${i + 1} has an invalid language tag.`);
      if(lesson.provenance?.attribution!=null&&(typeof lesson.provenance.attribution!=='string'||lesson.provenance.attribution.length>2000))errors.push(`Lesson ${i+1} source attribution is invalid or too long.`);
      if(lesson.provenance?.source!=null&&(typeof lesson.provenance.source!=='string'||lesson.provenance.source.length>2000))errors.push(`Lesson ${i+1} source citation is invalid or too long.`);
      if(lesson.provenance?.license!=null&&(typeof lesson.provenance.license!=='string'||lesson.provenance.license.length>1000))errors.push(`Lesson ${i+1} source license is invalid or too long.`);
      if (!Array.isArray(lesson.blocks)) errors.push(`Lesson ${i + 1} blocks must be a list.`);
      else if (lesson.blocks.length > 2000) errors.push(`Lesson ${i + 1} exceeds the block limit.`);
      for (const block of (Array.isArray(lesson.blocks) ? lesson.blocks : [])) {
        if (!block || typeof block !== 'object' || Array.isArray(block)) { errors.push(`A block in lesson ${i + 1} is invalid.`); continue; }
        if (typeof block.id !== 'string' || !block.id || blockIds.has(block.id) || typeof block.type !== 'string' || !block.type || typeof block.content !== 'string') errors.push(`A block in lesson ${i + 1} is invalid.`);
        for(const field of ['calloutTextColor','calloutBackgroundColor'])if(block[field]!=null&&(block.type!=='callout'||typeof block[field]!=='string'||!/^#[0-9a-f]{6}$/i.test(block[field])))errors.push(`A callout color in lesson ${i+1} is invalid.`);
        if(block.headingLevel!=null&&(block.type!=='text'||!Number.isInteger(block.headingLevel)||block.headingLevel<2||block.headingLevel>6))errors.push(`A text heading in lesson ${i+1} must use a level from 2 to 6.`);
        if(block.type!=='code'&&block.language!=null&&block.language!==''&&(typeof block.language!=='string'||!validLanguageTag(block.language)))errors.push(`A content block in lesson ${i+1} has an invalid language tag.`);
        if (block.assetId != null) { const asset=typeof block.assetId==='string'?assets?.[block.assetId]:null,kind=block.type==='image'||block.type==='hotspot'?IMAGE_MIME:block.type==='video'?VIDEO_MIME:block.type==='audio'?AUDIO_MIME:block.type==='download'?DOWNLOAD_MIME:null; if(!asset||!kind?.has(asset.mimeType))errors.push(`A media reference in lesson ${i+1} is invalid for its block type.`); }
        if (block.alt != null && (typeof block.alt !== 'string' || block.alt.length > 10000)) errors.push(`An image description in lesson ${i + 1} is invalid.`);
        if(block.imageFit!=null&&(block.type!=='image'||!['contain','cover','natural'].includes(block.imageFit)))errors.push(`Image fit in lesson ${i+1} is invalid.`);
        if (block.longDescription != null && (block.type !== 'image' || typeof block.longDescription !== 'string' || block.longDescription.length > 10000)) errors.push(`An image long description in lesson ${i + 1} is invalid.`);
        if(block.type==='code'&&(!CODE_LANGUAGES.has(block.language)||block.content.length>100000))errors.push(`A code example in lesson ${i+1} has an invalid language or exceeds 100,000 characters.`);
        if(block.type==='reveal'){const trigger=lesson.blocks.find(item=>item.id===block.triggerBlockId);if(!trigger||trigger.type!=='quiz')errors.push(`A conditional reveal in lesson ${i+1} must reference a knowledge check in the same lesson.`);if(!['answered','correct'].includes(block.condition))errors.push(`A conditional reveal in lesson ${i+1} has an invalid reveal condition.`)}
        if (block.decorative != null && typeof block.decorative !== 'boolean') errors.push(`Image decorative status in lesson ${i + 1} is invalid.`);
        if (block.decorativeReason != null && (typeof block.decorativeReason !== 'string' || block.decorativeReason.length > 500)) errors.push(`Image decorative rationale in lesson ${i + 1} is invalid or too long.`);
        if (block.attribution != null && (typeof block.attribution !== 'string' || block.attribution.length > 2000)) errors.push(`Image attribution in lesson ${i + 1} is invalid.`);
        if(block.source!=null&&(!['image','audio','video'].includes(block.type)||typeof block.source!=='string'||block.source.length>2000))errors.push(`Media source in lesson ${i+1} is invalid.`);
        if(block.license!=null&&(!['image','audio','video'].includes(block.type)||typeof block.license!=='string'||block.license.length>1000))errors.push(`Media license in lesson ${i+1} is invalid.`);
        if(block.type==='embed'&&(block.embedUrl!=null&&(typeof block.embedUrl!=='string'||block.embedUrl.length>2000)||block.externalEmbedEnabled!=null&&typeof block.externalEmbedEnabled!=='boolean'||block.externalEmbedEnabled===true&&!externalEmbedSource(block.embedUrl)))errors.push(`An enabled external embed in lesson ${i+1} must use a supported HTTPS YouTube or Vimeo URL.`);
        if(block.type==='embed'&&block.transcript!=null&&(typeof block.transcript!=='string'||block.transcript.length>100000))errors.push(`External video transcript in lesson ${i+1} is invalid or too long.`);
        blockIds.add(block.id);
        if (block.title?.length > 10000 || block.content?.length > 100000) errors.push(`A block in lesson ${i + 1} exceeds the text limit.`);
        if (block.type === 'quiz') {
          const questionType=block.questionType||'single';
          if(!['single','multiple','trueFalse','textEntry'].includes(questionType))errors.push(`A question in lesson ${i+1} has an unsupported response type.`);
          if (!Number.isInteger(block.points) || block.points < 0 || block.points > 1000) errors.push(`A question in lesson ${i + 1} needs a point value from 0 to 1,000.`);
          if (!Number.isInteger(block.maxAttempts) || block.maxAttempts < 1 || block.maxAttempts > 20) errors.push(`A question in lesson ${i + 1} needs 1 to 20 attempts.`);
          for (const field of ['correctFeedback', 'incorrectFeedback']) if (block[field] != null && (typeof block[field] !== 'string' || block[field].length > 10000)) errors.push(`A question in lesson ${i + 1} has invalid feedback text.`);
          if(questionType==='textEntry'){if(!Array.isArray(block.acceptedAnswers)||block.acceptedAnswers.length<1||block.acceptedAnswers.length>50||block.acceptedAnswers.some(value=>typeof value!=='string'||!value.trim()||value.length>1000))errors.push(`A text-entry question in lesson ${i+1} needs 1 to 50 valid accepted answers.`)}
          else if (!Array.isArray(block.answers) || block.answers.length < 2 || block.answers.length > 100) errors.push(`A question in lesson ${i + 1} needs 2 to 100 valid answer choices with unique IDs.`);
          else { const questionAnswerIds = new Set(); let invalidAnswer = false; for (const answer of block.answers) { if (!answer || typeof answer.id !== 'string' || !answer.id || answerIds.has(answer.id) || questionAnswerIds.has(answer.id) || typeof answer.text !== 'string') invalidAnswer = true; if (answer?.id) { answerIds.add(answer.id); questionAnswerIds.add(answer.id); } } if (invalidAnswer) errors.push(`A question in lesson ${i + 1} needs valid answer choices with unique IDs.`); const correctCount=block.answers.filter(answer=>answer?.correct===true).length;if(questionType==='multiple'?correctCount<1:correctCount!==1)errors.push(questionType==='multiple'?`A multiple-response question in lesson ${i+1} needs at least one correct answer.`:`A question in lesson ${i+1} must have exactly one correct answer.`);if(questionType==='trueFalse'&&(block.answers.length!==2||block.answers[0].text!=='True'||block.answers[1].text!=='False'))errors.push(`A true/false question in lesson ${i+1} needs True and False choices.`); }
        }
        if(block.type==='matching'){
          if(!Array.isArray(block.pairs)||block.pairs.length<2||block.pairs.length>50)errors.push(`A matching activity in lesson ${i+1} needs 2 to 50 pairs.`);
          else{const pairIds=new Set(),rightValues=new Set();for(const pair of block.pairs){const right=String(pair?.right||'').trim().toLowerCase();if(!pair||typeof pair.id!=='string'||!pair.id||pairIds.has(pair.id)||typeof pair.left!=='string'||!pair.left.trim()||pair.left.length>1000||typeof pair.right!=='string'||!pair.right.trim()||pair.right.length>1000||rightValues.has(right))errors.push(`A matching pair in lesson ${i+1} is invalid or has a duplicate match.`);if(pair?.id)pairIds.add(pair.id);if(right)rightValues.add(right)}}
          if(!Number.isInteger(block.points)||block.points<0||block.points>1000)errors.push(`A matching activity in lesson ${i+1} needs a point value from 0 to 1,000.`);
          if(!Number.isInteger(block.maxAttempts)||block.maxAttempts<1||block.maxAttempts>20)errors.push(`A matching activity in lesson ${i+1} needs 1 to 20 attempts.`);
          for(const field of ['correctFeedback','incorrectFeedback'])if(block[field]!=null&&(typeof block[field]!=='string'||block[field].length>10000))errors.push(`A matching activity in lesson ${i+1} has invalid feedback text.`);
        }
        if(block.type==='sort'){
          if(!Array.isArray(block.items)||block.items.length<2||block.items.length>50)errors.push(`A sorting activity in lesson ${i+1} needs 2 to 50 items.`);
          else{const itemIds=new Set();for(const item of block.items){if(!item||typeof item.id!=='string'||!item.id||itemIds.has(item.id)||typeof item.text!=='string'||!item.text.trim()||item.text.length>1000)errors.push(`A sorting item in lesson ${i+1} is invalid.`);if(item?.id)itemIds.add(item.id)}}
          if(!Number.isInteger(block.points)||block.points<0||block.points>1000)errors.push(`A sorting activity in lesson ${i+1} needs a point value from 0 to 1,000.`);
          if(!Number.isInteger(block.maxAttempts)||block.maxAttempts<1||block.maxAttempts>20)errors.push(`A sorting activity in lesson ${i+1} needs 1 to 20 attempts.`);
          for(const field of ['correctFeedback','incorrectFeedback'])if(block[field]!=null&&(typeof block[field]!=='string'||block[field].length>10000))errors.push(`A sorting activity in lesson ${i+1} has invalid feedback text.`);
        }
        if(block.type==='hotspot'){
          if(!Array.isArray(block.hotspots)||block.hotspots.length>100)errors.push(`A hotspot activity in lesson ${i+1} has an invalid marker list.`);
          else{const hotspotIds=new Set();for(const hotspot of block.hotspots){if(!hotspot||typeof hotspot.id!=='string'||!hotspot.id||hotspotIds.has(hotspot.id)||!Number.isFinite(hotspot.x)||hotspot.x<0||hotspot.x>100||!Number.isFinite(hotspot.y)||hotspot.y<0||hotspot.y>100||typeof hotspot.label!=='string'||!hotspot.label.trim()||hotspot.label.length>500||typeof hotspot.description!=='string'||!hotspot.description.trim()||hotspot.description.length>10000)errors.push(`A hotspot marker in lesson ${i+1} is invalid.`);if(hotspot?.id)hotspotIds.add(hotspot.id)}}
        }
        if(['accordion','tabs','flashcards','timeline','cards'].includes(block.type)){
          const items=block.items,min=block.type==='tabs'?2:1;
          if(!Array.isArray(items)||items.length<min||items.length>50)errors.push(`A ${block.type} block in lesson ${i+1} needs ${min} to 50 items.`);
          else{const itemIds=new Set();for(const item of items){const textFields=block.type==='flashcards'?['front','back']:block.type==='timeline'?['title','content','date']:['title','content'];if(!item||typeof item.id!=='string'||!item.id||itemIds.has(item.id)||textFields.some(field=>typeof item[field]!=='string'||(!['date','content'].includes(field)&&!item[field].trim())||item[field].length>10000))errors.push(`An item in the ${block.type} block in lesson ${i+1} is invalid.`);if(item?.id)itemIds.add(item.id)}}
        }
        if(block.type==='video'){
          if(block.language!=null&&block.language!==''&&(typeof block.language!=='string'||!validLanguageTag(block.language)))errors.push(`A video in lesson ${i+1} has an invalid language tag.`);
          if(block.transcript!=null&&(typeof block.transcript!=='string'||block.transcript.length>100000))errors.push(`A video transcript in lesson ${i+1} is invalid or too long.`);if(block.visualDescription!=null&&(typeof block.visualDescription!=='string'||block.visualDescription.length>100000))errors.push(`A video audio description in lesson ${i+1} is invalid or too long.`);
          if(block.captionsVtt!=null&&(typeof block.captionsVtt!=='string'||block.captionsVtt.length>1000000))errors.push(`A video caption file in lesson ${i+1} is invalid or too large.`);
          if(block.attribution!=null&&(typeof block.attribution!=='string'||block.attribution.length>2000))errors.push(`A video attribution in lesson ${i+1} is invalid or too long.`);
          if(block.chapters!=null){if(!Array.isArray(block.chapters)||block.chapters.length>100)errors.push(`Video chapters in lesson ${i+1} are invalid or exceed the 100 chapter limit.`);else{const chapterIds=new Set();for(const chapter of block.chapters){if(!chapter||typeof chapter.id!=='string'||!chapter.id||chapterIds.has(chapter.id)||typeof chapter.title!=='string'||chapter.title.length>120||!Number.isFinite(chapter.at)||chapter.at<0||chapter.at>360000)errors.push(`A video chapter in lesson ${i+1} is invalid.`);if(chapter?.id)chapterIds.add(chapter.id)}}}
          if(!Array.isArray(block.checkpoints)||block.checkpoints.length>500)errors.push(`A video in lesson ${i+1} has an invalid checkpoint list.`);
          else{const checkpointIds=new Set();for(const checkpoint of block.checkpoints){if(!checkpoint||typeof checkpoint.id!=='string'||!checkpoint.id||checkpointIds.has(checkpoint.id)||!Number.isFinite(checkpoint.at)||checkpoint.at<0||typeof checkpoint.prompt!=='string'||checkpoint.prompt.length>10000||typeof checkpoint.feedback!=='string'||checkpoint.feedback.length>10000||checkpoint.activityType!=null&&!['question','reflection','explanation'].includes(checkpoint.activityType)||checkpoint.pause!=null&&typeof checkpoint.pause!=='boolean'||checkpoint.responseRequired!=null&&typeof checkpoint.responseRequired!=='boolean'||checkpoint.responseRequired===true&&checkpoint.pause===false)errors.push(`A video checkpoint in lesson ${i+1} is invalid.`);if(checkpoint?.id)checkpointIds.add(checkpoint.id)}}
        }
        if(block.type==='audio'){
          if(block.language!=null&&block.language!==''&&(typeof block.language!=='string'||!validLanguageTag(block.language)))errors.push(`An audio block in lesson ${i+1} has an invalid language tag.`);
          if(block.transcript!=null&&(typeof block.transcript!=='string'||block.transcript.length>100000))errors.push(`An audio transcript in lesson ${i+1} is invalid or too long.`);
          if(block.attribution!=null&&(typeof block.attribution!=='string'||block.attribution.length>2000))errors.push(`An audio attribution in lesson ${i+1} is invalid or too long.`);
          if(block.chapters!=null){if(!Array.isArray(block.chapters)||block.chapters.length>100)errors.push(`Audio chapters in lesson ${i+1} are invalid or exceed the 100 chapter limit.`);else{const chapterIds=new Set();for(const chapter of block.chapters){if(!chapter||typeof chapter.id!=='string'||!chapter.id||chapterIds.has(chapter.id)||typeof chapter.title!=='string'||chapter.title.length>120||!Number.isFinite(chapter.at)||chapter.at<0||chapter.at>360000)errors.push(`An audio chapter in lesson ${i+1} is invalid.`);if(chapter?.id)chapterIds.add(chapter.id)}}}
        }
        if(block.type==='scenario'){
          const graph=block.interaction, allowed=new Set(['start','scene','decision','condition','action','feedback','assessment','outcome','end','subflow']);
          if(!graph||typeof graph!=='object'||!Array.isArray(graph.nodes)||graph.nodes.length<2||graph.nodes.length>500||!Array.isArray(graph.edges)||!Array.isArray(graph.variables))errors.push(`A scenario in lesson ${i+1} needs a valid node, edge, and variable list.`);
          else{const nodeIds=new Set(),choiceIds=new Set(),variableIds=new Set(),variableNames=new Set(),layoutCells=new Set();for(const node of graph.nodes){if(!node||typeof node.id!=='string'||!node.id||nodeIds.has(node.id)||!allowed.has(node.type)||typeof node.title!=='string'||typeof node.content!=='string'||!Array.isArray(node.choices)||node.choices.length>100||node.parked!=null&&typeof node.parked!=='boolean'||node.breakpoint!=null&&typeof node.breakpoint!=='boolean')errors.push(`A scenario node in lesson ${i+1} is invalid.`);if(node?.layoutPosition!=null){const position=node.layoutPosition,cell=position&&typeof position==='object'&&!Array.isArray(position)&&Number.isInteger(position.column)&&Number.isInteger(position.row)?`${position.column}:${position.row}`:'';if(!position||typeof position!=='object'||Array.isArray(position)||Object.keys(position).some(key=>!['column','row'].includes(key))||!Number.isInteger(position.column)||position.column<0||position.column>=20||!Number.isInteger(position.row)||position.row<0||position.row>=100||layoutCells.has(cell))errors.push(`A scenario layout position in lesson ${i+1} is invalid.`);else layoutCells.add(cell)}if(node?.screenshotAssetId!=null&&(!assets?.[node.screenshotAssetId]||!IMAGE_MIME.has(assets[node.screenshotAssetId]?.mimeType)))errors.push(`A scenario screenshot in lesson ${i+1} is invalid.`);if(node?.screenshotAlt!=null&&(typeof node.screenshotAlt!=='string'||node.screenshotAlt.length>500))errors.push(`A scenario screenshot description in lesson ${i+1} is invalid.`);if(node?.screenshotName!=null&&(typeof node.screenshotName!=='string'||node.screenshotName.length>255))errors.push(`A scenario screenshot filename in lesson ${i+1} is invalid.`);if(node?.id)nodeIds.add(node.id);for(const choice of node?.choices||[]){if(!choice||typeof choice.id!=='string'||!choice.id||choiceIds.has(choice.id)||typeof choice.text!=='string'||typeof choice.nextNodeId!=='string'||!Number.isFinite(choice.scoreDelta)||typeof choice.feedback!=='string')errors.push(`A scenario choice in lesson ${i+1} is invalid.`);if(choice?.id)choiceIds.add(choice.id)}}if(!nodeIds.has(graph.startNodeId))errors.push(`A scenario in lesson ${i+1} needs a valid start node.`);for(const edge of graph.edges)if(!edge||typeof edge.id!=='string'||!nodeIds.has(edge.from)||!nodeIds.has(edge.to)||typeof edge.label!=='string')errors.push(`A scenario connection in lesson ${i+1} is invalid.`);for(const node of graph.nodes)for(const choice of node.choices||[])if(!nodeIds.has(choice.nextNodeId))errors.push(`A scenario choice in lesson ${i+1} has a missing destination.`);for(const variable of graph.variables){if(!variable||typeof variable.id!=='string'||!variable.id||variableIds.has(variable.id)||typeof variable.name!=='string'||!variable.name.trim()||variableNames.has(variable.name.trim().toLowerCase())||!validScenarioVariable(variable))errors.push(`A scenario variable in lesson ${i+1} is invalid.`);if(variable?.id)variableIds.add(variable.id);if(variable?.name)variableNames.add(variable.name.trim().toLowerCase())}for(const node of graph.nodes)for(const choice of node?.choices||[]){const position=choice?.screenshotPosition;if(position!=null&&(!position||typeof position!=='object'||Array.isArray(position)||Object.keys(position).some(axis=>!['x','y'].includes(axis))||Object.values(position).some(value=>!Number.isInteger(value)||value<0||value>100)))errors.push(`A screenshot action target in lesson ${i+1} must use percentage coordinates from 0 to 100.`);if(choice?.conditionGroup!=null&&(!['all','any'].includes(choice.conditionGroup.type)||!validScenarioConditionExpression(choice.conditionGroup,graph.variables)||choice.condition!=null))errors.push(`A scenario choice expression in lesson ${i+1} is invalid.`);const condition=choice?.condition;if(condition==null)continue;const variable=graph.variables.find(item=>item?.id===condition.variableId),numeric=['equals','notEquals','greaterThan','lessThan'].includes(condition.operator),logical=['equals','notEquals','truthy'].includes(condition.operator),invalid=!condition||typeof condition!=='object'||!variable||Object.keys(condition).some(key=>!['variableId','operator','value'].includes(key))||(variable?.type==='number'&&(!numeric||!Number.isFinite(condition.value)))||(variable&&variable.type==='array'&&(!logical||condition.operator!=='truthy'&&(!Array.isArray(condition.value)||condition.value.length>100||!condition.value.every(item=>typeof item==='string'&&item.length<=10000||typeof item==='boolean'||typeof item==='number'&&Number.isFinite(item)))))||(variable&&variable.type!=='number'&&variable.type!=='array'&&(!logical||condition.operator!=='truthy'&&typeof condition.value!==(variable.type==='boolean'?'boolean':'string')))||(variable&&['enum','selection'].includes(variable.type)&&!variable.options.includes(condition.value));if(invalid)errors.push(`A scenario choice condition in lesson ${i+1} is invalid.`);const action=choice?.action;if(action!=null){const variable=graph.variables.find(item=>item?.id===action.variableId),known=action&&typeof action==='object'&&Object.keys(action).every(key=>['type','variableId','value'].includes(key)),numberValue=typeof action?.value==='number'&&Number.isFinite(action.value),scalar=typeof action?.value==='string'&&action.value.length<=10000||typeof action?.value==='boolean'||numberValue,array=Array.isArray(action?.value)&&action.value.length<=100&&action.value.every(value=>typeof value==='string'&&value.length<=10000||typeof value==='boolean'||typeof value==='number'&&Number.isFinite(value)),setValid=action?.type==='setVariable'&&(variable?.type==='number'?numberValue:variable?.type==='boolean'?typeof action.value==='boolean':variable?.type==='array'?array:typeof action?.value==='string'&&action.value.length<=10000&&( !['enum','selection'].includes(variable?.type)||variable.options.includes(action.value))),incrementValid=action?.type==='incrementVariable'&&variable?.type==='number'&&numberValue;if(!known||!variable||!['setVariable','incrementVariable'].includes(action.type)||!(setValid||incrementValid))errors.push(`A scenario choice action in lesson ${i+1} is invalid.`)}if(choice.actions!=null&&(!Array.isArray(choice.actions)||choice.actions.length>100))errors.push(`A scenario choice in lesson ${i+1} has an invalid action list.`);for(const action of Array.isArray(choice.actions)?choice.actions:[])if(!validScenarioAction(action,graph.variables))errors.push(`A scenario choice action in lesson ${i+1} is invalid.`)}}
        }
      }
    }
    const objectives=project?.objectives;
    if(!Array.isArray(objectives)||objectives.length>1000)errors.push('Learning objectives must be a list of at most 1,000 items.');
    else{const ids=new Set();for(const [index,item] of objectives.entries()){if(!item||typeof item.id!=='string'||!item.id||ids.has(item.id)||typeof item.label!=='string'||!item.label.trim()||item.label.length>500||item.description!=null&&(typeof item.description!=='string'||item.description.length>2000)||!Array.isArray(item.tags)||item.tags.length>100||item.tags.some(tag=>typeof tag!=='string'||!tag.trim()||tag.length>200))errors.push(`Learning objective ${index+1} has an invalid identity, label, or tag list.`);if(item?.id)ids.add(item.id)}}
    const bank=project?.questionBank;
    if(!Array.isArray(bank)||bank.length>5000)errors.push('The question bank must be a list of at most 5,000 questions.');
    else{
      const bankIds=new Set();
      for(const [index,question] of bank.entries()){
        const label=`Bank question ${index+1}`,kind=question?.type;
        if(!question||typeof question!=='object'||!['quiz','matching','sort'].includes(kind)||typeof question.id!=='string'||!question.id||question.bankId!==question.id||bankIds.has(question.id)||!Number.isInteger(question.version)||question.version<1||!['easy','medium','hard'].includes(question.difficulty)||!Array.isArray(question.objectiveTags)||question.objectiveTags.some(tag=>typeof tag!=='string'||!tag.trim()||tag.length>200))errors.push(`${label} has invalid identity, activity type, version, difficulty, or objective tags.`);
        if(question?.id)bankIds.add(question.id);
        if(typeof question?.title!=='string'||!question.title.trim()||question.title.length>10000||typeof question?.content!=='string'||question.content.length>100000)errors.push(`${label} needs a valid prompt and content.`);
        if(!Number.isInteger(question?.points)||question.points<0||question.points>1000||!Number.isInteger(question?.maxAttempts)||question.maxAttempts<1||question.maxAttempts>20)errors.push(`${label} has an invalid point value or attempt limit.`);
        if(typeof question?.category!=='string'||question.category.length>500)errors.push(`${label} has an invalid category.`);
        if(kind==='quiz'){
          if(!['single','multiple','trueFalse','textEntry'].includes(question?.questionType))errors.push(`${label} has an invalid response type.`);
          if(question?.questionType==='textEntry'){if(!Array.isArray(question.acceptedAnswers)||question.acceptedAnswers.length<1||question.acceptedAnswers.length>50||question.acceptedAnswers.some(answer=>typeof answer!=='string'||!answer.trim()||answer.length>1000))errors.push(`${label} needs valid accepted answers.`)}
          else if(!Array.isArray(question.answers)||question.answers.length<2||question.answers.length>100)errors.push(`${label} needs 2 to 100 answer choices.`);
          else{const ids=new Set();for(const answer of question.answers){if(!answer||typeof answer.id!=='string'||!answer.id||ids.has(answer.id)||typeof answer.text!=='string'||answer.text.length>10000)errors.push(`${label} contains an invalid answer choice.`);if(answer?.id)ids.add(answer.id)}const correct=question.answers.filter(answer=>answer?.correct===true).length;if(question.questionType==='multiple'?correct<1:correct!==1)errors.push(`${label} must have valid correct answer(s).`)}
        }else if(kind==='matching'){
          if(!Array.isArray(question.pairs)||question.pairs.length<2||question.pairs.length>50)errors.push(`${label} needs 2 to 50 matching pairs.`);
          else{const ids=new Set(),values=new Set();for(const pair of question.pairs){const right=String(pair?.right||'').trim().toLowerCase();if(!pair||typeof pair.id!=='string'||!pair.id||ids.has(pair.id)||typeof pair.left!=='string'||!pair.left.trim()||typeof pair.right!=='string'||!pair.right.trim()||values.has(right))errors.push(`${label} contains an invalid or duplicate pair.`);if(pair?.id)ids.add(pair.id);if(right)values.add(right)}}
        }else if(kind==='sort'&&(!Array.isArray(question.items)||question.items.length<2||question.items.length>50||question.items.some(item=>!item||typeof item.id!=='string'||!item.id||typeof item.text!=='string'||!item.text.trim())))errors.push(`${label} needs 2 to 50 valid ordered items.`);
      }
    }
    return { valid: errors.length === 0, errors };
  }
  root.LessonGlyphProject = { SCHEMA, createProject, createBlankProject, createScenario, normalize, validate, validLanguageTag, validCourseIdentifier, externalEmbedSource, uid };
})(globalThis);

globalThis.AvelithProject=globalThis.LessonGlyphProject;
