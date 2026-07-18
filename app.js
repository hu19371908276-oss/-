function speak(word){
 let u=new SpeechSynthesisUtterance(word);
 u.lang='it-IT';
 speechSynthesis.speak(u);
}