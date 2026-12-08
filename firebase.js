import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged, setPersistence, browserLocalPersistence } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const LOCAL_KEY = 'launchpad-learning-v2';
const config = window.LAUNCHPAD_FIREBASE_CONFIG;
const emit = (state, user=null, message='') => window.dispatchEvent(new CustomEvent('launchpad-auth',{detail:{state,user,message}}));
let auth, db, currentUser=null, syncQueue=Promise.resolve(), isReady=false;

function configured(){
  return config && config.apiKey && config.projectId && config.appId &&
    !String(config.apiKey).includes('PASTE_') &&
    !String(config.projectId).includes('YOUR_PROJECT') &&
    !String(config.appId).includes('PASTE_');
}
function readLocal(){try{return JSON.parse(localStorage.getItem(LOCAL_KEY))||{topics:{}};}catch{return {topics:{}};}}
function mergeStores(local,remote){
  const merged={topics:{}};
  const ids=new Set([...Object.keys(local?.topics||{}),...Object.keys(remote?.topics||{})]);
  for(const id of ids){
    const l=local?.topics?.[id],r=remote?.topics?.[id];
    if(!l) merged.topics[id]=r;
    else if(!r) merged.topics[id]=l;
    else merged.topics[id]=(Number(l._updatedAt||0)>Number(r._updatedAt||0))?l:r;
  }
  return merged;
}
function userDoc(){
  return doc(db,'users',currentUser.uid,'launchpad','grade6');
}
async function writeCloud(data){
  if(!currentUser||!db)return;
  await setDoc(userDoc(),{topics:data.topics||{},updatedAt:serverTimestamp(),schemaVersion:2},{merge:true});
}
async function signIn(){
  if(!auth){emit('setup',null,'Firebase setup required');return;}
  try{
    await setPersistence(auth,browserLocalPersistence);
    await signInWithPopup(auth,new GoogleAuthProvider());
  }catch(error){
    console.error('Google sign-in failed',error);
    emit('error',null,error.code==='auth/unauthorized-domain'?'Add this site to Firebase Authorized domains': 'Google sign-in failed. Check Firebase Authentication settings.');
  }
}
async function signOutUser(){
  if(auth) await signOut(auth);
}
function sync(data){
  if(!currentUser||!db)return Promise.resolve();
  const snapshot=JSON.parse(JSON.stringify(data||{topics:{}}));
  syncQueue=syncQueue.then(()=>writeCloud(snapshot)).then(()=>emit('cloud',currentUser,'Synced to cloud')).catch(error=>{
    console.error('Launchpad cloud sync failed',error);
    emit('error',currentUser,'Cloud sync failed. Your changes remain on this device.');
  });
  return syncQueue;
}
window.LaunchpadFirebase={signIn,signOut:signOutUser,sync,get user(){return currentUser;}};

if(!configured()){
  emit('setup',null,'Firebase setup required');
}else{
  try{
    const app=initializeApp(config);
    auth=getAuth(app);
    db=getFirestore(app);
    isReady=true;
    onAuthStateChanged(auth,async user=>{
      currentUser=user||null;
      if(!user){emit('local',null,'Progress saved on this device');return;}
      emit('syncing',user,'Loading cloud progress…');
      try{
        const snap=await getDoc(userDoc());
        const local=readLocal();
        const remote=snap.exists()?{topics:snap.data().topics||{}}:{topics:{}};
        const merged=mergeStores(local,remote);
        localStorage.setItem(LOCAL_KEY,JSON.stringify(merged));
        window.dispatchEvent(new CustomEvent('launchpad-cloud-merged',{detail:{store:merged}}));
        await writeCloud(merged);
        emit('cloud',user,'Synced to cloud');
      }catch(error){
        console.error('Unable to load cloud progress',error);
        emit('error',user,'Could not load cloud progress. Local progress is still available.');
      }
    });
  }catch(error){
    console.error('Firebase initialization failed',error);
    emit('error',null,'Firebase could not initialize. Check firebase-config.js.');
  }
}