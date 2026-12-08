import fs from "node:fs";
import path from "node:path";
const root=process.cwd(),base=path.join(root,"content"),out=path.join(root,"public");
const read=p=>JSON.parse(fs.readFileSync(path.join(base,p),"utf8"));
const write=(p,v)=>fs.writeFileSync(path.join(out,p),JSON.stringify(v,null,2)+"\n");
const ix=read("curricula/ncert/index.json");
const grades=ix.grades.map(({grade})=>{const d="curricula/ncert/grade-"+String(grade).padStart(2,"0"),m=read(d+"/manifest.json");return {grade,stage:m.stage,academicYear:m.academicYear,curriculumAuthority:"NCERT / CBSE",status:m.status,subjects:m.subjects.map(s=>{const r=read(d+"/"+s.file);return {id:"g"+grade+"-"+s.id,name:r.subjectName,book:r.textbookTitle,topics:r.topics.map(t=>t.title),textbookUrl:r.textbookUrl,syllabusUrl:r.syllabusUrl,sourceStatus:r.verificationStatus==="verified"?"Verified chapter inventory; check edition on official source.":"Editorial learning outline; verify against current board syllabus.",...(r.chapterTitles.length?{chapterTitles:r.chapterTitles,chapterInventoryStatus:r.chapterInventoryStatus,verifiedSourceUrl:r.source.url}:{})};})};});
write("grade-curricula-7-12.json",{schemaVersion:1,lastReviewed:ix.lastReviewed,academicYear:ix.academicYear,officialResources:ix.officialResources,grades,notes:ix.notes});
const em=read("exams/india/grade-07-12/manifest.json"),ex=em.categories.flatMap(c=>read("exams/india/grade-07-12/"+c.file).exams);write("grade-exams-7-12.json",{lastReviewed:ix.lastReviewed,note:em.note,exams:ex});
const tm={};for(const g of grades){const d="mappings/grade-"+String(g.grade).padStart(2,"0"),m=read(d+"/manifest.json");for(const s of m.subjects)Object.assign(tm,read(d+"/"+s.file).topics);}write("topic-exam-map-7-12.json",{schemaVersion:1,lastReviewed:ix.lastReviewed,note:"Broad theme connections only; verify exact coverage against current official exam syllabi.",topics:tm});
const g6="curricula/ncert/grade-06/";
const ex6=read(g6+"exams/manifest.json"), ex6all=ex6.categories.flatMap(c=>read(g6+"exams/"+c.file).exams);write("exams.json",{schemaVersion:1,lastReviewed:ex6.lastReviewed,reviewPolicy:ex6.reviewPolicy,exams:ex6all});
const mp6=read(g6+"mappings/manifest.json"), mp6all={};for(const g of mp6.groups)Object.assign(mp6all,read(g6+"mappings/"+g.file).topics);write("topic-exam-map.json",{schemaVersion:1,curriculum:mp6.curriculum,mappingPolicy:mp6.mappingPolicy,topics:mp6all});
const rs6=read(g6+"resources/manifest.json"), rs6all={};for(const c of rs6.chapters)Object.assign(rs6all,read(g6+"resources/"+c.file).topics);write("resources.json",{schemaVersion:1,curriculum:rs6.curriculum,coverage:rs6.coverage,editorialNote:rs6.editorialNote,topics:rs6all});
const en6=read(g6+"enrichment/manifest.json"), en6all=en6.modules.map(m=>read(g6+"enrichment/"+m.file).module);write("enrichment-practice.json",{schemaVersion:1,createdAt:en6.createdAt,editorialNote:en6.editorialNote,modules:en6all});
const ga6=read(g6+"curriculum-gaps/manifest.json"), ga6all=ga6.groups.flatMap(g=>Object.values(read(g6+"curriculum-gaps/"+g.file).topics));write("curriculum-gaps.json",{schemaVersion:1,generatedFrom:ga6.generatedFrom,gaps:ga6all});
write("textbooks.json",read(g6+"textbooks.json"));
const po6=read(g6+"popular-topics/manifest.json");write("popular-exam-topics.json",{schemaVersion:1,grade:po6.grade,lastReviewed:po6.lastReviewed,note:po6.note,categories:po6.categories.map(c=>read(g6+"popular-topics/"+c.file).category)});
const runtimePath=path.join(base,g6+"runtime.js");
const additionsPath=path.join(base,g6+"additions.json");
const additions=fs.existsSync(additionsPath)?JSON.parse(fs.readFileSync(additionsPath,"utf8")):{chapters:[],topics:[]};
const additionsCode=`chapters.push(...${JSON.stringify(additions.chapters||[])});\nfor(const item of ${JSON.stringify(additions.topics||[])}){const chapter=chapters.find(entry=>entry.id===item.chapterId);if(!chapter)throw new Error("Unknown curriculum extension chapter: "+item.chapterId);chapter.topics.push(item.topic);}\nfor(const chapter of chapters){if(!subjects.some(subject=>subject.name===chapter.subject))subjects.push({name:chapter.subject,book:chapter.book,chapters:0,course:null});}\nfor(const subject of subjects)subject.chapters=chapters.filter(chapter=>chapter.subject===subject.name).length;`;
const runtimeSource=fs.readFileSync(runtimePath,"utf8");
const marker="window.LAUNCHPAD_DATA={subjects,chapters,resources:";
if(!runtimeSource.includes(marker)) throw new Error("Could not locate Grade 6 curriculum injection point.");
fs.writeFileSync(path.join(out,"data.js"),runtimeSource.replace(marker,additionsCode+"\n"+marker));

// Lessons are authored independently of UI components. Only reviewed/published lessons
// are copied to the public runtime catalogue; drafts remain private in the source tree.
const lessonsRoot=path.join(base,"lessons");
const lessonsOut=path.join(out,"lessons");
fs.rmSync(lessonsOut,{recursive:true,force:true});
fs.mkdirSync(lessonsOut,{recursive:true});
const lessonFiles=[];
const walkLessons=(directory)=>{
  if(!fs.existsSync(directory)) return;
  for(const entry of fs.readdirSync(directory,{withFileTypes:true})){
    const full=path.join(directory,entry.name);
    if(entry.isDirectory()) walkLessons(full);
    else if(entry.isFile() && entry.name.endsWith(".json")) lessonFiles.push(full);
  }
};
walkLessons(lessonsRoot);
const publishedLessons=[];
for(const file of lessonFiles){
  const lesson=JSON.parse(fs.readFileSync(file,"utf8"));
  if(lesson.status!=="published") continue;
  const relative=path.relative(lessonsRoot,file).split(path.sep).join("/");
  const target=path.join(lessonsOut,relative);
  fs.mkdirSync(path.dirname(target),{recursive:true});
  fs.copyFileSync(file,target);
  publishedLessons.push({
    id:lesson.id,title:lesson.title,boardId:lesson.boardId,grade:lesson.grade,
    subjectId:lesson.subjectId,chapterId:lesson.chapterId,topicId:lesson.topicId,
    language:lesson.language,estimatedMinutes:lesson.estimatedMinutes,
    path:"/lessons/"+relative
  });
}
write("lessons/index.json",{schemaVersion:1,generatedAt:new Date().toISOString(),lessons:publishedLessons});
console.log("Generated runtime catalogues and "+publishedLessons.length+" published lesson(s) from canonical content.");
