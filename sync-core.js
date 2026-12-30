import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {initializeFirestore,persistentLocalCache,persistentMultipleTabManager,doc,setDoc,collection,onSnapshot} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
export function init(space){
  var app=initializeApp({apiKey:'AIzaSyAaXI-fX1iEgzr_u2vXDY4fxK3tIVFtCRQ',authDomain:'kiwy-registro.firebaseapp.com',projectId:'kiwy-registro',storageBucket:'kiwy-registro.firebasestorage.app',messagingSenderId:'310459437483',appId:'1:310459437483:web:17496fc538e70eaf60c2ee'});
  var db=initializeFirestore(app,{localCache:persistentLocalCache({tabManager:persistentMultipleTabManager()})});
  var KS=window.KS;
  KS.push=function(c,id,data){setDoc(doc(db,'spaces',space,c,id),data).catch(function(e){console.log('push',e)})};
  KS.sub=function(c,cb){return onSnapshot(collection(db,'spaces',space,c),function(snap){
    cb(snap.docChanges().map(function(ch){return {id:ch.doc.id,data:ch.doc.data(),type:ch.type}}),snap.metadata)},function(e){console.log('sub',c,e)})};
  KS.on=true;
  document.dispatchEvent(new Event('ks-ready'));
}
