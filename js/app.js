/* ============================================================
   IndustrCons Skills Hub — App Shell
   Handles: header/footer injection, i18n text swap, language
   toggle, and localStorage-based progress tracking.
   ============================================================ */

const PROGRESS_KEY = "ic_lh_progress"; // { subjectId: { taskId: true, ... } }

function getProgress() {
  try { return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {}; }
  catch (e) { return {}; }
}
function isTaskDone(subjectId, taskId) {
  const p = getProgress();
  return !!(p[subjectId] && p[subjectId][taskId]);
}
function subjectCompletion(subjectId, totalTasks) {
  const p = getProgress();
  const done = p[subjectId] ? Object.keys(p[subjectId]).length : 0;
  return totalTasks ? Math.round((done / totalTasks) * 100) : 0;
}

function renderHeader(active) {
  const lang = getLang();
  document.getElementById("site-header").innerHTML = `
    <div class="wrap">
      <a class="brand" href="index.html">
        <img class="brand-logo" src="assets/logo.png" alt="IndustrCons" onerror="this.outerHTML='<span class=&quot;brand-mark&quot; aria-hidden=&quot;true&quot;></span>'">
        <span data-i18n="brand"></span>
      </a>
      <nav class="main-nav">
        <a href="index.html" data-i18n="nav_home" ${active==='home'?'style="color:var(--cyan)"':''}></a>
        <a href="programs.html" data-i18n="nav_programs" ${active==='programs'?'style="color:var(--cyan)"':''}></a>
        <a href="about.html" data-i18n="nav_about" ${active==='about'?'style="color:var(--cyan)"':''}></a>
        <a href="faq.html" data-i18n="nav_faq" ${active==='faq'?'style="color:var(--cyan)"':''}></a>
        <div class="lang-toggle">
          <button data-lang="az" class="${lang==='az'?'active':''}">AZ</button>
          <button data-lang="en" class="${lang==='en'?'active':''}">EN</button>
        </div>
      </nav>
    </div>`;
  document.querySelectorAll(".lang-toggle [data-lang]").forEach(btn => {
    btn.addEventListener("click", () => { setLang(btn.dataset.lang); location.reload(); });
  });
}

function renderFooter() {
  document.getElementById("site-footer").innerHTML = `
    <div class="wrap">
      <div class="foot-brand" data-i18n="brand"></div>
      <div class="foot-note" data-i18n="footer_note"></div>
    </div>`;
}

function applyI18n() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
}

function difficultyLabel(d) { return t("difficulty_" + d); }

/* ---------- Saxlama (yalnız bu brauzer üçün; backend yoxdur) ---------- */
const PASS_KEY = "ic_lh_passed";                 // { subjectId: { method, score, date } }
const LESSON_KEY = "ic_lh_lessons";              // { subjectId: { lessonId: true } }
const ANSWER_KEY = "ic_lh_answers";              // { subjectId: { taskId: "text" } }
const QUIZ_KEY = "ic_lh_quiz";                   // { subjectId: { quiz|final: { score, date } } }
const PROGRAM_FINAL_KEY = "ic_lh_program_final"; // { programId: { score, date } }
const PASS_THRESHOLD = 70;
const MIN_ANSWER_CHARS = 30;

function readStore(key) {
  try { return JSON.parse(localStorage.getItem(key)) || {}; } catch (e) { return {}; }
}
function writeStore(key, obj) {
  try { localStorage.setItem(key, JSON.stringify(obj)); } catch (e) { /* saxlama mümkün deyil — səhifə yenə işləyir */ }
}
function publishedPrograms() {
  return DB.programs.filter(p => p.published);
}

/* Dərslər */
function getLessonsDone(sid) { return readStore(LESSON_KEY)[sid] || {}; }
function setLessonDone(sid, lessonId, done) {
  const all = readStore(LESSON_KEY);
  all[sid] = all[sid] || {};
  if (done) all[sid][lessonId] = true; else delete all[sid][lessonId];
  writeStore(LESSON_KEY, all);
  refreshSubjectPass(sid);
}

