import {firebaseConfig} from './firebase-config.js';
if(!firebaseConfig.apiKey || !firebaseConfig.appId){
 $('syncstatus').textContent='Chưa cấu hình Firebase: điền apiKey và appId trong firebase-config.js. Chưa thể chốt đơn.';
}else{
 cloudRequired=true;orders=[];refresh();$('syncstatus').textContent='Đang kết nối Firebase…';
 try{
 const {initializeApp}=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js');
 const {getAuth,signInAnonymously}=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js');
 const {getFirestore,collection,doc,setDoc,updateDoc,deleteDoc,onSnapshot,query,where,serverTimestamp,getDocFromServer}=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js');
 const app=initializeApp(firebaseConfig),auth=getAuth(app),db=getFirestore(app);await auth.authStateReady();if(!auth.currentUser)await signInAnonymously(auth);
 const day=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 const col=collection(db,'chillOrders');
 cloud={newId:()=>doc(col).id,add:async(id,o)=>{const ref=doc(col,id);const old=await getDocFromServer(ref);if(old.exists()){if(old.data().uid!==auth.currentUser.uid)throw Error("Trùng mã đơn");return;}await setDoc(ref,{...o,uid:auth.currentUser.uid,day,createdAt:serverTimestamp()})},change:(o,remove)=>remove?deleteDoc(doc(col,o.id)):updateDoc(doc(col,o.id),{paid:!o.paid})};
 onSnapshot(query(col,where('day','==',day)),{includeMetadataChanges:true},snap=>{orders=snap.docs.map(d=>({...d.data(),id:d.id}));ready=!snap.metadata.fromCache&&!snap.metadata.hasPendingWrites;$('syncstatus').textContent=ready?'Đã đồng bộ Firebase · '+day:'Đang chờ máy chủ · '+day;refresh()},e=>{ready=false;$('syncstatus').textContent='Lỗi đồng bộ: '+e.message;refresh()});
 }catch(e){$('syncstatus').textContent='Lỗi kết nối: '+e.message}
}
