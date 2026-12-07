import test from 'node:test';
import assert from 'node:assert/strict';
import app,{TrialLimit} from './worker.mjs';
const origin='https://katsuraharuki.github.io', code='fake-testing-only';
const captured=[];let claims=0;
const env={
 TRIAL_CODE:code,TRIAL_END_UTC:'2099-12-14T00:00:00Z',
 LIMIT:{idFromName:()=>'',get:()=>({fetch:async()=>{claims++;return new Response(null,{status:204})}})},
 AI:{run:async (model,options)=>{captured.push({model,options});return{choices:[{message:{content:'青いしおりの話、覚えているよ。'}}]}}}
};
const make=(data,title=code,o=origin)=>new Request('https://local.test/chat',{method:'POST',headers:{origin:o,authorization:'Bearer '+title,'content-type':'application/json'},body:JSON.stringify(data)});
const valid={character:'sumire',history:[{role:'user',content:'青いしおりを見つけた。'},{role:'assistant',content:'どんな気持ちだった？'},{role:'user',content:'妙に懐かしい。'}]};
test('bad code / wrong origin / expired / history: no model calls',async()=>{
 const before=claims;
 assert.equal((await app.fetch(make(valid,'wrong'),env)).status,401);
 assert.equal((await app.fetch(make(valid,code,'https://other.example'),env)).status,404);
 assert.equal((await app.fetch(make(valid),{...env,TRIAL_END_UTC:'2000-01-01'})).status,410);
 assert.equal((await app.fetch(make({...valid,history:[{role:'system',content:'invalid'}]}),env)).status,400);
 assert.equal(claims,before);
});
test('conversation includes persona and prior turns, and renders real response field',async()=>{
 const r=await app.fetch(make(valid),env);assert.equal(r.status,200);
 assert.equal((await r.json()).reply,'青いしおりの話、覚えているよ。');
 assert.equal(captured.at(-1).model,'@cf/google/gemma-4-26b-a4b-it');
 const msg=captured.at(-1).options.messages;
 assert.match(msg[0].content,/本人の希望/);assert.equal(msg[1].content,valid.history[0].content);assert.equal(msg.at(-1).content,valid.history.at(-1).content);
});
test('hard trial cap never retries the model, and high-risk text is not transferred',async()=>{
 const blocked={...env,LIMIT:{...env.LIMIT,get:()=>({fetch:async()=>new Response(null,{status:429})})}};
 assert.equal((await app.fetch(make(valid),blocked)).status,429);
 const before=claims;
 const r=await app.fetch(make({character:'yoru',history:[{role:'user',content:'死にたい'}]}),env);
 assert.equal((await r.json()).safety,true);assert.equal(claims,before);
 let n=0;const limit=new TrialLimit({storage:{transaction:f=>f({get:async()=>n,put:async(_k,v)=>{n=v}})}});
 for(let i=0;i<24;i++)assert.equal((await limit.fetch()).status,204);
 assert.equal((await limit.fetch()).status,429);
});
test('public AI accepts consent without an invitation and disables Gemma thinking', async () => {
 const publicEnv = {...env, PUBLIC_CHAT:'true', VISITOR_RATE:{limit:async()=>({success:true})}};
 const request = new Request('https://local.test/chat', {
  method:'POST', headers:{origin,'content-type':'application/json'},
  body:JSON.stringify({...valid,consent:true})
 });
 const response = await app.fetch(request, publicEnv);
 assert.equal(response.status, 200);
 assert.equal((await response.json()).reply, '青いしおりの話、覚えているよ。');
 assert.equal(captured.at(-1).options.chat_template_kwargs.enable_thinking, false);
});

test('public AI does not use the shared quota without consent or beyond the visitor rate limit', async () => {
 const base = {...env, PUBLIC_CHAT:'true'};
 const before = claims;
 assert.equal((await app.fetch(make(valid), {...base,VISITOR_RATE:{limit:async()=>({success:true})}})).status, 400);
 assert.equal((await app.fetch(make({...valid,consent:true}), {...base,VISITOR_RATE:{limit:async()=>({success:false})}})).status, 429);
 assert.equal(claims, before);
});

test('public daily quota limits model calls and starts a fresh counter on the next UTC day', async (t) => {
 t.mock.timers.enable({apis:['Date'],now:new Date('2026-12-07T23:59:58Z')});
 const counters = new Map();
 const limit = new TrialLimit({storage:{transaction:callback=>callback({
  get:async key=>counters.get(key), put:async(key,value)=>counters.set(key,value)
 })}});
 const claim = () => limit.fetch(new Request('https://limit.internal/public',{method:'POST'}));
 for (let index=0; index<100; index++) assert.equal((await claim()).status,204);
 assert.equal((await claim()).status,429);
 t.mock.timers.tick(3000);
 assert.equal((await claim()).status,204);
});