/* Tapşırıq cavabları */
function getAllAnswers(sid) { return readStore(ANSWER_KEY)[sid] || {}; }
function getAnswer(sid, taskId) { return getAllAnswers(sid)[taskId] || ""; }
function setAnswer(sid, taskId, text) {
  const all = readStore(ANSWER_KEY);
  all[sid] = all[sid] || {};
  all[sid][taskId] = text;
  writeStore(ANSWER_KEY, all);
  refreshSubjectPass(sid);
}

/* Test nəticələri */
function getQuizScore(sid, kind) {
  const r = (readStore(QUIZ_KEY)[sid] || {})[kind];
  return r ? r.score : null;
}
function setQuizScore(sid, kind, score) {
  const all = readStore(QUIZ_KEY);
  all[sid] = all[sid] || {};
  all[sid][kind] = { score, date: new Date().toISOString() };
  writeStore(QUIZ_KEY, all);
  if (kind === "final" && score >= PASS_THRESHOLD) markSubjectPassed(sid, "challenge", score);
  refreshSubjectPass(sid);
}
function gradeQuiz(questions, picks) {
  let right = 0;
  questions.forEach((q, i) => { if (picks[i] === q.correct) right++; });
  return Math.round((right / questions.length) * 100);
}

/* Keçid qeydləri */
function getPassRecords() { return readStore(PASS_KEY); }
function markSubjectPassed(sid, method, score) {
  const rec = getPassRecords();
  if (rec[sid]) return; // ilk keçid qeydə alınır
  rec[sid] = { method, score, date: new Date().toISOString() };
  writeStore(PASS_KEY, rec);
}
function isSubjectComplete(sid) { return !!getPassRecords()[sid]; }

/* Dərs yolu: bütün dərslər + bütün tapşırıqlar + fənn testi ≥ 70% */
function courseStatus(sid) {
  const s = DB.subjects[sid];
  const lessons = s.lessons || [];
  const doneMap = getLessonsDone(sid);
  const lessonsDone = lessons.filter(l => doneMap[l.id]).length;
  const answers = getAllAnswers(sid);
  const tasks = s.tasks || [];
  const tasksDone = tasks.filter(t => (answers[t.id] || "").trim().length >= MIN_ANSWER_CHARS).length;
  const quiz = getQuizScore(sid, "quiz");
  const final = getQuizScore(sid, "final");
  return {
    lessonsDone, lessonsTotal: lessons.length,
    tasksDone, tasksTotal: tasks.length,
    quiz, final,
    courseReady: lessonsDone === lessons.length && tasksDone === tasks.length && quiz !== null && quiz >= PASS_THRESHOLD
  };
}
function refreshSubjectPass(sid) {
  const st = courseStatus(sid);
  if (st.courseReady) markSubjectPassed(sid, "course", st.quiz);
}

/* İxtisas yekun testi */
function getProgramFinal(pid) { return readStore(PROGRAM_FINAL_KEY)[pid] || null; }
function setProgramFinal(pid, score) {
  const all = readStore(PROGRAM_FINAL_KEY);
  const prev = all[pid];
  if (!prev || score > prev.score) all[pid] = { score, date: new Date().toISOString() };
  writeStore(PROGRAM_FINAL_KEY, all);
}

