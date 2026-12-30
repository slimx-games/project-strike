// node build.mjs <extracted Team-313-v8-Preview folder, after npm ci>
// Writes the static v8 page next to this source folder.
import {createRequire} from 'node:module'
import {createHash} from 'node:crypto'
import {readFileSync as read,writeFileSync as write,copyFileSync as copy,readdirSync} from 'node:fs'
import {resolve,basename} from 'node:path'
import {fileURLToPath} from 'node:url'
const here=fileURLToPath(new URL('.',import.meta.url)),out=resolve(here,'..')
const pack=resolve(process.argv[2]||'.')
const {build}=createRequire(pack+'/package.json')('esbuild')
function patch(text,...changes){
 for(const [find,put] of changes){
  if(!text.includes(find))throw Error('Missing anchor: '+find)
  text=text.replaceAll(find,()=>put)
 }
 return text
}
const patches={
 'client/app.mjs':[
  ["import {Client} from '@colyseus/sdk'","import {Client,service} from '@colyseus/sdk'"],
  ['fetch(','service('],
  ["history.replaceState(null,'','/')","history.replaceState(null,'',location.pathname)"],
  ["location.origin+'/#join='","location.href.split('#')[0]+'#join='"],
  ["frame.src='/play.html'","frame.src=document.querySelector('[data-play]').dataset.play"],
  // Players share one computer, so there is nobody to talk to over voice.
  ["const voiceAllowed=()=>!!state&&!['duel','dm','diagnostic'].includes(state.mode)","const voiceAllowed=()=>false"],
  ["canPlay||s==='diagnostic'","s!=='diagnostic'"],
  ["Array.from({length:cap-1},(_,i)=>[i+2,i+2])","Array.from({length:key==='duel'?1:cap},(_,i)=>key==='duel'?[2,2]:[i+1,i+1])"]],
 'shared/protocol.mjs':[['num(size,2,capFor(mode))',"num(size,mode==='duel'?2:1,capFor(mode))"]]
}
const swaps={'@colyseus/core':'room-base.mjs','@colyseus/sdk':'client.mjs','node:crypto':'web.mjs','node:fs':'web.mjs',
 './store.mjs':'store.mjs','./words.mjs':'words.mjs'}
const used=new Set()
const edition={name:'browser-edition',setup(b){
 b.onResolve({filter:/^v8:maps$/},()=>({path:'maps',namespace:'maps'}))
 b.onLoad({filter:/.*/,namespace:'maps'},()=>({loader:'js',contents:'export default '+JSON.stringify(
  Object.fromEntries(readdirSync(pack+'/sim/maps').map(f=>[f,read(pack+'/sim/maps/'+f,'utf8')])))}))
 b.onResolve({filter:/^v8\//},a=>({path:pack+a.path.slice(2)}))
 // This folder has no copy of the shared protocol. Both sides use the one in the package.
 b.onResolve({filter:/^\.\.\/shared\/protocol\.mjs$/},()=>({path:pack+'/shared/protocol.mjs'}))
 b.onResolve({filter:/.*/},a=>swaps[a.path]&&a.importer.startsWith(pack)?{path:here+swaps[a.path]}:null)
 b.onLoad({filter:/\.mjs$/},a=>{
  const key=a.path.startsWith(pack+'/')?a.path.slice(pack.length+1):''
  if(!patches[key])return null
  used.add(key)
  return {contents:patch(read(a.path,'utf8'),...patches[key]),loader:'js'}
 })
}}
const bundle=(entry,file)=>build({entryPoints:[entry],outfile:out+'/'+file,bundle:true,minify:true,format:'iife',platform:'browser',
 target:'safari16',legalComments:'inline',plugins:[edition],define:{'import.meta.url':'"https://team313.invalid/server/engine.mjs"'}})
await bundle(here+'worker.mjs','room.js')
await bundle(pack+'/client/app.mjs','app.js')
for(const key of Object.keys(patches))if(!used.has(key))throw Error('Unused patch '+key)
for(const f of ['play.html','qr.js','text.woff','title.woff','lobby.webp','barlow-condensed.txt','inter.txt'])copy(pack+'/public/'+f,out+'/'+f)
// Browsers and GitHub Pages cache files. A changed file gets a new address.
const at=f=>f+'?v='+createHash('sha256').update(read(out+'/'+f)).digest('hex').slice(0,10)
write(out+'/style.css',patch(read(pack+'/public/style.css','utf8'),["'/title.woff'","'title.woff'"],["'/text.woff'","'text.woff'"],["'/lobby.webp'","'lobby.webp'"])+
 '\n/* The invitation only works in this browser, so a code to scan would mislead. */\n#qr{display:none}\n')
write(out+'/index.html',patch(read(pack+'/public/index.html','utf8'),
 ['href="/style.css"','href="'+at('style.css')+'"'],
 ['src="/qr.js"','src="'+at('qr.js')+'"'],
 ['<script defer src="/app.js">','<script defer src="'+at('app.js')+'" data-room="'+at('room.js')+'" data-play="'+at('play.html')+'">'],
 ['<title>Team 313 · Multiplayer preview</title>','<title>Team 313 · v8 browser edition</title>\n<meta name="description" content="Play the Team 313 v8 preview in your browser, solo or with more windows on one computer.">'],
 ['8.0 DEV · 01','8.0 DEV · 01 · WEB']))
for(const f of ['index.html','app.js','room.js','play.html'])console.log(basename(f),read(out+'/'+f).length)
