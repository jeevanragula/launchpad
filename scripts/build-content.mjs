import fs from "node:fs";
import path from "node:path";
const root=process.cwd(),base=path.join(root,"content"),out=path.join(root,"public");
const read=p=>JSON.parse(fs.readFileSync(path.join(base,p),"utf8"));
const write=(p,v)=>fs.writeFileSync(path.join(out,p),JSON.stringify(v,null,2)+"\n");
const ix=read("curricula/ncert/index.json");
const grades=ix.grades.map(({grade})=>{const d="curricula/ncert/grade-"+String(grade).padStart(2,"0"),m=read(d+"/manifest.json");return {grade,stage:m.stage,academicYear:m.academicYear,curriculumAuthority:"NCERT / CBSE",status:m.status,subjects:m.subjects.map(s=>{const r=read(d+"/"+s.file);return {id:"g"+grade+"-"+s.id,name:r.subjectName,book:r.textbookTitle,topics:r.topics.map(t=>t.title),topicDetails:r.topics,chapterVideos:r.chapterVideos||[],chapters:r.chapters||[],learningResources:r.learningResources||[],textbookLinks:r.textbookLinks||[],textbookUrl:r.textbookUrl,syllabusUrl:r.syllabusUrl,sourceStatus:r.sourceStatus|| (r.verificationStatus==="verified"?"Verified chapter inventory; check edition on official source.":"Editorial learning outline; verify against current board syllabus."),...(r.chapterTitles?.length?{chapterTitles:r.chapterTitles,chapterInventoryStatus:r.chapterInventoryStatus,verifiedSourceUrl:r.source.url}:{})};})};});
write("grade-curricula.json",{schemaVersion:1,lastReviewed:ix.lastReviewed,academicYear:ix.academicYear,officialResources:ix.officialResources,grades,notes:ix.notes});
fs.rmSync(path.join(out,"grade-curricula-7-12.json"),{force:true});
const em=read("exams/india/grade-07-12/manifest.json"),ex=em.categories.flatMap(c=>read("exams/india/grade-07-12/"+c.file).exams);write("grade-exams-7-12.json",{lastReviewed:ix.lastReviewed,note:em.note,exams:ex,calendarReviewedAt:em.calendarReviewedAt,calendarSources:em.calendarSources||[],calendarEvents:em.calendarEvents||[]});
const tm={};for(const g of grades){if(g.grade===6)continue;const d="mappings/grade-"+String(g.grade).padStart(2,"0"),m=read(d+"/manifest.json");for(const s of m.subjects)Object.assign(tm,read(d+"/"+s.file).topics);}write("topic-exam-map-7-12.json",{schemaVersion:1,lastReviewed:ix.lastReviewed,note:"Broad theme connections only; verify exact coverage against current official exam syllabi.",topics:tm});
const g6="curricula/ncert/grade-06/";
const ex6=read(g6+"exams/manifest.json"), ex6all=ex6.categories.flatMap(c=>read(g6+"exams/"+c.file).exams);write("exams.json",{schemaVersion:1,lastReviewed:ex6.lastReviewed,reviewPolicy:ex6.reviewPolicy,exams:ex6all});
const mp6=read(g6+"mappings/manifest.json"), mp6all={};for(const g of mp6.groups)Object.assign(mp6all,read(g6+"mappings/"+g.file).topics);write("topic-exam-map.json",{schemaVersion:1,curriculum:mp6.curriculum,mappingPolicy:mp6.mappingPolicy,topics:mp6all});
const rs6=read(g6+"resources/manifest.json"), rs6all={};for(const c of rs6.chapters)Object.assign(rs6all,read(g6+"resources/"+c.file).topics);write("resources.json",{schemaVersion:1,curriculum:rs6.curriculum,coverage:rs6.coverage,editorialNote:rs6.editorialNote,topics:rs6all});
const en6=read(g6+"enrichment/manifest.json"), en6all=en6.modules.map(m=>read(g6+"enrichment/"+m.file).module);write("enrichment-practice.json",{schemaVersion:1,createdAt:en6.createdAt,editorialNote:en6.editorialNote,modules:en6all});
const ga6=read(g6+"curriculum-gaps/manifest.json"), ga6all=ga6.groups.flatMap(g=>Object.values(read(g6+"curriculum-gaps/"+g.file).topics));write("curriculum-gaps.json",{schemaVersion:1,generatedFrom:ga6.generatedFrom,gaps:ga6all});
write("textbooks.json",read(g6+"textbooks.json"));
const po6=read(g6+"popular-topics/manifest.json");write("popular-exam-topics.json",{schemaVersion:1,grade:po6.grade,lastReviewed:po6.lastReviewed,note:po6.note,categories:po6.categories.map(c=>read(g6+"popular-topics/"+c.file).category)});
const g6manifest=read(g6+"manifest.json");
const g6subjects=g6manifest.subjects.map(entry=>read(g6+entry.file));
const g6chapters=g6subjects.flatMap(subject=>subject.chapters.map(chapter=>({
  id:chapter.id,subject:subject.subjectName,number:chapter.number,title:chapter.title,
  book:subject.textbookUrl,course:subject.subjectId==="mathematics"?"https://www.khanacademy.org/math/class-6-ncf":null,
  summary:chapter.summary,
  topics:subject.topics.filter(topic=>topic.chapterId===chapter.id).map(topic=>[topic.title,topic.learningObjectives||[],topic.activityUrl||null])
})));
const g6subjectIndex=g6subjects.map(subject=>({
  name:subject.subjectName,book:subject.textbookTitle,chapters:subject.chapters.length,
  course:subject.subjectId==="mathematics"?"https://www.khanacademy.org/math/class-6-ncf":null
}));
const g6runtime={subjects:g6subjectIndex,chapters:g6chapters,resources:{
  mathCourse:"https://www.khanacademy.org/math/class-6-ncf",
  ciet:"https://ciet.ncert.gov.in/activity/grade6"
},curriculumVersion:"NCERT Grade 6 · 2026–27"};
fs.writeFileSync(path.join(out,"data.js"),`(function(){\nwindow.LAUNCHPAD_DATA=${JSON.stringify(g6runtime)};\n})();\n`);

