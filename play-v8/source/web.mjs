// The Node functions used by server/room.mjs and server/engine.mjs.
import maps from 'v8:maps'
class Bytes extends Uint8Array{
 toString(format){
  if(format==='hex')return Array.from(this,b=>b.toString(16).padStart(2,'0')).join('')
  return btoa(String.fromCharCode(...this)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
 }
 readUInt32LE(at){return new DataView(this.buffer).getUint32(at,true)}
}
export const randomBytes=n=>crypto.getRandomValues(new Bytes(n))
export const readFileSync=url=>maps[url.pathname.split('/').at(-1)]
// Only used for voice relays, which this edition does not have.
export const createHmac=()=>{throw Error('unavailable')}
