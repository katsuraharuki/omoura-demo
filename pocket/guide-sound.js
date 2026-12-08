'use strict';
window.playOmouraGuideSound=(()=>{
 const scores={yoru:[60,64,67],shion:[64,67,71],asahi:[67,72,76],sumire:[65,69,72],hina:[72,76,79],kai:[48,55,60],nagi:[62,65,69]};
 let context;
 return async id=>{
   const Audio=window.AudioContext||window.webkitAudioContext;
   if(!Audio||!Object.hasOwn(scores,id))return false;
   try {
     context??=new Audio();
     await context.resume();
     scores[id].forEach((note,i)=>{
       const tone=context.createOscillator(), volume=context.createGain(),start=context.currentTime+i*.11;
       tone.type='sine';tone.frequency.value=440*2**((note-69)/12);
       volume.gain.setValueAtTime(0,start);volume.gain.linearRampToValueAtTime(.045,start+.04);
       volume.gain.exponentialRampToValueAtTime(.0001,start+.3);
       tone.connect(volume).connect(context.destination);tone.start(start);tone.stop(start+.31);
     });
     return true;
   }catch{return false}
 };
})();
