'use strict';
{
 const by=id=>document.getElementById(id);
 const today=F.jstToday().key;
 const dates=[by('self-date'),by('other-date')];
 const advice={
   first:['きっかけがないと、話しかけるだけでも緊張しますよね。まずは相手のことを一つ知るだけで十分です。','共通の話題を一つ選んで、「この前話してた○○、どんなところが好き？」と聞く。返事にある言葉を一つ拾って続けてみて。'],
   closer:['距離を縮めたいと思うほど、次の誘い方に迷いますよね。相手にも選べる余白を残しましょう。','前に盛り上がった話から、「今度○○、よかったら一緒に行かない？」。断られたら理由を聞き出そうとせず、そこで引いて大丈夫。'],
   unsure:['返事の短さや間隔だけでは、本音は分からないもの。まず「見えた事実」と「自分の想像」を切り分けましょう。','まだ返事を待っているなら追いメッセージはせず、次に会ったときは普段どおりに。相手から会話を続ける様子があるかを見て。']
 };
 for(const date of dates)date.max=today;
 by('match-form').addEventListener('input',()=>{by('match-result').hidden=true;by('match-error').textContent=''});
 by('match-form').addEventListener('submit',e=>{
   e.preventDefault();
   const [self,other]=dates.map(d=>d.value?F.computeReading({birth:d.value}):null);
   const result=by('match-result');
   result.hidden=true;
   if(!self||(dates[1].value&&!other)){by('match-error').textContent='生年月日を確認してください。';return}
   let prompt='相手の誕生日は入力せず、今の距離感から考えます。';
   if(other){
     const names=r=>r.sun.boundary?r.sun.candidates.join('／'):r.sun.sign;
     const pairs=[names(self),names(other)];
     const same=!self.sun.boundary&&!other.sun.boundary&&self.sun.element===other.sun.element;
     const hint=self.sun.boundary||other.sun.boundary?'星座の切り替わりに近いため、星座を一つに決めずに読みます。':same?'共通点を一つ見つけて、そこから話を広げるのが今日のテーマ。':'お互いの違いを決めつけず、「どうして好き？」と聞いてみるのが今日のテーマ。';
     prompt='あなた：'+pairs[0]+' ／ 相手：'+pairs[1]+'。'+hint;
   }
   by('match-reading').textContent=prompt;
   const [listen,action]=advice[by('situation').value];
   by('match-listen').textContent=listen;
   by('match-action').textContent=action;
   result.hidden=false;
   result.focus();
 });
}
