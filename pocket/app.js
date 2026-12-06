'use strict';
const $=id=>document.getElementById(id), main=$('main'), key='omoura.pocket.1';
const guides={
 yoru:['ヨル','四柱推命','そっと寄り添う','言いにくいことは、胸の中に置いたままでいいよ。'],
 shion:['シオン','西洋占星術','冷静に整理する','いくつかの迷いを、星の位置から一緒にほどいていこう。'],
 asahi:['アサヒ','タロット','明るく背中を押す','今日の一枚、めくってみようよ。小さなきっかけが見つかるかも！']
};
const themes={love:'恋愛',work:'仕事・勉強',relation:'人間関係',self:'自分のこと'}, moods={move:'一歩進みたい',wait:'まだ迷ってる',rest:'少し休みたい'};
const icons=['♧','✧','☾','❀','♔','⚿','♡','↗','∞','✴','☸','⚖','◇','✦','◒','♢','ϟ','☆','☽','☀','♬','◎'];
const nums='0 I II III IV V VI VII VIII IX X XI XII XIII XIV XV XVI XVII XVIII XIX XX XXI'.split(' ');
let guide='yoru',topic='love',feeling='wait',birth='',time='',agreed=false,view='home',current=null;
const safe=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn=(id,t,cls='primary')=>'<button type="button" class="'+cls+'" id="'+id+'">'+t+'</button>';
const pic=g=>'<img class="avatar" alt="" src="img/'+g+'.jpg">';
function go(name,html){view=name;main.className=name==='home'?'wide center':'';main.innerHTML=html;main.focus({preventScroll:true});window.scrollTo(0,0)}
function bind(id,fn){$(id).onclick=fn}
function popup(t,body){$('modal').innerHTML='<h2>'+t+'</h2>'+body;$('dialog').showModal()}
bind('info',()=>popup('使い方とプライバシー','<p>16歳以上の方のための無料の占いです。16・17歳の方は保護者の同意を得てください。</p><p>生年月日と日本時間の今日の日付で、日干・太陽星座・大アルカナの一枚を計算します。同じ誕生日なら、その日のカードは共通です。星座の切り替わりは近似です。</p><p>この版は選択式です。入力内容は端末内で処理し、生成AIや運営者には送信しません。サイトの配信元には通常のアクセス情報が届きます。</p><p>「保存する」を押した場合だけ、日付・選んだ内容・鑑定結果をこのブラウザの鑑定ノートに残します。生年月日と出生時刻は保存しません。共有端末では保存をお控えください。履歴は個別に削除できます。</p><p>ホーム画面に追加するには、SafariやChromeで開き、共有またはメニューから「ホーム画面に追加」を選んでください。</p>'));
function reset(){birth=time='';agreed=false;current=null;home()}
bind('home',reset);bind('book',book);
function home(){
 go('home','<p class="eyebrow">✧　'+F.jstToday().key.replaceAll('-',' . ')+'　✧</p><h1>今日は、誰に占ってもらう？</h1><p class="sub">生まれた日の星と、今日の一枚から。<br>今の気持ちに合う人を選んでください。</p><div class="cast">'+Object.entries(guides).map(([g,[name,art,role]])=>'<button class="portrait" data-guide="'+g+'" aria-label="'+name+'、'+role+'" aria-pressed="'+(g===guide)+'"><img alt="" src="img/'+g+'.jpg"><b>'+name+'</b><small>'+art+'</small></button>').join('')+'</div><div id="line" aria-live="polite"></div>'+btn('start','')+'<p class="sub">無料・登録不要　／　選択式の占い</p>');
 function pick(g){guide=g;document.querySelectorAll('[data-guide]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.guide===g));let [n,a,r,q]=guides[g];$('line').innerHTML='<p class="eyebrow">'+r+'、'+n+'</p><p class="quote">「'+q+'」</p>';$('start').textContent=n+'に占ってもらう　→'}
 document.querySelectorAll('[data-guide]').forEach(b=>b.onclick=()=>pick(b.dataset.guide));pick(guide);bind('start',form)
}
function profile(g,line){return '<div class="profile">'+pic(g)+'<div><small>'+guides[g][0]+'　／　'+guides[g][1]+'</small><h2>'+line+'</h2></div></div>'}
function select(id,label,from,to,v){let out='<select id="'+id+'" aria-label="'+label+'" required><option value="">'+label+'</option>';for(let j=from;from>to?j>=to:j<=to;j+=from>to?-1:1)out+='<option value="'+j+'" '+(j===+v?'selected':'')+'>'+j+label+'</option>';return out+'</select>'}
function choices(dict,sel,attr){return '<div class="options">'+Object.entries(dict).map(([v,t])=>'<button type="button" class="opt" data-'+attr+'="'+v+'" aria-pressed="'+(sel===v)+'">'+t+'</button>').join('')+'</div>'}
function form(){
 const [y,m,d]=birth.split('-');
 go('form',profile(guide,'何を占おうか？')+'<form id="details"><div class="label">生年月日</div><div class="row">'+select('y','年',F.jstToday().y-16,1920,y)+select('m','月',1,12,m)+select('d','日',1,31,d)+'</div><details '+(time?'open':'')+'><summary>生まれた時刻も入れる（任意・日本時間）</summary><input type="time" aria-label="出生時刻" id="clock" value="'+time+'"></details><p class="label">気になること</p>'+choices(themes,topic,'topic')+'<p class="label">今の気持ち</p>'+choices(moods,feeling,'mood')+'<label class="check"><input id="agree" type="checkbox" required '+(agreed?'checked':'')+'>16歳以上です。16・17歳の場合は保護者の同意を得ています。</label><p class="sub">生年月日・出生時刻はこの端末だけで計算に使い、保存しません。</p><p id="error" class="error" role="alert"></p><button class="primary">今日の一枚をめくる　✧</button></form>'+btn('back','占い師を選び直す','back'));
 for(const a of ['topic','mood']){const list=document.querySelectorAll('[data-'+a+']');list.forEach(b=>b.onclick=()=>{if(a==='topic')topic=b.dataset.topic;else feeling=b.dataset.mood;list.forEach(x=>x.setAttribute('aria-pressed',x===b))})}
 const capture=()=>{birth=[$('y').value,$('m').value.padStart(2,'0'),$('d').value.padStart(2,'0')].join('-');time=$('clock').value;agreed=$('agree').checked};
 bind('back',()=>{capture();home()});
 $('details').onsubmit=e=>{e.preventDefault();capture();let r=F.computeReading({birth,time});const now=F.jstToday();if(!r){$('error').textContent='カレンダーにある日付を選んでください。';return}
 if(+birth.replaceAll('-','')>+now.key.replaceAll('-','')-160000){$('error').textContent='16歳のお誕生日からご利用いただけます。';return}
 const t=interpret(r,guide,topic,feeling),card=r.today.card;
 current={g:guide,topic,feeling,date:now.key,card:card.n,word:card.w,sign:r.sun.sign||r.sun.candidates.join(' または '),stem:r.stem.k+'・'+r.stem.img,...t};result(current,false)}
}
function entries(){try{const all=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(all)?all.filter(a=>a&&Object.hasOwn(guides,a.g)&&Object.hasOwn(themes,a.topic)&&Object.hasOwn(moods,a.feeling)&&F.TAROT.some(c=>c.n===a.card)&&typeof a.date==='string'&&typeof a.action==='string'):[]}catch{return []}}
function store(list){try{if(list.length)localStorage.setItem(key,JSON.stringify(list));else localStorage.removeItem(key);return true}catch{return false}}
function result(a,saved){
 const i=F.TAROT.findIndex(c=>c.n===a.card),e=safe;
 const parts={yoru:['日干　'+a.stem,a.stemText],shion:['太陽星座　'+a.sign,a.signText],asahi:['今日の一枚　'+a.card,a.cardText]};
 const order=[a.g,...Object.keys(guides).filter(k=>k!==a.g)];
 go('result','<div class="center"><p class="eyebrow">'+e(a.date)+'　／　'+themes[a.topic]+'</p><h1>'+moods[a.feeling]+'あなたへ</h1><div class="tarot reveal"><div><small>✧　'+nums[i]+'　✧</small><span class="symbol" aria-hidden="true">'+icons[i]+'</span><b>'+e(a.card)+'</b></div></div><p>'+e(a.word)+'</p></div><div class="panel">'+profile(a.g,'今日の鑑定書')+'<p>'+e(a.opening)+'</p><p>'+e(a.insight)+'</p>'+order.map(k=>'<h3>'+e(parts[k][0])+'</h3><p>'+e(parts[k][1])+'</p>').join('')+'</div><div class="note"><h3>今日できそうなこと</h3><p>'+e(a.action)+'</p><p>'+e(a.question)+'</p></div><div id="msg" role="status"></div>'+(saved?btn('toBook','ノートに戻る')+btn('del','この鑑定書を削除','back'):btn('save','鑑定ノートに保存する')+btn('edit','気持ちやテーマを変えて占う','secondary'))+btn('again','最初に戻る','back'));
 bind('again',reset);
 if(saved){bind('toBook',book);bind('del',()=>{if(confirm('この鑑定書を端末から削除しますか？')){if(store(entries().filter(x=>JSON.stringify(x)!==JSON.stringify(a))))book();else $('msg').textContent='削除できませんでした。'}})}
 else{bind('edit',form);bind('save',()=>{let list=entries();if(!list.some(x=>JSON.stringify(x)===JSON.stringify(a)))list.unshift(a);if(!store(list)){$('msg').textContent='このブラウザでは保存できません。画面を撮影して残してください。';return}$('msg').textContent='この端末に保存しました。';$('save').textContent='鑑定ノートを開く';bind('save',book)})}
}
function book(){if(view==='form'){birth=[$('y').value,$('m').value.padStart(2,'0'),$('d').value.padStart(2,'0')].join('-');time=$('clock').value;agreed=$('agree').checked}let list=entries();let prev=view,old=current;
 go('book','<h1>鑑定ノート</h1><p class="sub">このブラウザに保存した鑑定書　'+list.length+'件</p>'+(list.length?list.map((a,i)=>'<button class="entry" data-i="'+i+'">'+pic(a.g)+'<span><small>'+safe(a.date)+' ・ '+guides[a.g][0]+'</small><b>'+themes[a.topic]+'　／　'+safe(a.card)+'</b>'+moods[a.feeling]+'</span>›</button>').join(''):'<div class="panel">まだ鑑定書はありません。鑑定の最後に「鑑定ノートに保存する」を押すと、ここから読み返せます。</div>')+btn('return','占いに戻る','secondary'));
 document.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>result(list[+b.dataset.i],true));bind('return',()=>prev==='result'&&old?result(old,false):prev==='form'?form():home())}
home();
if((location.protocol==='https:'||location.hostname==='localhost')&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});