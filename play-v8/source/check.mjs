// CHROMIUM=<browser> node check.mjs <page address> <solo | squad | modes-1 to modes-5 | fallback | languages>
// Needs playwright-core. Each part has its own browser, so the parts can run at the same time.
import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
const [,,page0,part]=process.argv
const browser=await chromium.launch({executablePath:process.env.CHROMIUM})
const errors=[]
const until=async(test,what,ms=30000)=>{
 for(const end=Date.now()+ms;Date.now()<end;await new Promise(r=>setTimeout(r,100)))if(await test().catch(()=>false))return
 throw Error('Timed out: '+what)
}
async function open(context,address=page0){
 const p=await context.newPage()
 p.on('pageerror',e=>errors.push(e.message))
 p.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))errors.push(r.status()+' '+r.url())})
 await p.goto(address)
 await until(()=>p.locator('#join').isEnabled(),'service ready')
 return p
}
const status=p=>p.locator('#status').textContent()
async function game(p){
 let f
 await until(async()=>{
  f=p.frames().find(x=>x.url().includes('play.html'))
  return f&&await f.evaluate('!!match&&!!net&&net.received&&!net.recovering&&match.time>.1')
 },'mission running')
 return f
}
async function deploy(leader,all=[leader]){
 for(const p of all)await p.locator('#ready').click()
 await until(()=>leader.locator('#launch').isEnabled(),'everyone ready')
 await leader.locator('#launch').click()
 return Promise.all(all.map(game))
}
const shot=async(p,name)=>process.env.SHOTS&&p.screenshot({path:process.env.SHOTS+'/'+name+'.png',timeout:6000}).catch(()=>console.log('no picture of '+name))

const parts={
async solo(){
 let context=await browser.newContext({viewport:{width:640,height:400}})
 let a=await open(context)
 await shot(a,'lobby')
 assert.equal(await a.locator('#size').inputValue(),'1')
 await a.locator('#mode').selectOption('campaign')
 await a.locator('#join').click()
 await until(async()=>await status(a)==='Connected','solo room')
 let [f]=await deploy(a)
 await shot(a,'solo')
 assert.equal(await f.evaluate('match.human'),1)
 const z=await f.evaluate('match.players[0].z')
 await a.mouse.click(320,150)
 await a.keyboard.down('w')
 await until(()=>f.evaluate(z=>Math.abs(match.players[0].z-z)>.65,z),'movement')
 await a.keyboard.up('w')
 await a.keyboard.press('q')
 await until(()=>f.evaluate('match.players[0].arm===8'),'weapon switch')
 await a.keyboard.press('q')
 const seed=await f.evaluate('match.camp.seed')
 console.log('ok solo mission, movement and weapon switch')

 // Everything closed. The browser still has the campaign.
 await a.close()
 await new Promise(r=>setTimeout(r,1500))
 a=await open(context)
 if(await status(a)==='Connected'){await a.locator('#leave').click();await until(()=>a.locator('#join').isEnabled(),'left')}
 await a.locator('#mode').selectOption('resume')
 await a.locator('#join').click()
 await until(async()=>await status(a)==='Connected','saved campaign')
 ;[f]=await deploy(a)
 assert.equal(await f.evaluate('match.camp.seed'),seed)
 console.log('ok saved campaign continues after closing the page')
},
async squad(){
 const context=await browser.newContext({viewport:{width:640,height:400}})
 const a=await open(context)
 await a.locator('#mode').selectOption('campaign')
 await a.locator('#size').selectOption('2')
 await a.locator('#join').click()
 await until(async()=>await status(a)==='Connected','squad room')
 await a.locator('#share').click()
 await until(()=>a.locator('#manual').isVisible(),'invitation')
 const link=await a.locator('#manual').inputValue()
 assert.ok(link.startsWith(page0+'#join='),link.split('#')[0])
 const b=await open(context,link)
 await b.locator('#join').click()
 await until(async()=>await status(b)==='Connected','guest joined')
 await shot(a,'squad')
 let [fa,fb]=await deploy(a,[a,b])
 const run=await fb.evaluate('net.run')
 assert.equal(await fa.evaluate('net.run'),run)
 assert.equal(await fb.evaluate('net.slot'),1)
 await b.reload()
 fb=await game(b)
 assert.equal(await fb.evaluate('net.run'),run)
 assert.equal(await fb.evaluate('net.slot'),1)
 console.log('ok two windows, guest reload keeps the seat')
 const before=await fb.evaluate('match.time')
 await a.close()
 await until(()=>fb.evaluate(t=>match.players[0].standIn===true&&match.time>t+5,before),'mission goes on without the leader')
 assert.equal(await fb.evaluate('net.run'),run)
 await shot(b,'after-leader')
 console.log('ok the mission continues after the leader closes the window')
},
async modes(group){
 const a=await open(await browser.newContext({viewport:{width:480,height:320}}))
 const all=await a.locator('#mode option').evaluateAll(list=>list.map(o=>o.value))
 assert.ok(!all.includes('diagnostic'))
 const modes=all.filter(m=>!['campaign','resume','duel'].includes(m)).filter((_,i)=>i%5===group-1)
 for(const mode of modes){
  await a.locator('#mode').selectOption(mode)
  await a.locator('#join').click()
  await until(async()=>await status(a)==='Connected',mode)
  const [f]=await deploy(a)
  assert.equal(await f.evaluate('match.mode'),mode)
  await a.evaluate(()=>strikeClient.leave())
  await until(()=>a.locator('#join').isEnabled(),mode+' left')
 }
 console.log('ok solo start in',modes.join(', '))
},
async fallback(){
 const context=await browser.newContext({viewport:{width:480,height:320}})
 await context.addInitScript(()=>{delete window.SharedWorker})
 const a=await open(context)
 await a.locator('#mode').selectOption('campaign')
 await a.locator('#join').click()
 await until(async()=>await status(a)==='Connected','room')
 await deploy(a)
 console.log('ok solo in a browser without SharedWorker')
},
async languages(){
 for(const width of [1200,820,390]){
  const a=await open(await browser.newContext({viewport:{width,height:800}}))
  for(const code of ['en','nl','ar']){
   await a.locator(`[data-lang=${code}]`).click()
   await shot(a,'lobby-'+code+'-'+width)
   assert.equal(await a.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false)
  }
 }
 console.log('ok three languages on three widths')
}}
const [name,group]=part.split('-')
await parts[name](+group)
assert.deepEqual(errors,[])
await browser.close()
