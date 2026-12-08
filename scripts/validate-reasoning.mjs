import fs from "node:fs";
import path from "node:path";

const root=path.join(process.cwd(),"content","reasoning");
const errors=[];
const files=[];
const walk=dir=>{
  if(!fs.existsSync(dir)) return;
  for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
    const file=path.join(dir,entry.name);
    if(entry.isDirectory()) walk(file);
    else if(entry.isFile() && entry.name.endsWith(".json")) files.push(file);
  }
};
const fail=(file,message)=>errors.push(path.relative(process.cwd(),file)+": "+message);
walk(root);
for(const file of files){
  let bank;
  try{bank=JSON.parse(fs.readFileSync(file,"utf8"));}
  catch(error){fail(file,"invalid JSON: "+error.message);continue;}
  if(bank.schemaVersion!==1) fail(file,"schemaVersion must be 1.");
  if(!Number.isInteger(bank.grade)||bank.grade<1||bank.grade>12) fail(file,"grade must be an integer from 1 to 12.");
  if(!bank.ageRange||!Number.isInteger(bank.ageRange.min)||!Number.isInteger(bank.ageRange.max)||bank.ageRange.min>bank.ageRange.max) fail(file,"ageRange must have valid min/max integer ages.");
  if(!Array.isArray(bank.skills)||!bank.skills.length) fail(file,"at least one reasoning skill is required.");
  const skills=new Set((bank.skills||[]).map(skill=>skill.id));
  const ids=new Set();
  if(!Array.isArray(bank.questions)||bank.questions.length<10) fail(file,"add at least 10 questions to make a useful practice set.");
  for(const q of bank.questions||[]){
    if(!q.id||ids.has(q.id)) fail(file,"question IDs must be present and unique: "+q.id);
    ids.add(q.id);
    if(!skills.has(q.skill)) fail(file,"question "+q.id+" references unknown skill "+q.skill);
    if(!["foundation","core","challenge"].includes(q.difficulty)) fail(file,"question "+q.id+" has invalid difficulty.");
    if(!q.prompt||!q.answer||!q.explanation||!q.whyPrompt) fail(file,"question "+q.id+" needs prompt, answer, explanation and whyPrompt.");
    if(!Array.isArray(q.options)||q.options.length<2) fail(file,"question "+q.id+" needs at least two options.");
    if(!q.options?.includes(q.answer)) fail(file,"question "+q.id+" answer must match one option exactly.");
    if(new Set(q.options||[]).size!==(q.options||[]).length) fail(file,"question "+q.id+" has duplicate options.");
    if(!Number.isInteger(q.estimatedMinutes)||q.estimatedMinutes<1||q.estimatedMinutes>15) fail(file,"question "+q.id+" needs a 1–15 minute estimate.");
  }
  for(const source of bank.sourceReferences||[]){
    try{const url=new URL(source.url);if(url.protocol!=="https:")fail(file,"source reference must use HTTPS.");}
    catch{fail(file,"invalid source URL: "+source.url);}
  }
}
if(errors.length){console.error("Reasoning content validation failed:\n"+errors.map(e=>" - "+e).join("\n"));process.exit(1);}
console.log("Reasoning content validation passed: "+files.length+" bank(s), "+files.reduce((n,file)=>n+JSON.parse(fs.readFileSync(file,"utf8")).questions.length,0)+" question(s).");
