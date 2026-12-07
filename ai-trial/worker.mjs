// Conversation text is used for inference without application storage.
const origin='https://katsuraharuki.github.io', model='@cf/google/gemma-4-26b-a4b-it';
const personas={
 yoru:'静かで短い。早く前向きにさせない。相手が言葉にした箇所を拾い、結論を急がなくてよいと伝える。',
 shion:'穏やかな丁寧語。確かめられた事実と本人の解釈を、温度を下げすぎず分ける。',
 asahi:'軽く率直。本人が望むときだけ、やり直せる小さな一歩を1つ提案する。',
 sumire:'頼れる姉のように柔らかく、ふと芯のある言い方。人間関係では相手の都合から本人の希望・譲れない線へ視点を戻す。飲み物やスマホ休みで話を終えない。',
 hina:'明るい妹のように短く。元気を押しつけず、手元の音、色、手ざわりから今日の楽しみを1つ。',
 kai:'率直。働き方や暮らしで本人が守りたい条件を先に整理する。お金・退職などの決断を指示しない。',
 nagi:'静かで余韻がある。本人が過去を語ったときだけ、その時と今の違いを問いかける。知らない過去を想像しない。'
};
const danger=/死にたい|生きたくな|生きていたく|消えたい|いなくなりたい|死んだ方|消えた方|自殺|自傷|自分を傷つけ|命を絶|全部.{0,5}終わりにしたい|殺したい|殺されそう/;
const safeReply='今は占いより、安全を優先してください。このAI会話は緊急の相談に対応できません。今すぐ危ないときは、近くにいる信頼できる人や地域の緊急窓口に連絡してください。';
const headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'authorization, content-type','Access-Control-Allow-Methods':'POST, OPTIONS','Cache-Control':'no-store','Vary':'Origin','X-Content-Type-Options':'nosniff'};
const json=(data,status=200)=>Response.json(data,{status,headers});
export class TrialLimit{
 constructor(state){this.state=state}
 async fetch(request){
  const publicChat=request && new URL(request.url).pathname==='/public';
  const allowed=await this.state.storage.transaction(async tx=>{
   if(publicChat){
    const day=new Date().toISOString().slice(0,10);
    const counter=await tx.get('daily');
    const used=counter?.day===day?counter.used:0;
    if(used>=100)return false;
    await tx.put('daily',{day,used:used+1});
    return true;
   }
   const n=(await tx.get('used'))??0;
   if(n>=24)return false;
   await tx.put('used',n+1);return true;
  });
  return new Response(null,{status:allowed?204:429});
 }
}
export default {async fetch(req,env){
 const path=new URL(req.url).pathname;
 if(path!=='/chat'||req.headers.get('Origin')!==origin)return json({error:'not_found'},404);
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
 if(req.method!=='POST')return json({error:'method'},405);
 const publicChat=env.PUBLIC_CHAT==='true';
 if(!publicChat){
  if(!env.TRIAL_CODE||req.headers.get('Authorization')!=='Bearer '+env.TRIAL_CODE)return json({error:'invite'},401);
 if(Date.now()>=Date.parse(env.TRIAL_END_UTC)||!Number.isFinite(Date.parse(env.TRIAL_END_UTC)))return json({error:'expired'},410);
 }
 if(!req.headers.get('Content-Type')?.toLowerCase().startsWith('application/json'))return json({error:'input'},400);
 const decoder=new TextDecoder();
 let raw="";
 let bytes=0;
 if(req.body){
  for await(const chunk of req.body){
   bytes+=chunk.byteLength;
   if(bytes>27000)return json({error:"size"},413);
   raw+=decoder.decode(chunk,{stream:true});
  }
  raw+=decoder.decode();
 }
 if(raw.length>9000)return json({error:"size"},413);
 let data;try{data=JSON.parse(raw)}catch{return json({error:'input'},400)}
 if(!data||!Object.hasOwn(personas,data.character)||!Array.isArray(data.history)||data.history.length<1||data.history.length>9||data.history.length%2!==1)return json({error:'input'},400);
 if(data.history.some((m,i)=>!m||m.role!==(i%2?'assistant':'user')||typeof m.content!=='string'||!m.content.trim()||m.content.length>500))return json({error:'input'},400);
 if(publicChat&&data.consent!==true)return json({error:'consent'},400);
 if(data.history.some(m=>m.role==='user'&&danger.test(m.content)))return json({reply:safeReply,safety:true});
 try{
  if(publicChat){
   const visitor=await env.VISITOR_RATE.limit({key:req.headers.get('CF-Connecting-IP')??'unknown'});
   if(!visitor.success)return json({error:'rate'},429);
  }
  const limitName=publicChat?'public-chat-v1':'preview-v1';
  const limitPath=publicChat?'public':'claim';
  const allotment=await env.LIMIT.get(env.LIMIT.idFromName(limitName)).fetch('https://limit.internal/'+limitPath,{method:'POST'});
  if(allotment.status===429)return json({error:'limit'},429);
  if(!allotment.ok)return json({error:'generation'},503);
  const result=await env.AI.run(model,{
   messages:[{role:'system',content:'あなたは占いアプリおもウラの試用AI。日本語で1〜3文、120字以内。前の本人の発言の具体的な点を拾い、覚えていない話は創作しない。定型の共感文や毎回の質問は不要。本人の質問に先に答える。相手の心や未来を断定しない。占術の計算結果は渡されていないため結果を捏造しない。医療・投資・法律の助言や性的会話はしない。未成年を含む想定で、人に代わる唯一の相談先のふりをせず、危機の話では占いをしない。'+(publicChat?'':'会話は架空の試用。')+'キャラの役割：'+personas[data.character]},...data.history.map(m=>({role:m.role,content:m.content}))],
   max_completion_tokens:224,temperature:0.55,
   chat_template_kwargs:{enable_thinking:false},store:false
  });
  const value=result?.response??result?.choices?.[0]?.message?.content;
  const reply=typeof value==='string'?value.replace(/<think>[\s\S]*?<\/think>/gi,'').trim():'';
  if(!reply||reply.length>500||/<\/?think>/i.test(reply))return json({error:'generation'},502);
  return json({reply});
 }catch{return json({error:'generation'},503)}
}};
