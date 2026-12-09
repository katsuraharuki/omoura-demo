'use strict';
// 受付を始める時に true にする。それまでは手元（localhost）で ?order を付けた時だけ申込欄が出る
const ORDER_OPEN = false;
const STEMS = '甲乙丙丁戊己庚辛壬癸';
// 日干（ユリウス日から）と、2027年の干「丁」との関係（通変星）。鑑定書の作成画面と同じ計算
function dayStem(y, m, d) {
  const a = Math.floor((14 - m) / 12), Y = y + 4800 - a, M = m + 12 * a - 3;
  const jdn = d + Math.floor((153 * M + 2) / 5) + 365 * Y + Math.floor(Y / 4) - Math.floor(Y / 100) + Math.floor(Y / 400) - 32045;
  return (jdn + 9) % 10;
}
function tsuhen(day, other) {
  const rel = (Math.floor(other / 2) - Math.floor(day / 2) + 5) % 5, same = day % 2 === other % 2;
  return [['比肩', '劫財'], ['食神', '傷官'], ['偏財', '正財'], ['偏官', '正官'], ['偏印', '印綬']][rel][same ? 0 : 1];
}
// 年のテーマ, 恋愛, 仕事, お金, 人間関係（監修前の仮の文章）
const YEAR = {
  比肩: ['自分の歩幅を、信じる。', '無理に話を合わせず、今好きなことを一つ伝えてみて。', '人のやり方より、自分で決めた目標を一つ持つ。', '人の持ち物より、自分が満足する使い方を。', '比べる時間を減らすと、付き合いが楽になる。'],
  劫財: ['一緒だから、見える景色。', '二人の時間と仲間との時間、どちらも言葉にして大切に。', '抱え込んでいる仕事は、一つ人に頼んでみる。', '付き合いに使う額は、先に決めておく。', '安請け合いをせず、心地よい距離を選ぶ。'],
  食神: ['日常の喜びを、育てる。', '特別な演出より、一緒にほっとできる時間を。', '楽しめる工夫を一つ足すと、続きやすい。', '満足が長く残った出費を覚えておく。', '嬉しかったことを分け合うと、輪が広がる。'],
  傷官: ['あなたの感性を、かたちに。', '責める言葉を「私はこう感じた」に変えて伝える。', '気づいた改善点は、まずメモと小さな試作に。', 'こだわりの買い物は、一晩置いてから。', '鋭い一言の前に、一呼吸。'],
  偏財: ['出会いに、心をひらく。', '待つより、軽く声をかける方が流れに合う。', '普段の外の人と話すと、きっかけが見つかる。', '気前よく使う時も、上限は先に。', '相手が楽しそうに話したことを覚えておく。'],
  正財: ['小さな積み重ねを、宝物に。', '小さな「ありがとう」を具体的に伝える。', '忙しい日にもできる形で、一つ続ける。', '固定費を一つ見直すのに向く年。', '約束を守ることが、そのまま信頼になる。'],
  偏官: ['勇気に、やさしい余白を。', '誘う時は、相手が気軽に選べる一言を添える。', '迷っていた挑戦は、小さな一歩から。', '急ぎの買い物は、今日必要かを問い直す。', '勢いで決めず、相手の歩幅も見る。'],
  正官: ['誠実さを、自分にも。', '正しい答えより、心地よかった場面を話題に。', '引き受ける役割を絞ると、評価につながる。', '支払いの予定を一つずつ確認する。', '合わせすぎず、自分の希望も伝える。'],
  偏印: ['寄り道から、新しい私へ。', '相手の好きなものを、一つ聞いてみる。', '気になる分野を小さく試すのに向く年。', '道具をそろえる前に、手元の物で試す。', '違いを面白がれる相手が見つかる。'],
  印綬: ['学びを、ぬくもりに変える。', '一人で整理しすぎず、小さな希望を伝える。', '教わる、調べる時間が後で効く。', '申し込む前に、手元の教材を開く。', '相談できる人を頼っていい。']
};
const TOPICS = ['恋愛', '仕事', 'お金', '人間関係'];
// name, role, hello, ask, look, reveal, topic, after, bye
const GUIDES = {
  yoru: ['ヨル', '同い年 ／ そっと言葉にする', '来てくれてありがとう。今日は、あなたの2027年を一緒に見てみようか。', '生まれた日、教えてくれる？', 'ありがとう。ちょっと待ってね…', '見えたよ。2027年のあなたは、こんな年。', 'いちばん気になるのは、どのこと？', 'これは、すぐに全部やらなくて大丈夫。心に置いておくだけでいいよ。', '話したくなったら、また来てね。'],
  shion: ['シオン', '年上 ／ 冷静に整理する', '来てくれてありがとう。2027年を、落ち着いて整理してみましょう。', '生年月日を教えていただけますか。', '確認しますね。少々お待ちください。', '出ました。来年の軸はこちらです。', 'どのことから整理しましょうか。', 'まずは一つ、予定に書けることを決めると進みやすいですよ。', 'また整理したくなったら、いつでもどうぞ。'],
  asahi: ['アサヒ', '年下 ／ まっすぐ応援する', '来てくれてありがと！2027年、一緒にのぞいてみよ！', '誕生日おしえて！', 'おっけー、見てみるね…！', '出たよ！来年はこんな感じ！', 'いちばん知りたいの、どれ？', 'いいじゃん。まず一個だけ、やってみよ！', 'また聞きに来てね、応援してる！'],
  sumire: ['スミレ', '頼れるお姉さん ／ 自分の希望を守る', 'いらっしゃい。来年のあなたの話、聞かせて。', 'まず、誕生日を教えてくれる？', 'うん、見てみるね。', '出たわよ。来年のあなたはこう。', '気になっているのはどれ？', '相手に合わせる前に、あなたがどうしたいかを大事にね。', 'いつでも話しに来て。'],
  hina: ['ヒナ', '明るい妹タイプ ／ 小さな楽しみを拾う', 'わーい、来てくれた！2027年を見てみよ！', 'お誕生日、いつ？', 'えっとね、えっとね…', 'じゃーん！来年はこんな年だよ！', 'どれのお話がいい？', 'ちいさいのからでいいよ。ひとつできたら、はなまる！', 'またね！いいことあったら教えてね。'],
  kai: ['カイ', '現実派の作戦参謀', 'よく来たな。2027年の作戦を立てよう。', '生年月日を頼む。', '計算する。少し待ってくれ。', '出た。来年の方針はこれだ。', 'どの作戦から立てる？', '次の1週間で動けることに落とそう。それで十分だ。', '作戦を直したくなったら、また来い。'],
  nagi: ['ナギ', '思い出をひもとく', 'ようこそ。これまでを少し思い出しながら、2027年を見てみましょう。', '生まれた日を聞かせてください。', 'そうですか…。少し、ひもといてみますね。', '見えてきました。次の一年は、こんな色です。', '今、胸に残っているのはどのことでしょう。', '前にうまくいった時のことを、一つ思い出してみてください。', 'また、続きを聞かせてください。']
};
const $ = id => document.getElementById(id);
const open = ORDER_OPEN || (location.hostname === 'localhost' && new URLSearchParams(location.search).has('order'));
const wanted = new URLSearchParams(location.search).get('character');
let id = Object.hasOwn(GUIDES, wanted) ? wanted : 'yoru', birth = '', star = '', turn = 0;
const yearsAgo = n => { const d = new Date(); d.setFullYear(d.getFullYear() - n); return d.toLocaleDateString('sv-SE'); };
$('birth').max = yearsAgo(0);
const line = i => GUIDES[id][i];
const make = (tag, text, cls) => Object.assign(document.createElement(tag), { textContent: text, className: cls || '' });

