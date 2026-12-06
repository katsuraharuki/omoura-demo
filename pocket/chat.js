'use strict';
const c=window.OMOURA_GUIDES, $=s=>document.getElementById(s), ids=Object.keys(c), thread=$('thread');
const buttons={love:'恋の話をしたい',work:'仕事の話をしたい',rest:'少し休みたい'};
const intro=new URLSearchParams(location.search).get('character');let id=ids.includes(intro)?intro:'yoru';
function add(message,person){const li=document.createElement('li');li.className=person;li.textContent=message;thread.append(li);while(thread.childElementCount>24)thread.firstElementChild.remove();thread.scrollTop=thread.scrollHeight}
function start(key){id=key;const g=c[key];$('name').textContent=g.name;$('role').textContent=g.role;$('face').src='img/'+key+'.jpg';thread.replaceChildren();$('message').value='';add(g.hello,'guide');for(const b of $('cast').children)b.setAttribute('aria-pressed',String(b.dataset.id===key))}
function send(message,kind){message=message.trim();if(!message)return;const risky=/死にたい|自殺|消えたい|命を絶|いなくなりたい|自傷|自分を傷つけ|生きていられ|生きたくな|生きていたくない|全部.{0,5}終わりにしたい|殺したい|殺されそう|助けて.{0,8}危険/.test(message);
if(risky){add('今は占いではなく、安全を優先してください。この見本では相談に対応できません。切迫した危険があるときは、近くの信頼できる人や地域の緊急窓口に連絡してください。','guide');return}
add(message,'you');const g=c[id];if(!kind){kind=/つら|しんど|疲れ|眠れ|辛い|泣き|苦し|休みたい/.test(message)?'rest':/恋|片思い|彼氏|彼女|好きな人|告白|返信|既読/.test(message)?'love':/仕事|職場|転職|勉強|お金|上司/.test(message)?'work':'normal'}
add(g[kind]||g.normal,'guide')}
for(const k of ids){const b=document.createElement('button');b.type='button';b.dataset.id=k;b.textContent=c[k].name;b.onclick=()=>start(k);$('cast').append(b)}
for(const [k,label] of Object.entries(buttons)){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>send(label,k);$('choices').append(b)}
$('composer').onsubmit=e=>{e.preventDefault();send($('message').value);$('message').value='';$('message').focus()};$('clear').onclick=()=>start(id);start(id);
