export function normalizeTerm(value){
  return String(value??"").toLocaleLowerCase().normalize("NFC").replace(/[.,!?;:(){}«»“”’‘]/g,"").trim();
}
export function makeVocabularyCard({lang,word,entry={},day=1,sentence="",now=Date.now()}){
  if(!["fr","de"].includes(lang))throw new TypeError("lang must be fr or de");
  const lemma=String(entry.lemma||word).trim();
  const id=lang+":"+normalizeTerm(lemma);
  const timestamp=new Date(now).toISOString();
  return {id,lang,lemma,surface:String(word||lemma),meaning:String(entry.meaning||""),pos:String(entry.pos||""),note:String(entry.note||""),morphology:entry.morphology||null,sourceDay:day,example:String(sentence||""),createdAt:timestamp,lastReviewedAt:null,dueAt:timestamp,intervalDays:0,easeFactor:2.5,repetitions:0,reviews:0};
}
export function gradeCard(card,grade,now=Date.now()){
  if(!["again","hard","good","easy"].includes(grade))throw new TypeError("Unknown review grade");
  const next={...card};
  let interval=Number(card.intervalDays)||0,ease=Number(card.easeFactor)||2.5,reps=Number(card.repetitions)||0;
  if(grade==="again"){interval=0;reps=0;ease=Math.max(1.3,ease-0.2);next.dueAt=new Date(now+10*60*1000).toISOString()}
  if(grade==="hard"){interval=Math.max(1,Math.round((interval||1)*1.2));reps+=1;ease=Math.max(1.3,ease-0.15);next.dueAt=new Date(now+interval*86400000).toISOString()}
  if(grade==="good"){interval=reps===0?1:reps===1?3:Math.max(1,Math.round((interval||3)*ease));reps+=1;next.dueAt=new Date(now+interval*86400000).toISOString()}
  if(grade==="easy"){interval=reps===0?4:Math.max(4,Math.round((interval||3)*ease*1.3));reps+=1;ease=Math.min(3.2,ease+0.15);next.dueAt=new Date(now+interval*86400000).toISOString()}
  next.intervalDays=interval;next.easeFactor=Number(ease.toFixed(2));next.repetitions=reps;next.reviews=(Number(card.reviews)||0)+1;next.lastReviewedAt=new Date(now).toISOString();return next;
}
export function dueCards(cards,now=Date.now()){
  const time=Number(now);
  return cards.filter(card=>Number.isFinite(Date.parse(card.dueAt))&&Date.parse(card.dueAt)<=time).sort((a,b)=>Date.parse(a.dueAt)-Date.parse(b.dueAt));
}
export function searchVocabulary(cards,query="",lang="all"){
  const q=normalizeTerm(query);
  return cards.filter(card=>(lang==="all"||card.lang===lang)&&(!q||[card.surface,card.lemma,card.meaning,card.note].some(value=>normalizeTerm(value).includes(q)))).sort((a,b)=>Date.parse(a.dueAt)-Date.parse(b.dueAt));
}

function cardMasteryStatus(card){
  if(!card)return "new";
  return Number(card.intervalDays)>=3||Number(card.repetitions)>=2?"recalled":"saved";
}
export function getLessonVocabularyProfile(words={},cards=[],lang="fr"){
  if(!["fr","de"].includes(lang))throw new TypeError("lang must be fr or de");
  const languageCards=cards.filter(card=>card.lang===lang);
  const items=Object.entries(words).map(([form,entry])=>{
    const lemma=String(entry.lemma||form);
    const formKey=normalizeTerm(form),lemmaKey=normalizeTerm(lemma);
    const card=languageCards.find(item=>normalizeTerm(item.lemma)===lemmaKey||normalizeTerm(item.surface)===formKey||normalizeTerm(item.surface)===lemmaKey)||null;
    return {form,lemma,meaning:String(entry.meaning||""),pos:String(entry.pos||""),status:cardMasteryStatus(card),cardId:card?.id||null};
  });
  const total=items.length,newCount=items.filter(item=>item.status==="new").length,savedCount=items.filter(item=>item.status==="saved").length,recalledCount=items.filter(item=>item.status==="recalled").length;
  const collected=total-newCount;
  return {lang,total,newCount,savedCount,recalledCount,collected,coveragePct:total?Math.round(collected/total*100):100,items};
}
export function getVocabularyTokenStatus(word,words={},cards=[],lang="fr"){
  if(!["fr","de"].includes(lang))throw new TypeError("lang must be fr or de");
  const key=normalizeTerm(word);
  const entry=Object.entries(words).find(([form,value])=>normalizeTerm(form)===key||normalizeTerm(value.lemma||"")===key)?.[1];
  const lemma=entry?.lemma||word;
  const card=cards.find(item=>item.lang===lang&&(normalizeTerm(item.lemma)===normalizeTerm(lemma)||normalizeTerm(item.surface)===key));
  if(card)return cardMasteryStatus(card);
  return entry?"new":"neutral";
}
