import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const curriculum=JSON.parse(await readFile(new URL("../data/curriculum.json",import.meta.url),"utf8"));
const app=await readFile(new URL("../assets/js/app.js",import.meta.url),"utf8");
const sw=await readFile(new URL("../sw.js",import.meta.url),"utf8");
assert.equal(curriculum.version,"1.2.0");
assert.equal(curriculum.lessons.length,14);
let sentenceCount=0,chunkCount=0,morphologyCount=0;
for(const [i,lesson] of curriculum.lessons.entries()){
  assert.equal(lesson.day,i+1);
  for(const lang of ["fr","de"]){
    const data=lesson[lang];
    assert.equal(data.analysis.length,data.sentences.length,`day ${lesson.day} ${lang}: analysis count`);
    for(const [j,analysis] of data.analysis.entries()){
      assert.ok(analysis.pattern,`day ${lesson.day} ${lang} sentence ${j+1}: pattern`);
      assert.ok(analysis.chunks.length>0,`day ${lesson.day} ${lang} sentence ${j+1}: chunks`);
      assert.ok(analysis.grammar.length>0,`day ${lesson.day} ${lang} sentence ${j+1}: grammar`);
      for(const chunk of analysis.chunks)assert.ok(chunk.text&&chunk.role&&chunk.meaning);
      sentenceCount++;chunkCount+=analysis.chunks.length;
    }
    for(const [form,entry] of Object.entries(data.words)){
      assert.equal(entry.morphology.form,form);
      assert.equal(entry.morphology.lemma,entry.lemma);
      assert.ok(Array.isArray(entry.morphology.features)&&entry.morphology.features.length>0);
      morphologyCount++;
    }
  }
}
assert.match(app,/^import \\{normalizeTerm,makeVocabularyCard,gradeCard,dueCards,searchVocabulary,getLessonVocabularyProfile,getVocabularyTokenStatus\\} from "\\.\\/vocabulary-core\\.js";/);
assert.doesNotThrow(()=>new Function(app.replace(/^import .*;\s*/, "")),"app.js module body syntax");
assert.match(sw,/languagelab-v1\.4\.0/,"service worker cache version");
assert.match(app,/lessonVocabularyPanel/,"adaptive vocabulary panel");
assert.match(app,/data-add-lesson-words/,"bulk save lesson vocabulary");
console.log(`Reading engine validation passed: ${sentenceCount} sentence analyses, ${chunkCount} phrase chunks, ${morphologyCount} morphology entries.`);