// 順番に、少し間を置いて話す。途中で占い師を替えたら、前の会話は止める
function say(items, then) {
  const mine = turn;
  $('birth-form').hidden = $('chips').hidden = true;
  const next = () => {
    if (mine !== turn) return;
    const item = items.shift();
    if (!item) { then(); return; }
    const li = document.createElement('li');
    if (typeof item === 'string') li.textContent = item;
    else {
      li.className = 'card';
      li.append(make('small', item[0]), make('b', item[1]));
      if (item[2]) li.append(make('p', item[2]));
      if (item[3]) {
        const details = make('details', '', 'year-method');
        details.append(make('summary', '占いの見方'), make('p', item[3]));
        li.append(details);
      }
    }
    $('thread').append(li);
    if (birth) li.scrollIntoView({ block: 'nearest' });
    setTimeout(next, 600);
  };
  next();
}
const you = text => $('thread').append(make('li', text, 'you'));
function chips(list) {
  $('chips').replaceChildren(...list.map(([label, run]) => { const b = make('button', label); b.type = 'button'; b.onclick = run; return b; }));
  $('chips').hidden = false;
}
const askTopic = () => chips(TOPICS.map((t, i) => [t, () => {
  you(t);
  say([['2027年の' + t, YEAR[star][i + 1]], line(7)], () => {
    $('offer').hidden = !open;
    chips([['ほかのことも聞く', () => { you('ほかのことも聞く'); say([line(6)], askTopic); }], ['今日はここまで', () => { you('今日はここまで'); say([line(8)], () => {}); }]]);
  });
}]));

