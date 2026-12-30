// The v8 room runs here instead of on a server. Follows the admission rules in server/main.mjs.
import {roomClass,opaque} from 'v8/server/room.mjs'
import {version,compatible,credential,seatSeconds,normalize} from 'v8/shared/protocol.mjs'
import {BrowserStore,partyId} from './store.mjs'

const pilot={room:null,grants:new Map(),invite:null,draining:false}
const store=BrowserStore.open().then(db=>{pilot.store=db})
const StrikeRoom=roomClass(pilot)
setInterval(()=>{
 for(const [id,g] of pilot.grants)if(g.until<=Date.now())pilot.grants.delete(id)
 if(pilot.invite?.until<=Date.now())pilot.invite=null
},5000)

let creating=false
async function create(body){
 if(pilot.room&&!pilot.room.clients.size)pilot.room.abandon()
 if(pilot.room||creating)return {error:'busy'}
 const options=normalize(body.options)
 if(!options||options.pool)return {error:'format'}
 creating=true
 try{
  let restore=null,code=opaque()
  if(options.resume){
   code=body.recovery||await pilot.store.latest()
   restore=credential(code)&&await pilot.store.restore(partyId(code))
   if(!restore)return {error:'recovery'}
   Object.assign(options,restore.state.options)
   if(restore.result?.winner===true){
    options.map=restore.result.next??0
    restore={rev:restore.rev,state:null}
   }
  }
  pilot.setup={options,restore,code}
  pilot.draining=false
  const room=new StrikeRoom()
  await room.onCreate()
  return reserve(room,0)
 }finally{creating=false}
}
function reserve(room,seat){
 const sessionId=opaque()
 pilot.grants.set(sessionId,{seat,room:room.roomId,until:Date.now()+1000*seatSeconds})
 return {sessionId}
}
function join(code){
 const room=pilot.room,invite=pilot.invite
 if(!credential(code)||invite?.code!==code||invite.until<=Date.now())return {error:'invite'}
 if(!room?.accepting)return {error:'busy'}
 pilot.invite=null
 const taken=new Set([...pilot.grants.values()].map(g=>g.seat))
 const seat=Array.from({length:room.maxClients},(_,i)=>i).find(i=>!taken.has(i)&&!room.byId(i))
 return seat==null?{error:'busy'}:reserve(room,seat)
}
function resume(session){
 const [id,token]=String(session).split(':'),seat=pilot.room?.roomId===id&&pilot.room.dropped.get(token)
 return seat?{sessionId:seat.sessionId,token}:{error:'invite'}
}
async function answer(path,body,code){
 await store
 if(path==='/v1/version')return {...version,admitting:true,local:true,pool:false,play:true}
 if(!compatible(body))return {error:'version'}
 switch(path){
  case '/v1/create':return create(body)
  case '/v1/join':return join(code)
  case '/v1/return':return resume(body.session)
 }
 return {error:'closed'}
}
function connect(port){
 let client=null
 const close=code=>{client=null;port.postMessage({left:code})}
 function enter({sessionId,token}){
  const room=pilot.room
  if(!room||client)return close(4002)
  const back=!!token
  client={sessionId,token:token||opaque(),room,
   send(type,data){port.postMessage({type,data})},
   leave(code=4000){room.depart(this);close(code)}}
  const mine=client
  port.postMessage({open:room.roomId+':'+client.token})
  try{back?room.reconnect(mine):room.join(mine)}
  catch{room.clients.delete(mine);close(4002)}
 }
 port.onmessage=({data:m})=>{
  if(m.ask)answer(m.ask,m.body,m.code).catch(()=>({error:'closed'})).then(data=>port.postMessage({reply:m.id,data}))
  else if(m.enter)enter(m.enter)
  else if(m.leave)client?.leave()
  else if(m.type)client?.room.receive(client,m.type,m.data)
  // The page holds this lock for as long as it is open. Getting it means the page is gone.
  else if(m.lock)navigator.locks.request(m.lock,()=>{
   if(client)client.room.drop(client)
   client=null
  })
 }
}
if('SharedWorkerGlobalScope' in self)self.onconnect=e=>connect(e.ports[0])
else connect(self)
