/* ===== Ortaq köməkçilər: ixtisas və fənn qeydiyyatı (AZ / EN) ===== */
(function () {
  const bi = (az, en) => ({ az, en });

  // Düzgün cavab yazılışda 0-cı yerdədir; burada hər sual üçün fərqli mövqeyə köçürülür.
  function spread(list, seed) {
    list.forEach((q, qi) => {
      const n = q.options.az.length;
      const target = (seed.split("").reduce((a, c) => a + c.charCodeAt(0), 0) + qi * 3) % n;
      const shift = (target - q.correct + n) % n;
      ["az", "en"].forEach(lang => {
        const out = new Array(n);
        q.options[lang].forEach((v, i) => { out[(i + shift) % n] = v; });
        q.options[lang] = out;
      });
      q.correct = target;
    });
    return list;
  }

  // Fənnləri və proqramı DB-yə qeydiyyatdan keçirir
  function register(prog, subjects, programFinal) {
    subjects.forEach(s => {
      const copy = Object.assign({}, s);
      delete copy.id;
      spread(copy.quiz, s.id + "-q");
      spread(copy.finalTest, s.id + "-f");
      DB.subjects[s.id] = copy;
    });
    prog.finalTest = spread(programFinal, prog.id + "-pf");
    if (!DB.programs.find(x => x.id === prog.id)) {
      DB.programs.push(Object.assign({ published: true }, prog, { subjects: subjects.map(s => s.id) }));
    }
  }

  window.ICL = { bi, spread, register };
})();