function start(key) {
  id = key; turn++; birth = star = '';
  $('year-profile').dataset.id = id;
  $('face').src = 'img/' + id + '.jpg';
  $('guide-name').textContent = line(0);
  $('guide-role').textContent = line(1);
  $('thread').replaceChildren();
  $('birth-form').reset();
  $('year-error').textContent = '';
  $('offer').hidden = $('order-done').hidden = true;
  for (const b of $('cast').children) b.setAttribute('aria-pressed', String(b.dataset.id === id));
  say([line(2), line(3)], () => { $('birth-form').hidden = false; });
}

$('birth-form').onsubmit = e => {
  e.preventDefault();
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec($('birth').value);
  const error = !m ? '生年月日を入れてください。' : $('birth').value > yearsAgo(16) ? '16歳のお誕生日からご利用いただけます。' : '';
  $('year-error').textContent = error;
  if (error) return;
  birth = $('birth').value;
  star = tsuhen(dayStem(+m[1], +m[2], +m[3]), STEMS.indexOf('丁'));
  you(`${+m[1]}年${+m[2]}月${+m[3]}日`);
  say([line(4), line(5), ['2027年のテーマ', YEAR[star][0], '', '四柱推命で見る2027年（2月4日〜）：' + star], line(6)], askTopic);
};

$('order-form').onsubmit = e => {
  e.preventDefault();
  if (birth > yearsAgo(18)) { $('order-done').hidden = false; $('order-text').value = ''; $('copied').textContent = '鑑定書のお申し込みは18歳以上の方に限っています。'; return; }
  const oneLine = s => s.trim().replace(/\s*\n\s*/g, ' ');
  $('order-text').value = ['【おもウラ 2027年の鑑定書 申込】', 'お名前：' + oneLine($('name').value), '生年月日：' + birth, 'テーマ：' + $('topic').value, '相談：' + oneLine($('question').value)].join('\n');
  $('copied').textContent = '';
  $('order-done').hidden = false;
  $('order-done').scrollIntoView();
};

$('copy').onclick = () => navigator.clipboard.writeText($('order-text').value).then(
  () => { $('copied').textContent = 'コピーしました。'; },
  () => { $('order-text').select(); $('copied').textContent = '長押しでコピーしてください。'; }
);

for (const key of Object.keys(GUIDES)) {
  const b = make('button', GUIDES[key][0]);
  b.type = 'button'; b.dataset.id = key; b.onclick = () => start(key);
  $('cast').append(b);
}
start(id);
