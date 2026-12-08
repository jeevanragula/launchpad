(() => {
'use strict';
const D = window.LAUNCHPAD_DATA;
const KEY = 'launchpad-learning-v2';
let store = readStore();
let page = 'curriculum';
let subject = 'Mathematics';
let chapterId = 'm1';
let expandedTopic = null;
let searchTerm = '';
let mobileOpen = false;
let authUser = null;
let cloudState = 'local';
let cloudMessage = 'Progress saved on this device';
const $ = (s,root=document) => root.querySelector(s);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function readStore(){ try{return JSON.parse(localStorage.getItem(KEY)) || {topics:{}}}catch{return {topics:{}}} }
function save(){ localStorage.setItem(KEY,JSON.stringify(store)); if(window.LaunchpadFirebase) window.LaunchpadFirebase.sync(store); }
function topicState(id){ return store.topics[id] || {status:'Not started',steps:[false,false,false,false],notes:''}; }
function updateTopic(id,patch){ store.topics[id]={...topicState(id),...patch,_updatedAt:Date.now()};save();render(); }
function allTopics(){ return D.chapters.flatMap(ch=>ch.topics.map((t,i)=>({id:ch.id+'-'+i,chapter:ch,...{title:t[0],subtopics:t[1],diksha:t[2]}}))); }
function counts(ch){ const rows=ch.topics.map((t,i)=>topicState(ch.id+'-'+i));return {total:rows.length,done:rows.filter(x=>x.status==='Mastered').length,started:rows.filter(x=>x.status!=='Not started').length}; }
function subjectCounts(name){ const rows=D.chapters.filter(c=>c.subject===name);const total=rows.reduce((n,c)=>n+c.topics.length,0);const done=rows.reduce((n,c)=>n+counts(c).done,0);return {chapters:rows.length,total,done,percent:total?Math.round(done/total*100):0}; }
function statusClass(s){return s==='Mastered'?'mastered':s==='Practising'?'practising':s==='Learning'?'learning':'not-started';}
function resourceLinks(ch,topic,index){
 const q=encodeURIComponent(topic+' Class 6 NCERT');
 const bookName=D.subjects.find(s=>s.name===ch.subject)?.book || 'NCERT textbook';
 const links=[
  {type:'Textbook',label:'NCERT · '+bookName,detail:'Official textbook and chapter PDFs',url:ch.book,official:true},
 ];
 if(ch.subject==='Mathematics') links.push({type:'Practice',label:'Khan Academy · Class 6 Maths',detail:'NCERT-aligned course with exercises and mastery checks',url:D.resources.mathCourse,official:true},{type:'Search',label:'Khan Academy · Find this topic',detail:'Search within Khan Academy for this exact concept',url:'https://www.khanacademy.org/search?page_search_query='+q,official:true});
 if(topic && ch.subject==='Science') links.push({type:'Explore',label:'PhET interactive science',detail:'Explore a relevant simulation or experiment',url:'https://phet.colorado.edu/',official:true});
 if(ch.subject==='Social Science'||ch.subject==='English') links.push({type:'NCERT',label:'NCERT CIET · Grade 6 activities',detail:'Official digital activity catalogue for Grade 6',url:D.resources.ciet,official:true});
 links.push({type:'Video',label:'YouTube · Topic lessons',detail:'Search for focused explanations; preview the teacher and lesson before watching',url:'https://www.youtube.com/results?search_query='+encodeURIComponent('NCERT Class 6 '+ch.subject+' '+topic),official:false});
 if(ch.topics[index][2]) links.push({type:'DIKSHA',label:'NCERT / DIKSHA · '+topic,detail:'Mapped learning activity from NCERT CIET Grade 6 resource catalogue',url:ch.topics[index][2],official:true});
 return links;
}
function nav(){
 const items=[['curriculum','Curriculum','▤'],['overview','Overview','⌂'],['resources','Resource shelf','↗'],['progress','Progress & backup','◷']];
 return '<aside class="sidebar '+(mobileOpen?'is-open':'')+'"><div class="brand"><span class="brand-symbol">L</span><span><b>LAUNCHPAD</b><small>LEARNING WORKSPACE</small></span><button class="mobile-x" onclick="LP.mobile(false)">×</button></div><div class="side-label">LEARNING</div>'+items.map(([id,label,ic])=>'<button class="nav-link '+(page===id?'active':'')+'" onclick="LP.page(\''+id+'\')"><span>'+ic+'</span>'+label+'</button>').join('')+'<div class="side-divider"></div><div class="side-label">CURRENT CURRICULUM</div><div class="side-grade"><span class="grade-dot"></span><div><b>Grade 6</b><small>NCERT · 2026–27</small></div><span class="current-tag">ACTIVE</span></div><div class="side-subjects">'+D.subjects.map(s=>'<button onclick="LP.subject(\''+s.name+'\')"><span>'+ (s.name==='Mathematics'?'∑':'⚗')+'</span>'+s.name+'<small>'+subjectCounts(s.name).done+'/'+subjectCounts(s.name).total+'</small></button>').join('')+'</div><div class="side-footer"><span class="avatar">S</span><div><b>Student workspace</b><small>Progress saved on this device</small></div></div></aside>'+(mobileOpen?'<button class="mobile-scrim" onclick="LP.mobile(false)"></button>':'');
}
function accountBar(){
 if(authUser) return '<div class="account-bar"><span class="account-name">'+esc(authUser.displayName||authUser.email||'Google account')+'</span><button class="account-button" onclick="LP.signOut()">Sign out</button></div>';
 return '<button class="google-button" onclick="LP.signIn()"><span class="google-g">G</span> Sign in with Google</button>';
}
function shell(body){
 return nav()+'<main class="main"><header class="topbar"><button class="mobile-menu" onclick="LP.mobile(true)">☰</button><div class="crumb">GRADE 6 <span>/</span> '+(page==='curriculum'?subject.toUpperCase():page.toUpperCase())+'</div><div class="topbar-right"><span class="save-indicator '+(cloudState==='cloud'?'cloud-saved':'')+'"><i></i> '+esc(cloudMessage)+'</span>'+accountBar()+'</div></header><div class="page-wrap">'+body+'</div></main>';
}
function chapterButton(ch){
 const c=counts(ch),selected=chapterId===ch.id;
 return '<button class="chapter-nav '+(selected?'selected':'')+'" onclick="LP.chapter(\''+ch.id+'\')"><span class="chapter-no">'+String(ch.number).padStart(2,'0')+'</span><span class="chapter-title">'+esc(ch.title)+'<small>'+c.done+'/'+c.total+' mastered</small><span class="mini-track"><i style="width:'+(c.done/c.total*100)+'%"></i></span></span><span class="chapter-arrow">›</span></button>';
}
function chapterView(){
 const ch=D.chapters.find(x=>x.id===chapterId)||D.chapters.find(x=>x.subject===subject);
 if(!ch)return '<p>No chapters available.</p>';
 const c=counts(ch), chapters=D.chapters.filter(x=>x.subject===subject);
 const visible=ch.topics.map((t,i)=>({id:ch.id+'-'+i,title:t[0],subtopics:t[1],index:i,state:topicState(ch.id+'-'+i)})).filter(t=>!searchTerm||t.title.toLowerCase().includes(searchTerm.toLowerCase())||t.subtopics.join(' ').toLowerCase().includes(searchTerm.toLowerCase()));
 return '<section class="curriculum-heading"><div class="eyebrow">NCERT / CBSE · GRADE 6</div><div class="heading-row"><div><h1>Curriculum</h1><p>A chapter-by-chapter learning plan. Open any topic to study, practise and track mastery.</p></div><div class="grade-pill">2026–27 <span>▾</span></div></div><div class="subject-tabs">'+D.subjects.map(s=>'<button class="'+(subject===s.name?'active':'')+'" onclick="LP.subject(\''+s.name+'\')">'+(s.name==='Mathematics'?'∑':'⚗')+' '+s.name+'<small>'+subjectCounts(s.name).total+' topics</small></button>').join('')+'</div></section><div class="curriculum-layout"><aside class="chapter-list"><div class="list-heading"><b>CHAPTERS</b><span>'+chapters.length+' units</span></div>'+chapters.map(chapterButton).join('')+'<div class="chapter-source">Textbook: '+esc(D.subjects.find(s=>s.name===ch.subject)?.book||'NCERT')+'<a href="'+ch.book+'" target="_blank" rel="noopener">Open NCERT book ↗</a></div></aside><section class="chapter-main"><div class="chapter-kicker">CHAPTER '+String(ch.number).padStart(2,'0')+' <span>·</span> '+esc(ch.subject.toUpperCase())+'</div><div class="chapter-title-row"><div><h2>'+esc(ch.title)+'</h2><p>'+esc(ch.summary)+'</p></div><div class="chapter-progress"><strong>'+c.done+'/'+c.total+'</strong><small>mastered</small></div></div><div class="chapter-track"><i style="width:'+(c.done/c.total*100)+'%"></i></div><div class="topic-toolbar"><div><b>Topics in this chapter</b><small>'+visible.length+' topics · '+c.started+' started</small></div><input class="topic-search" placeholder="Find a topic…" value="'+esc(searchTerm)+'" oninput="LP.search(this.value)"></div><div class="topic-list">'+(visible.length?visible.map(t=>topicRow(ch,t)).join(''):'<div class="empty-state">No topics match your search.</div>')+'</div><div class="chapter-foot"><a href="'+ch.book+'" target="_blank" rel="noopener">Open full NCERT textbook ↗</a><a href="'+D.resources.ciet+'" target="_blank" rel="noopener">NCERT CIET digital activities ↗</a></div></section></div>';
}
function topicRow(ch,t){
 const open=expandedTopic===t.id,percent=t.state.steps.filter(Boolean).length*25;
 return '<article class="topic-item '+(open?'expanded':'')+'"><button class="topic-row" onclick="LP.expand(\''+t.id+'\')"><span class="topic-index">'+String(t.index+1).padStart(2,'0')+'</span><span class="topic-name"><b>'+esc(t.title)+'</b><small>'+t.subtopics.length+' learning points · '+resourceLinks(ch,t.title,t.index).length+' resources</small></span><span class="status '+statusClass(t.state.status)+'">'+esc(t.state.status)+'</span><span class="topic-chevron">'+(open?'−':'+')+'</span></button>'+(open?topicDetail(ch,t):'')+'</article>';
}
function topicDetail(ch,t){
 const links=resourceLinks(ch,t.title,t.index),s=t.state;
 return '<div class="topic-detail"><div class="detail-columns"><div><div class="detail-label">WHAT YOU WILL LEARN</div><ul class="learning-points">'+t.subtopics.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><div class="detail-label">LEARNING CHECKLIST</div><div class="learning-checks">'+['Understand the idea and explain it in your own words','Work through the NCERT examples and exercises','Solve additional practice questions','Review mistakes and teach the concept back'].map((x,i)=>'<label><input type="checkbox" '+(s.steps[i]?'checked':'')+' onchange="LP.step(\''+t.id+'\','+i+',this.checked)"><span>'+x+'</span></label>').join('')+'</div></div><div><div class="detail-label">LEARNING RESOURCES</div><div class="resource-links">'+links.map(l=>'<a class="resource-link" href="'+l.url+'" target="_blank" rel="noopener noreferrer"><span class="resource-type">'+esc(l.type)+'</span><span class="resource-link-text"><b>'+esc(l.label)+'</b><small>'+esc(l.detail)+'</small></span><span class="external">↗</span></a>').join('')+'</div></div></div><div class="topic-bottom"><label class="status-select">Progress <select onchange="LP.status(\''+t.id+'\',this.value)">'+['Not started','Learning','Practising','Mastered'].map(x=>'<option '+(s.status===x?'selected':'')+'>'+x+'</option>').join('')+'</select></label><label class="notes-label">Study notes<textarea placeholder="Write a question, key idea or mistake to revisit…" onblur="LP.notes(\''+t.id+'\',this.value)">'+esc(s.notes)+'</textarea></label></div></div>';
}
function curriculumPage(){return chapterView();}
function overviewPage(){
 const total=D.chapters.reduce((n,ch)=>n+ch.topics.length,0);
 const done=allTopics().filter(t=>topicState(t.id).status==='Mastered').length;
 const started=allTopics().filter(t=>topicState(t.id).status!=='Not started').length;
 const percent=Math.round(done/total*100);
 const recent=allTopics().filter(t=>topicState(t.id).status!=='Not started').slice(0,5);
 return '<section class="overview-head"><div><div class="eyebrow">YOUR LEARNING SPACE</div><h1>Good learning starts with a clear next step.</h1><p>NCERT Grade 6 · Mathematics, Science, Social Science and English · 2026–27</p></div><button class="primary-button" onclick="LP.page(\'curriculum\')">Open curriculum <span>→</span></button></section><section class="overview-metrics"><article><small>TOPICS MASTERED</small><strong>'+done+' <em>/ '+total+'</em></strong><div class="track"><i style="width:'+percent+'%"></i></div><span>'+percent+'% of the mapped curriculum</span></article><article><small>TOPICS STARTED</small><strong>'+started+' <em>/ '+total+'</em></strong><span>Across all four Grade 6 subjects</span></article><article><small>CHAPTERS & UNITS</small><strong>'+D.chapters.length+'</strong><span>Across Mathematics, Science, Social Science and English</span></article></section><section class="overview-grid"><div class="panel"><div class="panel-title"><div><small>CONTINUE LEARNING</small><h2>Pick up where you left off</h2></div><a href="#" onclick="LP.page(\'curriculum\');return false">View all →</a></div>'+(recent.length?recent.map(t=>'<button class="continue-row" onclick="LP.openTopic(\''+t.chapter.id+'\',\''+t.id+'\')"><span class="continue-subject">'+(t.chapter.subject==='Mathematics'?'∑':t.chapter.subject==='Science'?'⚗':t.chapter.subject==='English'?'A':'⌖')+'</span><span><b>'+esc(t.title)+'</b><small>'+esc(t.chapter.title)+' · '+esc(t.chapter.subject)+'</small></span><span class="status '+statusClass(topicState(t.id).status)+'">'+esc(topicState(t.id).status)+'</span></button>').join(''):'<div class="empty-state">Your learning history will appear here after you open a topic.</div>')+'</div><div class="panel"><div class="panel-title"><div><small>CURRICULUM MAP</small><h2>Grade 6 subjects</h2></div></div>'+D.subjects.map(x=>{const c=subjectCounts(x.name);return '<button class="subject-summary" onclick="LP.subject(\''+x.name+'\');LP.page(\'curriculum\')"><span class="subject-icon">'+(x.name==='Mathematics'?'∑':x.name==='Science'?'⚗':x.name==='English'?'A':'⌖')+'</span><span><b>'+x.name+'</b><small>'+c.chapters+' chapters · '+c.total+' topics</small><span class="track"><i style="width:'+c.percent+'%"></i></span></span><strong>'+c.percent+'%</strong></button>'}).join('')+'</div></section><section class="future-strip"><div><small>COMING NEXT</small><b>Grades 7–12</b><p>The curriculum structure is ready to extend. Grade 6 content is being built first.</p></div><span>07 → 12</span></section>';
}
function resourcesPage(){
 const items=[
 ['NCERT Textbooks','Official textbooks for Classes I–XII','https://ncert.nic.in/textbook.php','Official'],
 ['Ganita Prakash','Grade 6 Mathematics textbook','https://ncert.nic.in/textbook.php?gegp1=0-11','NCERT'],
 ['Curiosity','Grade 6 Science textbook','https://ncert.nic.in/textbook.php?fecu1=0-12','NCERT'],
 ['Exploring Society: India and Beyond','Grade 6 Social Science textbook','https://ncert.nic.in/textbook.php?fees1=1-14','NCERT'],
 ['Poorvi','Grade 6 English textbook','https://ncert.nic.in/textbook.php?gepr1=ps-2','NCERT'],
 ['NCERT CIET · Grade 6','Digital activities mapped to Grade 6 chapters','https://ciet.ncert.gov.in/activity/grade6','Official'],
 ['Khan Academy · NCERT Class 6 Maths','111 skills across the 10 new NCERT mathematics units','https://www.khanacademy.org/math/class-6-ncf','Course'],
 ['Khan Academy India','Free India-aligned learning resources for Grades 1–12','https://india.khanacademy.org/','Course'],
 ['DIKSHA','National digital platform for school learning resources','https://diksha.gov.in/','Official'],
 ['PhET Interactive Simulations','Interactive science and mathematics simulations','https://phet.colorado.edu/','Explore'],
 ['GeoGebra','Geometry, constructions and mathematical exploration','https://www.geogebra.org/','Explore'],
 ['Mathigon Polypad','Visual mathematical manipulatives and puzzles','https://mathigon.org/polypad','Explore']
 ];
 return '<section class="resource-page-head"><div class="eyebrow">TRUSTED LEARNING SOURCES</div><h1>Resource shelf</h1><p>Start with the NCERT textbook. Use the companion resources to visualise, practise and explore.</p></section><div class="resource-shelf-grid">'+items.map((x,i)=>'<a class="shelf-card" href="'+x[2]+'" target="_blank" rel="noopener"><div class="shelf-top"><span>'+(i<2?'NCERT':i<4?'KHAN':i===4?'DIKSHA':'INTERACTIVE')+'</span><b>↗</b></div><h3>'+esc(x[0])+'</h3><p>'+esc(x[1])+'</p><small>'+x[3]+'</small></a>').join('')+'</div><p class="source-note">Topic-level links are shown inside each topic. YouTube links open a targeted search, not a hand-picked video; review the result before using it.</p>';
}
function progressPage(){
 const all=allTopics(),done=all.filter(t=>topicState(t.id).status==='Mastered').length,started=all.filter(t=>topicState(t.id).status!=='Not started').length;
 return '<section class="resource-page-head"><div class="eyebrow">LEARNING RECORD</div><h1>Progress & backup</h1><p>Your topic status, checklist and notes are saved locally and sync to Firebase after Google sign-in.</p></section><div class="progress-summary"><article><small>TOPICS STARTED</small><strong>'+started+' / '+all.length+'</strong></article><article><small>MASTERED</small><strong>'+done+'</strong></article><article><small>REMAINING</small><strong>'+(all.length-done)+'</strong></article></div><section class="panel backup-panel"><h2>Keep your learning record safe</h2><p>Export a backup before changing devices or clearing browser data. This version does not sync automatically between devices.</p><div class="backup-actions"><button class="primary-button" onclick="LP.export()">Export progress JSON</button><label class="upload-button">Import backup<input type="file" accept=".json,application/json" onchange="LP.import(event)"></label><button class="text-button danger" onclick="LP.reset()">Reset progress</button></div></section>';
}
function render(){
 const body=page==='curriculum'?curriculumPage():page==='overview'?overviewPage():page==='resources'?resourcesPage():progressPage();
 $('#app').innerHTML=shell(body);
}
function setPage(v){page=v;mobileOpen=false;render();}
function setSubject(v){subject=v;chapterId=D.chapters.find(c=>c.subject===v).id;expandedTopic=null;searchTerm='';page='curriculum';render();}
function setChapter(id){chapterId=id;expandedTopic=null;searchTerm='';render();}
function expand(id){expandedTopic=expandedTopic===id?null:id;render();}
function openTopic(ch,id){chapterId=ch;subject=D.chapters.find(c=>c.id===ch).subject;expandedTopic=id;page='curriculum';render();setTimeout(()=>{const el=$('.topic-item.expanded');if(el)el.scrollIntoView({behavior:'smooth',block:'nearest'});},0);}
function step(id,i,v){const s=topicState(id),steps=s.steps.slice();steps[i]=v;updateTopic(id,{steps});}
function setStatus(id,v){updateTopic(id,{status:v});}
function setNotes(id,v){store.topics[id]={...topicState(id),notes:v,_updatedAt:Date.now()};save();}
function search(v){searchTerm=v;const pos=$('.topic-search')?.selectionStart;render();const el=$('.topic-search');if(el){el.focus();el.setSelectionRange(pos??v.length,pos??v.length);}}
function mobile(v){mobileOpen=v;render();}
function exportData(){const blob=new Blob([JSON.stringify({version:2,exportedAt:new Date().toISOString(),store},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='launchpad-grade6-progress.json';a.click();URL.revokeObjectURL(url);}
function importData(e){const file=e.target.files?.[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{try{const parsed=JSON.parse(reader.result);if(!parsed.store?.topics)throw new Error('Invalid format');store=parsed.store;save();render();alert('Progress imported.');}catch{alert('This does not look like a Launchpad progress backup.');}};reader.readAsText(file);}
function reset(){if(confirm('Reset all Launchpad topic progress and notes on this device?')){store={topics:{}};save();render();}}
window.LP={page:setPage,subject:setSubject,chapter:setChapter,expand,openTopic,step,status:setStatus,notes:setNotes,search,mobile,export:exportData,import:importData,reset,signIn:()=>window.LaunchpadFirebase?.signIn(),signOut:()=>window.LaunchpadFirebase?.signOut()};
window.addEventListener('launchpad-auth',event=>{authUser=event.detail.user||null;cloudState=event.detail.state||'local';cloudMessage=event.detail.message|| (authUser?'Syncing progress…':'Progress saved on this device');render();});
window.addEventListener('launchpad-cloud-merged',event=>{store=event.detail.store||store;localStorage.setItem(KEY,JSON.stringify(store));cloudState='cloud';cloudMessage='Synced to cloud';render();});
render();
})();