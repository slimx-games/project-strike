// Campaign saves in this browser. Same revision rules and results as server/store.mjs.
import {version,credential} from '../shared/protocol.mjs'
export function partyId(key){
 if(!credential(key))throw Error('recovery')
 return key
}
function openDatabase(){
 return new Promise((resolve,reject)=>{
  const open=indexedDB.open('team313-v8',1)
  open.onupgradeneeded=()=>open.result.createObjectStore('parties')
  open.onsuccess=()=>resolve(open.result)
  open.onerror=()=>reject(open.error)
 })
}
export class BrowserStore{
 healthy=true
 tail=Promise.resolve()
 constructor(db){this.db=db}
 static async open(){return new BrowserStore(await openDatabase())}
 // Every change reads and writes inside one IndexedDB transaction, so it is saved whole or not at all.
 change(party,fn){
  const run=this.tail.then(()=>new Promise((resolve,reject)=>{
   const tx=this.db.transaction('parties','readwrite'),table=tx.objectStore('parties'),read=table.get(party)
   let value,failure
   read.onsuccess=()=>{
    try{
     const next=fn(read.result)
     value=next.value
     if(next.record){
      table.put(next.record,party)
      if(next.record.sector)table.put(party,'latest')
     }
    }catch(e){failure=e;tx.abort()}
   }
   tx.oncomplete=()=>resolve(value)
   tx.onabort=()=>reject(failure||tx.error)
  }))
  this.tail=run.catch(()=>{})
  return run
 }
 latest(){return this.change('latest',value=>({value}))}
 restore(party){
  return this.change(party,p=>({value:p?.sector?.rules===version.maps?{rev:p.rev,state:p.sector,result:p.result}:null}))
 }
 begin(party,rev,sim){
  return this.change(party,p=>{
   if((p?.rev??0)!==rev||p&&p.mode!==sim.options.mode)throw Error('party changed')
   return {value:rev+1,record:{mode:sim.options.mode,rev:rev+1,run:sim.runId,sector:sim.checkpoint(),result:null}}
  })
 }
 checkpoint(party,rev,run,sector){
  return this.change(party,p=>{
   if(p?.rev!==rev||p.run!==run||p.result||!sector)throw Error('stale checkpoint')
   return {value:rev+1,record:{...p,rev:rev+1,sector}}
  })
 }
 finish(party,rev,sim,eligible){
  return this.change(party,p=>{
   const m=sim.m
   if(p?.rev!==rev||p.run!==sim.runId||!m.finished)throw Error('unconfirmed result')
   const people=m.players.slice(0,m.human)
   const result={run:sim.runId,mode:m.mode,map:m.map,winner:m.result,rev:rev+1,elapsed:Math.round(m.time),
    score:people.map(q=>q.score),
    rewards:people.map((q,i)=>eligible.has(i)&&(m.result===true||q.team===m.result)?Math.min(5000,100+10*q.score+25*(q.revives||0)):0),
    next:m.mode==='campaign'&&m.result===true&&m.map<7?m.map+1:null}
   return {value:result,record:{...p,rev:rev+1,result}}
  })
 }
 async acknowledge(){}
 async report(){}
}
