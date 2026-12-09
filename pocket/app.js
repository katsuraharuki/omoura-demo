(function () {
  'use strict';
  // 娯楽用の独自指標。占術の吉凶を実証した数値ではありません。
  // 今日の暦日はcomputeReadingの日本時間を使い、端末のタイムゾーンは使わない。
  const elements = ['木', '火', '土', '金', '水'];
  const colors = [
    ['若草色', '#A8C97F'], ['珊瑚色', '#F88379'], ['山吹色', '#F8B500'],
    ['銀色', '#C0C0C0'], ['藍色', '#165E83'], ['藤色', '#A59ACA'],
    ['桜色', '#FEF4F4'], ['空色', '#A0D8EF'], ['琥珀色', '#BF783A'], ['白色', '#FFFFFF']
  ];
  const items = ['小さなノート', 'お気に入りのペン', 'ハンカチ', 'しおり', 'マグカップ', '布のポーチ', '本', '水筒', '丸いキーホルダー', '付せん'];
  const directions = ['北', '北東', '東', '南東', '南', '南西', '西', '北西'];
  const tips = {
    '総合運': [
      '今日やることを一つだけ決め、終わったら休憩を入れてみましょう。',
      '予定の間に十分な余白を一つ作り、自分のペースを守りましょう。',
      'いつもの習慣を一つ丁寧に行い、小さな達成を数えてみましょう。',
      '気になっていた用事を一つ片づけ、空いた時間を楽しみましょう。',
      '試してみたかったことに十分だけ取り組み、今日の一歩を残しましょう。'
    ],
    '仕事運': [
      '取りかかる前に手順を三つ書き出し、最初の一つから進めましょう。',
      '締め切りと優先順位を確認し、今日終える作業を一つに絞りましょう。',
      '一つの作業を二十五分進めてから、仕上がりを見直しましょう。',
      '温めていた案を短いメモにして、相談できる相手に見せてみましょう。',
      '得意な作業から着手し、できた成果を一つわかりやすく共有しましょう。'
    ],
    '金運': [
      '買う前に手元に同じ物がないか確認し、必要な物だけメモしましょう。',
      '今日の買い物リストに優先順位を付け、迷う物は明日もう一度考えましょう。',
      '財布や家計メモを整え、今日使った金額を一度振り返りましょう。',
      '日用品を買う前に価格と使い切れる量を比べ、納得できる物を選びましょう。',
      '決めた予算の中で長く使える物を一つ選び、手入れの方法も確認しましょう。'
    ],
    '恋愛運': [
      '返事を急いで決めず、自分が心地よい距離を一度確かめましょう。',
      '気持ちを伝える前に一呼吸置き、短くやさしい言葉に整えましょう。',
      '身近な人に今日うれしかったことを一つ話し、相手の話も聞いてみましょう。',
      '気になる相手や大切な人に、具体的な感謝を一つ伝えてみましょう。',
      '話したい相手に無理のない誘いを一つ送り、相手の都合も大切にしましょう。'
    ]
  };
  function hash(value) {
    let h = 2166136261;
    for (let i = 0; i < value.length; i++) h = Math.imul(h ^ value.charCodeAt(i), 16777619);
    return h >>> 0;
  }
  window.dailyReading = function (r) {
    if (!r || typeof r.birth !== 'string' || !r.today || typeof r.today.date !== 'string' ||
        !r.stem || !r.today.stem || !r.today.card ||
        !elements.includes(r.stem.el) || !elements.includes(r.today.stem.el) || typeof r.today.card.n !== 'string') {
      throw new TypeError('計算済みの鑑定結果が必要です。');
    }
    const personal = elements.indexOf(r.stem.el);
    const today = elements.indexOf(r.today.stem.el);
    const relation = (today - personal + 5) % 5;
    const seed = r.today.date + '|' + r.birth;
    // 五行の関係と日ごとに引いたカードを加味する。出生時刻や相談内容は用いない。
    const basis = seed + '|' + relation + '|' + r.today.card.n;
    const work = hash(basis + '|work') % 5 + 1;
    const money = hash(basis + '|money') % 5 + 1;
    const love = hash(basis + '|love') % 5 + 1;
    const stars = [Math.round((work + money + love) / 3), work, money, love];
    const scores = ['総合運', '仕事運', '金運', '恋愛運'].map(function (name, i) {
      return {name: name, stars: stars[i], tip: tips[name][stars[i] - 1]};
    });
    const color = colors[(hash(basis + '|color') + personal) % colors.length];
    return {
      scores: scores,
      color: color[0], hex: color[1],
      item: items[hash(basis + '|item') % items.length],
      direction: directions[hash(basis + '|direction') % directions.length]
    };
  };
}());

