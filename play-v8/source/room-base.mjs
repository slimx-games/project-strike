// The part of the Colyseus Room interface that server/room.mjs uses, without a network.
export class Room{
 roomId=crypto.randomUUID().replaceAll('-','').slice(0,12)
 clients=new Set()
 dropped=new Map()
 handlers=new Map()
 timers=new Set()
 clock={setTimeout:(fn,ms)=>{this.timers.add(setTimeout(fn,ms))}}
 setPrivate(){}
 onMessage(type,fn){this.handlers.set(type,fn)}
 setSimulationInterval(fn,ms){this.beat=setInterval(fn,ms)}
 broadcast(type,data){for(const c of this.clients)c.send(type,data)}
 disconnect(){for(const c of [...this.clients])c.leave()}
 receive(client,type,data){if(this.clients.has(client))this.handlers.get(type)?.(client,data)}
 join(client){this.clients.add(client);this.onJoin(client)}
 // The player chose to leave, or was removed.
 depart(client){
  if(!this.clients.delete(client))return
  this.onLeave(client);this.close()
 }
 // The window closed or reloaded. onDrop reserves the seat through allowReconnection.
 drop(client){
  if(!this.clients.delete(client))return
  this.onDrop(client);this.close()
 }
 allowReconnection(client,seconds){
  const expire=()=>{
   clearTimeout(timer);this.dropped.delete(client.token)
   this.onLeave(client);this.close()
  }
  const timer=setTimeout(expire,seconds*1000)
  this.dropped.set(client.token,{sessionId:client.sessionId,timer,expire})
  return Promise.resolve()
 }
 reconnect(client){
  clearTimeout(this.dropped.get(client.token).timer)
  this.dropped.delete(client.token)
  this.clients.add(client);this.onReconnect(client)
 }
 // Nobody has a window open any more. Give up the reserved seats now instead of after a minute.
 abandon(){
  for(const {expire} of [...this.dropped.values()])expire()
 }
 close(){
  if(this.clients.size||this.dropped.size)return
  clearInterval(this.beat)
  for(const t of this.timers)clearTimeout(t)
  this.onDispose()
 }
}