/* Test UI: sualları göstərir, cavabları yoxlayır, izahat verir */
function mountQuiz(el, questions, opts) {
  const lang = getLang();
  const picks = new Array(questions.length).fill(null);
  el.innerHTML = "";
  questions.forEach((q, qi) => {
    const box = document.createElement("div");
    box.className = "quiz-q";
    box.innerHTML = `<p class="quiz-num">${qi + 1} / ${questions.length}</p>
      <h4>${q.q[lang]}</h4>
      ${q.options[lang].map((o, oi) => `<label class="quiz-opt"><input type="radio" name="q${qi}" value="${oi}"><span>${o}</span></label>`).join("")}
      <div class="quiz-explain" hidden></div>`;
    box.querySelectorAll("input").forEach(inp => inp.addEventListener("change", () => { picks[qi] = Number(inp.value); }));
    el.appendChild(box);
  });
  const btn = document.createElement("button");
  btn.className = "btn btn-primary";
  btn.textContent = t("quiz_submit");
  const result = document.createElement("div");
  result.className = "quiz-result";
  el.appendChild(btn);
  el.appendChild(result);

  btn.addEventListener("click", () => {
    if (btn.dataset.state === "done") { mountQuiz(el, questions, opts); return; }
    if (picks.includes(null)) { result.innerHTML = `<p class="muted">${t("quiz_answer_all")}</p>`; return; }
    const score = gradeQuiz(questions, picks);
    const pass = score >= PASS_THRESHOLD;
    el.querySelectorAll(".quiz-q").forEach((box, qi) => {
      const q = questions[qi];
      box.querySelectorAll(".quiz-opt").forEach((lab, oi) => {
        if (oi === q.correct) lab.classList.add("is-correct");
        else if (oi === picks[qi]) lab.classList.add("is-wrong");
      });
      const ex = box.querySelector(".quiz-explain");
      ex.hidden = false;
      ex.textContent = q.explain[lang];
    });
    result.innerHTML = `<div class="quiz-score ${pass ? "ok" : "bad"}">${t("quiz_score_label")}: ${score}% — ${pass ? t("quiz_pass") : t("quiz_fail")}</div>`;
    btn.textContent = t("quiz_retry");
    btn.dataset.state = "done";
    if (opts && opts.onScore) opts.onScore(score);
  });
}

/* Tapşırıqlar üçün cavab yazma (avtomatik saxlanır) */
function answerCountText(text) { return (text || "").trim().length; }

