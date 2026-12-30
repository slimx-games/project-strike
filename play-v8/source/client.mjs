// Takes the place of the HTTP calls and the Colyseus SDK in client/app.mjs.
const file=document.currentScript.dataset.room
// Without SharedWorker the room still runs, but only this window can play in it.
const shared='SharedWorker' in window&&!!navigator.locks
const port=shared?new SharedWorker(file,{extendedLifetime:true}).port:new Worker(file)
const waiting=new Map()
let serial=0,room=null,entering=null
if(shared){
 const lock='team313-'+crypto.randomUUID()
 navigator.locks.request(lock,()=>{port.postMessage({lock});return new Promise(()=>{})})
}
port.onmessage=({data:m})=>{
 if(m.reply){waiting.get(m.reply)?.(m.data);waiting.delete(m.reply)}
 else if(m.open){room=new Link(m.open);entering?.resolve(room);entering=null}
 else if('left' in m){
  const r=room
  room=null
  if(entering){entering.reject(Error('closed'));entering=null}
  else r?.end(m.left)
 }else room?.hear(m.type,m.data)
}
export function service(path,{body,headers}={}){
 const id=++serial
 return new Promise((resolve,reject)=>{
  waiting.set(id,data=>data.error==='closed'?reject(Error('closed')):
   resolve({ok:!data.error,status:data.error?403:200,json:async()=>data,text:async()=>''}))
  setTimeout(()=>{if(waiting.delete(id))reject(Error('timeout'))},8500)
  port.postMessage({id,ask:path,body:body&&JSON.parse(body),code:headers?.Authorization?.slice(7)})
 })
}
class Link{
 reconnection={}
 heard=new Map()
 constructor(token){this.reconnectionToken=token}
 onMessage(type,fn){this.heard.set(type,fn)}
 // A window and its room live in the same browser, so an open window never loses the connection.
 onDrop(){}
 onReconnect(){}
 onError(){}
 onLeave(fn){this.end=fn}
 end(){}
 hear(type,data){this.heard.get(type)?.(data)}
 send(type,data){port.postMessage({type,data})}
 leave(){port.postMessage({leave:true})}
}
export class Client{
 consumeSeatReservation(seat){
  return new Promise((resolve,reject)=>{entering={resolve,reject};port.postMessage({enter:seat})})
 }
}
