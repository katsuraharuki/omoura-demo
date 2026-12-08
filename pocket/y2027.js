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
const YEAR = {
  比肩: ['自分の歩幅を、信じる。', '自分で選ぶ感覚が鍵になります。人の進み方に焦る時ほど、納得できる目標を一つ書いてみましょう。'],
  劫財: ['一緒だから、見える景色。', '誰かと力を合わせる場面が鍵になります。抱え込んでいる事があれば、信頼できる人に一つ話してみましょう。'],
  食神: ['日常の喜びを、育てる。', '大きな成果より日々の満足に目を向けて。気分が和らいだ瞬間を一つ書き留めてみましょう。'],
  傷官: ['あなたの感性を、かたちに。', '美しいと感じる物や気になる違いを大切に。思いついたことを短いメモにしましょう。'],
  偏財: ['出会いに、心をひらく。', 'いつもの外側にきっかけがあります。普段話さない身近な人に一つ質問してみましょう。'],
  正財: ['小さな積み重ねを、宝物に。', '一度の大きな変化より積み重ねを。忙しい日にもできる小さな形を一つ決めましょう。'],
  偏官: ['勇気に、やさしい余白を。', '気になっていた事に小さく触れるところから。最初の一歩を一つ決めましょう。'],
  正官: ['誠実さを、自分にも。', '引き受ける前に立ち止まれるよう、今大切にしたい役割を一つ書いてみましょう。'],
  偏印: ['寄り道から、新しい私へ。', '役に立つかをすぐ決めず、興味を持った本や場所を一つ訪ねてみましょう。'],
  印綬: ['学びを、ぬくもりに変える。', '今の自分に役立っている教えを一つ選び、自分の言葉で書き直してみましょう。']
};
const $ = id => document.getElementById(id);
let birth = '';
const open = ORDER_OPEN || (location.hostname === 'localhost' && new URLSearchParams(location.search).has('order'));
const yearsAgo = n => { const d = new Date(); d.setFullYear(d.getFullYear() - n); return d.toLocaleDateString('sv-SE'); };
$('birth').max = yearsAgo(0);

$('year-form').onsubmit = e => {
  e.preventDefault();
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec($('birth').value);
  const error = !m ? '生年月日を入れてください。' : $('birth').value > yearsAgo(16) ? '16歳のお誕生日からご利用いただけます。' : '';
  $('year-error').textContent = error;
  $('year-result').hidden = !!error;
  $('offer').hidden = !!error || !open; // 監修の了承と受付開始までは、申込の枠ごと出さない
  $('order-done').hidden = true;
  if (error) return;
  birth = $('birth').value;
  const star = tsuhen(dayStem(+m[1], +m[2], +m[3]), STEMS.indexOf('丁'));
  $('star').textContent = star;
  [$('theme').textContent, $('overall').textContent] = YEAR[star];
  $('year-result').focus();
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
