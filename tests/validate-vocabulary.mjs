import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {normalizeTerm,makeVocabularyCard,gradeCard,dueCards,searchVocabulary,getLessonVocabularyProfile,getVocabularyTokenStatus} from "../assets/js/vocabulary-core.js";
const now=Date.parse("2026-12-01T07:00:00.000Z");
assert.equal(normalizeTerm("ÉTUDIANT."),"étudiant");
const card=makeVocabularyCard({lang:"fr",word:"étudie",entry:{lemma:"étudier",meaning:"学习",pos:"动词"},day:10,sentence:"J'étudie le français.",now});
assert.equal(card.id,"fr:étudier");assert.equal(card.meaning,"学习");assert.equal(dueCards([card],now).length,1);
const again=gradeCard(card,"again",now);assert.equal(Date.parse(again.dueAt)-now,600000);assert.equal(again.repetitions,0);
const hard=gradeCard(card,"hard",now);assert.equal(hard.intervalDays,1);assert.equal(hard.repetitions,1);
const good=gradeCard(card,"good",now);assert.equal(good.intervalDays,1);assert.equal(good.repetitions,1);
const secondGood=gradeCard(good,"good",now);assert.equal(secondGood.intervalDays,3);
const easy=gradeCard(card,"easy",now);assert.equal(easy.intervalDays,4);assert.equal(easy.easeFactor,2.65);
assert.equal(dueCards([good],now+86400000).length,1);
assert.equal(searchVocabulary([card], "学").length,1);
assert.equal(searchVocabulary([card], "", "de").length,0);
assert.throws(()=>gradeCard(card,"unknown",now),TypeError);
const profileCards=[
 {...card,id:"fr:habiter",lemma:"habiter",surface:"habite",intervalDays:0,repetitions:0},
 {...card,id:"fr:lire",lemma:"lire",surface:"lire",intervalDays:4,repetitions:1}
];
const lessonWords={
 habite:{lemma:"habiter",meaning:"居住"},
 lire:{lemma:"lire",meaning:"阅读"},
 philosophie:{lemma:"philosophie",meaning:"哲学"}
};
const profile=getLessonVocabularyProfile(lessonWords,profileCards,"fr");
assert.deepEqual({total:profile.total,new:profile.newCount,saved:profile.savedCount,recalled:profile.recalledCount,collected:profile.collected,coverage:profile.coveragePct},{total:3,new:1,saved:1,recalled:1,collected:2,coverage:67});
assert.equal(getVocabularyTokenStatus("habite",lessonWords,profileCards,"fr"),"saved");
assert.equal(getVocabularyTokenStatus("lire",lessonWords,profileCards,"fr"),"recalled");
assert.equal(getVocabularyTokenStatus("philosophie",lessonWords,profileCards,"fr"),"new");
assert.equal(getVocabularyTokenStatus("et",lessonWords,profileCards,"fr"),"neutral");
assert.throws(()=>getLessonVocabularyProfile({},[],"en"),TypeError);

const app=await readFile(new URL("../assets/js/app.js",import.meta.url),"utf8");
const html=await readFile(new URL("../index.html",import.meta.url),"utf8");
const sw=await readFile(new URL("../sw.js",import.meta.url),"utf8");
assert.match(app,/from "\.\/vocabulary-core\.js"/);
assert.match(app,/languagelab:v1\.3:vocabulary/);
for(const hook of ["data-save-word","data-start-review","data-grade","manual-word-form","import-backup","lessonVocabularyPanel","data-add-lesson-words","getVocabularyTokenStatus"])assert.ok(app.includes(hook),`missing app integration: ${hook}`);
assert.ok(app.includes('" vocab-"+status'));
assert.match(html,/data-view="vocabulary"/);
assert.match(html,/<script type="module" src="\.\/assets\/js\/app\.js">/);
assert.match(sw,/languagelab-v1\.4\.0/);
assert.match(sw,/vocabulary-core\.js/);
console.log("LanguageLab vocabulary validation passed: scheduler, search, app integration and offline module wiring.");
