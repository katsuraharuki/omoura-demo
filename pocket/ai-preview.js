'use strict';
const $=id=>document.getElementById(id), guides=window.OMOURA_GUIDES, ids=Object.keys(guides), endpoint=window.OMOURA_TRIAL_ENDPOINT;
const initial=new URLSearchParams(location.search).get('character');
let character=ids.includes(initial)?initial:'yoru', history=[], version=0, sending=false;
function append(text,who){const li=document.createElement('li');li.textContent=text;li.className=who;$('thread').append(li);$('thread').scrollTop=$('thread').scrollHeight}
function reset(id){
 character=id;history=[];version++;sending=false;$('message').value='';$('thread').replaceChildren();$('name').textContent=guides[id].name;$('role').textContent=guides[id].role;$('face').src='img/'+id+'.jpg';
 for(const b of $('cast').children)b.setAttribute('aria-pressed',String(b.dataset.id===id));
 append(guides[id].hello,'guide');sync();
}
function sync(){$('send-ai').disabled=!endpoint||!$('ok-ai').checked||!$('trial-code').value.trim()||sending}
for(const id of ids){const b=document.createElement('button');b.type='button';b.dataset.id=id;b.textContent=guides[id].name;b.onclick=()=>reset(id);$('cast').append(b)}
$('ok-ai').onchange=sync;$('trial-code').oninput=sync;$('clear').onclick=()=>reset(character);
$('composer').onsubmit=async e=>{
 e.preventDefault();const message=$('message').value.trim(), code=$('trial-code').value.trim();
 if(!endpoint||!$('ok-ai').checked||!code||!message||sending||message.length>500)return;
 const requestVersion=version, content=[...history.slice(-8),{role:'user',content:message}];
 sending=true;sync();$('message').value='';append(message,'you');$('status').textContent='AIが返事を考えています…';
 try{
  const response=await fetch(endpoint,{method:'POST',cache:'no-store',credentials:'omit',headers:{'content-type':'application/json',authorization:'Bearer '+code},body:JSON.stringify({character,history:content}),signal:AbortSignal.timeout(50000)});
  if(requestVersion!==version)return;
  const data=await response.json();const errors={invite:'招待コードを確認してください。',limit:'試用枠が終了しました。',expired:'試用期間が終了しました。'};
  if(!response.ok||typeof data.reply!=='string'){append(errors[data.error]||'AIの返事が届きませんでした。定型文には切り替えていません。','guide');return}
  append(data.reply,'guide');if(!data.safety)history=[...content,{role:'assistant',content:data.reply}];
 }catch{if(requestVersion===version)append('AIに接続できませんでした。時間をおいてお試しください。','guide')}
 finally{if(requestVersion===version){sending=false;$('status').textContent='';sync()}}
};
if(!endpoint){$('composer').hidden=true;$('gate').hidden=true;$('status').textContent='AIへの接続は準備中です。現在の見本チャットと鑑定は引き続き使えます。'}
reset(character);