;
'use strict';
const $=id=>document.getElementById(id), main=$('main'), key='omoura.pocket.1';
const guides={
 sumire:['スミレ','恋と距離感','頼れるお姉さん','好きな人に合わせすぎてない？ あなたの本音にも席を空けてね。'],
 hina:['ヒナ','小さな幸せ','明るい妹','ねえ、今日は何色の気分？ 一緒にいいこと探そっ！'],
 kai:['カイ','仕事とお金','現実派の作戦参謀','次の予定を入れる前に、何に時間を使いたいか考えよう。'],
 nagi:['ナギ','過去とこれから','思い出をひもとく','前にも、こんな気持ちになったことがあるかな。'],
 yoru:['ヨル','四柱推命','そっと寄り添う','言いにくいことは、胸の中に置いたままでいいよ。'],
 shion:['シオン','西洋占星術','冷静に整理する','いくつかの迷いを、星の位置から一緒にほどいていこう。'],
 asahi:['アサヒ','タロット','明るく背中を押す','今日の一枚、めくってみようよ。小さなきっかけが見つかるかも！']
};
const chatEntry=(()=>{try{const setting=window.OMOURA_CHAT_PATH;if(typeof setting!=='string'||!setting)return null;const u=new URL(setting,location.href);return u.origin===location.origin&&/^https?:$/.test(u.protocol)?u:null}catch{return null}})();
const themes={love:'恋愛',work:'仕事・勉強',relation:'人間関係',self:'自分のこと'}, moods={move:'一歩進みたい',wait:'まだ迷ってる',rest:'少し休みたい'};
const icons=['♧','✧','☾','❀','♔','⚿','♡','↗','∞','✴','☸','⚖','◇','✦','◒','♢','ϟ','☆','☽','☀','♬','◎'];
const nums='0 I II III IV V VI VII VIII IX X XI XII XIII XIV XV XVI XVII XVIII XIX XX XXI'.split(' ');
let tarotAgeConfirmed=false;
let guide='yoru',topic='love',feeling='wait',birth='',time='',agreed=false,view='home',current=null;
const safe=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn=(id,t,cls='primary')=>'<button type="button" class="'+cls+'" id="'+id+'">'+t+'</button>';
const pic=g=>'<img class="avatar" alt="" src="img/'+g+'.jpg">';
function go(name,html){view=name;main.className=name==='home'?'wide center':'';main.innerHTML=html;main.focus({preventScroll:true});window.scrollTo(0,0)}
function bind(id,fn){$(id).onclick=fn}
function popup(t,body){$('modal').innerHTML='<h2>'+t+'</h2>'+body;$('dialog').showModal()}
bind('info',()=>popup('使い方とプライバシー','<p>16歳以上の方のための無料の占いです。16・17歳の方は保護者の同意を得てください。</p><p>生年月日と日本時間の今日の日付で、日干・太陽星座・大アルカナの一枚を計算します。同じ誕生日なら、その日のカードは共通です。タロットを引く場合は、生年月日を使わず、大アルカナ22枚から一枚をその場で選びます。星座の切り替わりは近似です。星の数とラッキー情報は誕生日・日付・日干・カードを使った娯楽用の独自指標です。総合運は他の3つの平均を四捨五入します。</p><p>選択式の鑑定は端末内で処理し、鑑定の入力内容を生成AIや運営者に送信しません。AI会話では、同意時に入力した会話と直近のやりとりを返信のためCloudflare Workers AIに送信します。鑑定ノートや生年月日の入力欄とは連携しません。サイトの配信元には通常のアクセス情報が届きます。</p><p>「保存する」を押した場合だけ、日付・選んだ内容・満足度・鑑定結果をこのブラウザの鑑定ノートに残します。生年月日と出生時刻は保存しません。共有端末では保存をお控えください。履歴は個別に削除できます。</p><p>ホーム画面に追加するには、SafariやChromeで開き、共有またはメニューから「ホーム画面に追加」を選んでください。</p>'));
function reset(){birth=time='';agreed=false;current=null;home()}
bind('home',reset);bind('book',book);
const firstGuideLabels={"yoru":"そっと話を聞く","shion":"冷静に整理する","asahi":"背中を押す","sumire":"自分の希望を守る","hina":"楽しみを見つける","kai":"現実的に考える","nagi":"過去を振り返る"};
function home(){
 go('home',`<section class="wave-section" aria-labelledby="wave-heading"><div class="year-wave"><div class="wave-top"><span class="wave-tag">2027 年の占い</span><span class="wave-sample">見本</span></div><h1 id="wave-heading">来年、どんな波が来る？</h1><img src="./year-wave.svg" alt="波の見本。総合運は太い紫、恋愛運は点線、仕事運は破線で表示。" width="460" height="148"><div class="wave-key" aria-hidden="true"><span>総合</span><span>恋愛</span><span>仕事</span></div><p class="wave-note">曲線はイメージ。あなたの結果ではありません。</p><a class="wave-cta" id="y27" href="./y2027.html">自分の2027年を占う <span aria-hidden="true">→</span></a><small id="year-guide"></small></div></section><section class="entry-hero" aria-labelledby="first-question"><div class="entry-art"><svg viewBox="0 0 360 166" aria-hidden="true" focusable="false"><defs><radialGradient id="om-halo"><stop stop-color="#ab6497" stop-opacity=".8"/><stop offset="1" stop-color="#ab6497" stop-opacity="0"/></radialGradient></defs><ellipse cx="188" cy="85" rx="162" ry="83" fill="url(#om-halo)"/><g fill="none" stroke="#e7a8b9" opacity=".35"><circle cx="233" cy="69" r="48"/><circle cx="233" cy="69" r="59"/></g><path d="M244 39c-19 7-24 27-10 39 7 6 16 7 25 3-9 16-31 17-44 4-16-18-2-45 29-46Z" fill="#ffd0a8"/><path d="M91 35l3 9 9 3-9 3-3 9-3-9-9-3 9-3zm199 67 2 6 6 2-6 2-2 6-2-6-6-2 6-2zm-96-79 2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffd0a8"/><g transform="translate(106 29) rotate(-13 40 62)"><rect x="4" y="7" width="81" height="123" rx="14" fill="#211629"/><rect width="81" height="123" rx="14" fill="#573a60" stroke="#f3b9b3" stroke-width="1.5"/><rect x="6" y="6" width="69" height="111" rx="9" fill="none" stroke="#f4c0db" opacity=".4"/><path d="M33 12h15" stroke="#eac8df" stroke-linecap="round"/><path d="M22 42h39a8 8 0 0 1 8 8v7a8 8 0 0 1-8 8h-7v8l-10-8H22a8 8 0 0 1-8-8v-7a8 8 0 0 1 8-8Z" fill="#ffd2b5"/><path d="M26 53h30" stroke="#8f586e" stroke-width="2" stroke-linecap="round"/><rect x="11" y="84" width="49" height="16" rx="8" fill="#a279a4"/><path d="M18 92h3m4 0h3m4 0h3" stroke="#fff0ec" stroke-width="2" stroke-linecap="round"/></g><g transform="translate(214 111) rotate(13)"><rect width="34" height="47" rx="5" fill="#4e3558" stroke="#eeb7a7"/><path d="M17 9l3 10 8 4-8 4-3 10-3-10-8-4 8-4z" fill="#ffcfab"/></g></svg></div><div class="entry-copy"><p class="entry-kicker">恋の迷いに、タロットを一枚。</p><h2 id="first-question">このLINE、<br>送る？ もう少し待つ？</h2><p class="entry-deck">気になる人との次の一歩に、<br>違う角度から考えるヒントを。</p><button class="primary entry-cta" type="button" id="first-tarot">恋のタロットを引く <span aria-hidden="true">→</span></button><p class="entry-meta">無料 ・ 登録／誕生日入力なし</p></div></section>
<div class="entry-routes" aria-label="ほかの占い"><a class="entry-route" href="./compatibility.html"><span class="route-icon" aria-hidden="true">♡</span><span><strong>あの人との相性は？</strong><small>ふたりの相性占い</small></span><span aria-hidden="true">›</span></a></div>
<section class="entry-cast-head" aria-labelledby="cast-heading"><p class="eyebrow">✧　${F.jstToday().key.replaceAll('-',' . ')}　✧</p><h2 id="cast-heading">今日の運勢を、7人と。</h2><p class="sub">気分に合う占い師を選ぶ</p></section>`+'<div class="cast">'+Object.entries(guides).map(([g,[name,art,role]])=>'<button class="portrait" data-guide="'+g+'" aria-label="'+name+'、'+role+'" aria-pressed="'+(g===guide)+'"><img alt="" src="img/'+g+'.jpg"><b>'+name+'</b><small>'+firstGuideLabels[g]+'</small></button>').join('')+'</div><div id="line" aria-live="polite"></div><button type="button" class="back" id="guide-sound">この占い師の音を聴く</button><span aria-live="polite" id="sound-status"></span>'+btn('start','')+(chatEntry?' <a id="chat-entry" class="back"></a>':'')+'<p class="sub">無料・登録不要　／　選択式の占い</p>');
 function pick(g){guide=g;document.querySelectorAll('[data-guide]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.guide===g));let [n,a,r,q]=guides[g];$('line').innerHTML='<p class="eyebrow">'+r+'、'+n+'</p><p class="quote">「'+q+'」</p>';$('start').textContent=n+'に占ってもらう　→';$('y27').href='./y2027.html?character='+g;$('year-guide').textContent=n+'に2027年を見てもらう';if(chatEntry){const u=new URL(chatEntry);u.searchParams.set('character',g);$('chat-entry').textContent=n+'とAIで話す';$('chat-entry').href=u.href}}
 document.querySelectorAll('[data-guide]').forEach(b=>b.onclick=()=>pick(b.dataset.guide));pick(guide);bind('start',form);bind('first-tarot',()=>{topic='love';feeling='wait';tarotForm()});bind('guide-sound',async()=>{const ok=await window.playOmouraGuideSound(guide);const s=$('sound-status');if(s)s.textContent=ok?'':' この環境では音を再生できません。'})
}
function profile(g,line){return '<div class="profile">'+pic(g)+'<div><small>'+guides[g][0]+'　／　'+guides[g][1]+'</small><h2>'+line+'</h2></div></div>'}
function select(id,label,from,to,v){let out='<select id="'+id+'" aria-label="'+label+'" required><option value="">'+label+'</option>';for(let j=from;from>to?j>=to:j<=to;j+=from>to?-1:1)out+='<option value="'+j+'" '+(j===+v?'selected':'')+'>'+j+label+'</option>';return out+'</select>'}
function choices(dict,sel,attr){return '<div class="options">'+Object.entries(dict).map(([v,t])=>'<button type="button" class="opt" data-'+attr+'="'+v+'" aria-pressed="'+(sel===v)+'">'+t+'</button>').join('')+'</div>'}
function bindChoices(){
 for(const attr of ['topic','mood']){
  const buttons=document.querySelectorAll('[data-'+attr+']');
  buttons.forEach(button=>button.onclick=()=>{
   if(attr==='topic')topic=button.dataset.topic;else feeling=button.dataset.mood;
   buttons.forEach(option=>option.setAttribute('aria-pressed',option===button));
  });
 }
}
function tarotForm(){
 go('tarotForm',profile('asahi','タロットで何を占う？')+
  '<form id="tarot-form"><p class="label">気になること</p>'+choices(themes,topic,'topic')+
  '<p class="label">今の気持ち</p>'+choices(moods,feeling,'mood')+
  '<label class="check"><input type="checkbox" required '+(tarotAgeConfirmed?'checked':'')+'>16歳以上です。16・17歳の場合は保護者の同意を得ています。</label>'+
  '<button class="primary">シャッフルする</button></form>'+btn('back','ホームに戻る','back'));
 bindChoices();
 bind('back',home);
 $('tarot-form').onsubmit=event=>{
  event.preventDefault();
  tarotAgeConfirmed=true;
  shuffleTarot();
 };
}
function shuffleTarot(){
 go('shuffle','<div class="center"><p class="eyebrow">'+themes[topic]+'</p><h1>タイミングを決めて、一枚</h1>'+
  '<div class="tarot-stack" aria-hidden="true"><span>✦</span><span>✦</span><span>✦</span></div>'+
  '<p>好きなタイミングでカードを引いてね。</p></div>'+
  btn('stop-tarot','止めてカードを引く')+btn('back','相談内容に戻る','back'));
 bind('back',tarotForm);
 bind('stop-tarot',()=>{
  const card=F.TAROT[Math.floor(Math.random()*F.TAROT.length)];
  current={
   kind:'tarot',g:'asahi',topic,feeling,date:F.jstToday().key,card:card.n,word:card.w,
   ...interpretDraw(card,topic,feeling)
  };
  result(current,false);
 });
}
function form(){
 const [y,m,d]=birth.split('-');
 go('form',profile(guide,'何を占おうか？')+'<form id="details"><div class="label">生年月日</div><div class="row">'+select('y','年',F.jstToday().y-16,1920,y)+select('m','月',1,12,m)+select('d','日',1,31,d)+'</div><details '+(time?'open':'')+'><summary>生まれた時刻も入れる（任意・日本時間）</summary><input type="time" aria-label="出生時刻" id="clock" value="'+time+'"></details><p class="label">気になること</p>'+choices(themes,topic,'topic')+'<p class="label">今の気持ち</p>'+choices(moods,feeling,'mood')+'<label class="check"><input id="agree" type="checkbox" required '+(agreed?'checked':'')+'>16歳以上です。16・17歳の場合は保護者の同意を得ています。</label><p class="sub">生年月日・出生時刻はこの端末だけで計算に使い、保存しません。</p><p id="error" class="error" role="alert"></p><button class="primary">今日の運勢を見る　✧</button></form>'+btn('back','占い師を選び直す','back'));
 bindChoices();
 const capture=()=>{birth=[$('y').value,$('m').value.padStart(2,'0'),$('d').value.padStart(2,'0')].join('-');time=$('clock').value;agreed=$('agree').checked};
 bind('back',()=>{capture();home()});
 $('details').onsubmit=e=>{e.preventDefault();capture();let r=F.computeReading({birth,time});const now=F.jstToday();if(!r){$('error').textContent='カレンダーにある日付を選んでください。';return}
 if(+birth.replaceAll('-','')>+now.key.replaceAll('-','')-160000){$('error').textContent='16歳のお誕生日からご利用いただけます。';return}
 const t=interpret(r,guide,topic,feeling),card=r.today.card;
 current={daily:dailyReading(r),g:guide,topic,feeling,date:now.key,card:card.n,word:card.w,sign:r.sun.sign||r.sun.candidates.join(' または '),stem:r.stem.k+'・'+r.stem.img,...t};result(current,false)}
}
function entries(){try{const all=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(all)?all.filter(a=>a&&Object.hasOwn(guides,a.g)&&Object.hasOwn(themes,a.topic)&&Object.hasOwn(moods,a.feeling)&&F.TAROT.some(c=>c.n===a.card)&&typeof a.date==='string'&&typeof a.action==='string'):[]}catch{return []}}
function store(list){try{if(list.length)localStorage.setItem(key,JSON.stringify(list));else localStorage.removeItem(key);return true}catch{return false}}
function overview(d){
 if(!d||!Array.isArray(d.scores)||d.scores.length!==4||!d.scores.every(s=>Number.isInteger(s?.stars)&&s.stars>=1&&s.stars<=5))return '';
 const color=/^#[0-9a-f]{6}$/i.test(d.hex)?d.hex:'transparent';
 return '<section class="summary"><div class="scores">'+d.scores.map(s=>'<details><summary><span>'+safe(s.name)+'</span><b aria-label="5段階の'+s.stars+'"><span aria-hidden="true">'+'★'.repeat(s.stars)+'<i>'+'☆'.repeat(5-s.stars)+'</i></span></b></summary><p>'+safe(s.tip)+'</p></details>').join('')+'</div><p class="sub center">星をタップすると、運勢ごとのヒントが開きます</p><div class="lucky">'+[['カラー','<i style="background:'+color+'"></i>'+safe(d.color)],['アイテム',safe(d.item)],['方角',safe(d.direction)]].map(([k,v])=>'<div><small>ラッキー'+k+'</small><strong>'+v+'</strong></div>').join('')+'</div><p class="sub center">星とラッキー情報は娯楽用の独自指標です</p></section>'
}
function rating(a){
 return '<div class="center feedback"><h3>今日の鑑定の満足度は？</h3><div class="rate">'+[1,2,3,4,5].map(n=>'<button data-rate="'+n+'" aria-pressed="'+(a.rating===n)+'" aria-label="満足度 '+n+' / 5">★</button>').join('')+'</div><div id="rated" aria-live="polite"></div><small>任意です。鑑定書と一緒にこの端末だけに保存できます。</small></div>'
}
function result(a,saved){
 const i=F.TAROT.findIndex(c=>c.n===a.card),e=safe;
 const drawn=a.kind==='tarot';
 const parts={yoru:['日干　'+a.stem,a.stemText],shion:['太陽星座　'+a.sign,a.signText],asahi:['今日の一枚　'+a.card,a.cardText]};
 const first=({sumire:'shion',hina:'asahi',kai:'yoru',nagi:'asahi'})[a.g]||a.g;
 const order=[first,...Object.keys(parts).filter(k=>k!==first)];
 const label=guides[a.g][0];
 const tarotAnswer='<section class="panel"><h3>カードの意味</h3><p>'+e(a.cardText)+'</p>'+
  '<h3>'+themes[a.topic]+'への答え</h3><p id="tarot-answer">'+e(a.action)+'</p><p>'+e(a.question)+'</p></section>';

 const extra=a.more?'<div class="speech">'+pic(a.g)+'<div><small>'+label+'より</small><p>'+e(a.opening)+'</p></div></div><details id="deep"><summary>'+({yoru:'自分のために使える力は？',shion:'迷いを整理するには？',asahi:'明日のためにできることは？',sumire:'大切な人と、無理なく付き合うには？',hina:'今日のお楽しみ、見つけてみる？',kai:'時間の使い方を見直すなら？',nagi:'あの日から、明日に持っていくものは？'})[a.g]+'<span>詳しく読む　＋</span></summary><p>'+e(a.more)+'</p><p>'+e(a.insight)+'</p></details>':'';
 go('result','<div class="center"><p class="eyebrow">'+e(a.date)+'　／　'+themes[a.topic]+'</p><h1>'+(drawn?'タロットの一枚':a.daily?'今日の運勢':moods[a.feeling]+'あなたへ')+'</h1></div>'+overview(a.daily)+extra+'<div class="center"><div class="tarot reveal"><div><small>✧　'+nums[i]+'　✧</small><span class="symbol" aria-hidden="true">'+icons[i]+'</span><b>'+e(a.card)+'</b></div></div><p>'+e(a.word)+'</p></div>'+(drawn?tarotAnswer:'<div class="panel">'+profile(a.g,'今日の鑑定書')+(a.more?'<p>'+moods[a.feeling]+'あなたへ</p>':'<p>'+e(a.opening)+'</p><p>'+e(a.insight)+'</p>')+order.map(k=>'<h3>'+e(parts[k][0])+'</h3><p>'+e(parts[k][1])+'</p>').join('')+'</div><div class="note"><h3>今日できそうなこと</h3><p>'+e(a.action)+'</p><p>'+e(a.question)+'</p></div>')+(saved?(a.rating?'<p class="center">満足度　'+safe(a.rating)+' / 5</p>':''):rating(a))+'<div id="msg" role="status"></div>'+(saved?btn('toBook','ノートに戻る')+btn('del','この鑑定書を削除','back'):btn('save','鑑定ノートに保存する')+btn('edit','気持ちやテーマを変えて占う','secondary'))+btn('again','最初に戻る','back'));
 bind('again',reset);
 if(!saved){
 const paint=()=>{document.querySelectorAll('[data-rate]').forEach(b=>{b.classList.toggle('on',+b.dataset.rate<=a.rating);b.setAttribute('aria-pressed',+b.dataset.rate===a.rating)});$('rated').textContent=a.rating?'満足度 '+a.rating+' / 5　（もう一度押すと解除）':'1 低い　〜　5 高い'};
 document.querySelectorAll('[data-rate]').forEach(b=>b.onclick=()=>{if(a.rating===+b.dataset.rate)delete a.rating;else a.rating=+b.dataset.rate;paint()});paint()
 }
 if(saved){bind('toBook',book);bind('del',()=>{if(confirm('この鑑定書を端末から削除しますか？')){if(store(entries().filter(x=>JSON.stringify(x)!==JSON.stringify(a))))book();else $('msg').textContent='削除できませんでした。'}})}
 else{bind('edit',drawn?tarotForm:form);bind('save',()=>{let list=entries();const same=x=>JSON.stringify({...x,rating:null})===JSON.stringify({...a,rating:null});list=[a,...list.filter(x=>!same(x))];if(!store(list)){$('msg').textContent='このブラウザでは保存できません。画面を撮影して残してください。';return}$('msg').textContent='この端末に保存しました。';document.querySelectorAll('[data-rate]').forEach(b=>b.disabled=true);$('rated').textContent=a.rating?'満足度 '+a.rating+' / 5':'';$('save').textContent='鑑定ノートを開く';bind('save',book)})}
}
function book(){if(view==='form'){birth=[$('y').value,$('m').value.padStart(2,'0'),$('d').value.padStart(2,'0')].join('-');time=$('clock').value;agreed=$('agree').checked}let list=entries();let prev=view,old=current;
 go('book','<h1>鑑定ノート</h1><p class="sub">このブラウザに保存した鑑定書　'+list.length+'件</p>'+(list.length?list.map((a,i)=>'<button class="entry" data-i="'+i+'">'+pic(a.g)+'<span><small>'+safe(a.date)+' ・ '+guides[a.g][0]+'</small><b>'+themes[a.topic]+'　／　'+safe(a.card)+'</b>'+moods[a.feeling]+'</span>›</button>').join(''):'<div class="panel">まだ鑑定書はありません。鑑定の最後に「鑑定ノートに保存する」を押すと、ここから読み返せます。</div>')+btn('return','占いに戻る','secondary'));
 document.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>result(list[+b.dataset.i],true));bind('return',()=>prev==='result'&&old?result(old,false):prev==='form'?form():prev==='tarotForm'?tarotForm():prev==='shuffle'?shuffleTarot():home())}
home();
if((location.protocol==='https:'||location.hostname==='localhost')&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{});