// Publish authored reasoning banks as static data. Content stays canonical under content/.
const reasoningRoot=path.join(base,"reasoning");
const reasoningOut=path.join(out,"reasoning");
fs.rmSync(reasoningOut,{recursive:true,force:true});
const reasoningBanks=[];
if(fs.existsSync(reasoningRoot)){
  const copyReasoning=(directory)=>{
    for(const entry of fs.readdirSync(directory,{withFileTypes:true})){
      const source=path.join(directory,entry.name);
      const relative=path.relative(reasoningRoot,source).split(path.sep).join("/");
      const target=path.join(reasoningOut,relative);
      if(entry.isDirectory()) copyReasoning(source);
      else if(entry.isFile() && entry.name.endsWith(".json")){
        const bank=JSON.parse(fs.readFileSync(source,"utf8"));
        fs.mkdirSync(path.dirname(target),{recursive:true});
        fs.copyFileSync(source,target);
        if(bank.status==="published") reasoningBanks.push({
          id:bank.id,title:bank.title,boardId:bank.boardId||"ncert",grade:bank.grade,
          ageRange:bank.ageRange,path:"/reasoning/"+relative
        });
      }
    }
  };
  copyReasoning(reasoningRoot);
}
fs.mkdirSync(reasoningOut,{recursive:true});
fs.writeFileSync(path.join(reasoningOut,"index.json"),JSON.stringify({
  schemaVersion:1,generatedAt:new Date().toISOString(),
  banks:reasoningBanks.sort((a,b)=>a.grade-b.grade||a.title.localeCompare(b.title))
},null,2)+"\n");
// Publish structured lessons from canonical content. The app consumes only generated output.
const lessonsSource=path.join(base,"lessons");
const lessonsOutput=path.join(out,"lessons");
fs.rmSync(lessonsOutput,{recursive:true,force:true});
if(fs.existsSync(lessonsSource)) fs.cpSync(lessonsSource,lessonsOutput,{recursive:true});
console.log("Generated runtime catalogues, including "+reasoningBanks.length+" published reasoning bank(s) and structured lessons.");