/* Cavabların mətn faylı */
function buildAnswersText(sid) {
  const s = DB.subjects[sid];
  const lang = getLang();
  const ans = getAllAnswers(sid);
  const lines = [`${s.code} — ${s.title[lang]}`, "IndustrCons Skills Hub", ""];
  (s.tasks || []).forEach((task, i) => {
    lines.push(`${i + 1}. ${task.title[lang]}`);
    lines.push(ans[task.id] || "—");
    lines.push("");
  });
  return lines.join("\n");
}
function downloadText(filename, text) {
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

/* Struktur: semestr, kredit, ardıcıllıq */
const SUBJECTS_PER_SEMESTER = 4;
const HOURS_PER_CREDIT = 10; // müvəqqəti: 1 kredit = 10 saat (dəyişmək üçün)

function subjectCredits(sid) {
  const s = DB.subjects[sid];
  return s ? Math.max(1, Math.round(s.hours / HOURS_PER_CREDIT)) : 0;
}
function programCredits(program) {
  return program.subjects.reduce((a, sid) => a + subjectCredits(sid), 0);
}
function getSemesters(program) {
  const semesters = [];
  for (let i = 0; i < program.subjects.length; i += SUBJECTS_PER_SEMESTER) {
    const ids = program.subjects.slice(i, i + SUBJECTS_PER_SEMESTER);
    semesters.push({
      number: semesters.length + 1,
      subjects: ids,
      credits: ids.reduce((a, sid) => a + subjectCredits(sid), 0)
    });
  }
  return semesters;
}
// 'done' | 'open' | 'locked' — fənnlər ardıcıl açılır
function getSubjectStatuses(program) {
  const out = {};
  let blocked = false;
  program.subjects.forEach(sid => {
    if (isSubjectComplete(sid)) { out[sid] = "done"; return; }
    out[sid] = blocked ? "locked" : "open";
    blocked = true;
  });
  return out;
}
function programCompletion(program) {
  const total = program.subjects.length;
  const doneIds = program.subjects.filter(isSubjectComplete);
  const pf = getProgramFinal(program.id);
  const finalPassed = !!pf && pf.score >= PASS_THRESHOLD;
  return {
    total,
    done: doneIds.length,
    percent: total ? Math.round((doneIds.length / total) * 100) : 0,
    credits: programCredits(program),
    earned: doneIds.reduce((a, sid) => a + subjectCredits(sid), 0),
    subjectsDone: total > 0 && doneIds.length === total,
    finalPassed,
    finalScore: pf ? pf.score : null,
    complete: total > 0 && doneIds.length === total && finalPassed
  };
}

/* Sertifikat: unikal kod + yoxlama rəqəmi */
const DIPLOMA_KEY = "ic_lh_diplomas";           // { programId: certId }
const CERT_REGISTRY_KEY = "icsh_certificates";  // { certId: record }
// 32 simvol; 0/O və 1/I çaşdırılmasın deyə çıxarılıb
const CERT_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const CERT_RE = /^ICS-[A-Z0-9]{2,6}-\d{4}-[A-Z2-9]{4}-[A-Z2-9]{4}-[A-Z2-9]$/;

function certRandom(n) {
  const buf = new Uint32Array(n);
  crypto.getRandomValues(buf);
  let out = "";
  for (const v of buf) out += CERT_ALPHABET[v % 32];
  return out;
}
function certCheckChar(text) {
  let sum = 0;
  for (let i = 0; i < text.length; i++) sum += text.charCodeAt(i) * (i + 1);
  return CERT_ALPHABET[sum % 32];
}
function normalizeCertCode(code) { return String(code || "").trim().toUpperCase(); }
function isValidCertCode(code) {
  const c = normalizeCertCode(code);
  if (!CERT_RE.test(c)) return false;
  return certCheckChar(c.slice(0, -1)) === c.slice(-1);
}
function getCertRegistry() { return readStore(CERT_REGISTRY_KEY); }
function saveCertRegistry(reg) { writeStore(CERT_REGISTRY_KEY, reg); }
function newCertCode(program) {
  const short = program.code.split("-").pop(); // IC-LH-CPM → CPM
  const year = new Date().getFullYear();
  const reg = getCertRegistry();
  let code;
  do {
    const body = `ICS-${short}-${year}-${certRandom(4)}-${certRandom(4)}-`;
    code = body + certCheckChar(body);
  } while (reg[code]);
  return code;
}
function getCertificateRecord(program) {
  const links = readStore(DIPLOMA_KEY);
  const reg = getCertRegistry();
  if (links[program.id] && reg[links[program.id]]) return reg[links[program.id]];
  const certId = newCertCode(program);
  const record = {
    certId,
    programId: program.id,
    programCode: program.code,
    name: "",
    date: new Date().toISOString(),
    hours: program.hours,
    credits: programCredits(program),
    level: program.level,
    status: "ACTIVE"
  };
  reg[certId] = record;
  links[program.id] = certId;
  saveCertRegistry(reg);
  writeStore(DIPLOMA_KEY, links);
  return record;
}
function saveCertificateName(certId, name) {
  const reg = getCertRegistry();
  if (reg[certId]) { reg[certId].name = name; saveCertRegistry(reg); }
}
function getCertById(certId) {
  return getCertRegistry()[normalizeCertCode(certId)] || null;
}
function verifyUrlFor(certId) {
  return `${location.origin}${location.pathname.replace(/[^/]*$/, '')}verify.html?id=${certId}`;
}
function formatFullDate(isoDate, lang) {
  const d = new Date(isoDate);
  const monthsAz = ["yanvar","fevral","mart","aprel","may","iyun","iyul","avqust","sentyabr","oktyabr","noyabr","dekabr"];
  const monthsEn = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  if (lang === "en") return `${d.getDate()} ${monthsEn[d.getMonth()]} ${d.getFullYear()}`;
  return `${d.getDate()} ${monthsAz[d.getMonth()]} ${d.getFullYear()}`;
}
// Paylaşım mətni: həm AZ, həm EN (LinkedIn-də mətni əl ilə yapışdırırsınız)
function buildSharePost(program, cert) {
  const url = verifyUrlFor(cert.certId);
  const az = `IndustrCons Skills Hub-da "${program.title.az}" proqramını tamamladım və Virtual Diplom Sertifikatı aldım.\n\nSertifikat kodu: ${cert.certId}\nYoxlama: ${url}\n\n#IndustrCons #SkillsHub #İnşaat #PeşəkarTəlim`;
  const en = `I have completed the "${program.title.en}" programme at IndustrCons Skills Hub and received my Virtual Diploma Certificate.\n\nCertificate code: ${cert.certId}\nVerify: ${url}\n\n#IndustrCons #SkillsHub #Construction #ProfessionalTraining`;
  return { az, en };
}

function initShell(active) {
  renderHeader(active);
  renderFooter();
  applyI18n();
}
