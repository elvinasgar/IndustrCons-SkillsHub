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
function setTaskDone(subjectId, taskId, done) {
  const p = getProgress();
  p[subjectId] = p[subjectId] || {};
  if (done) p[subjectId][taskId] = true; else delete p[subjectId][taskId];
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(p));
  const s = DB.subjects[subjectId];
  if (done && s && !s.stub && s.tasks && Object.keys(p[subjectId]).length >= s.tasks.length) {
    markSubjectPassed(subjectId, "tasks", 100);
  }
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
  document.querySelectorAll("[data-lang]").forEach(btn => {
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

/* ---------- Pass records (fənn keçid qeydləri) ---------- */
const PASS_KEY = "ic_lh_passed"; // { subjectId: { method, score, date } }

function getPassRecords() {
  try { return JSON.parse(localStorage.getItem(PASS_KEY)) || {}; } catch (e) { return {}; }
}
function markSubjectPassed(subjectId, method, score) {
  const rec = getPassRecords();
  if (rec[subjectId]) return; // ilk keçid qeydə alınır
  rec[subjectId] = { method, score, date: new Date().toISOString() };
  localStorage.setItem(PASS_KEY, JSON.stringify(rec));
}

/* ---------- Struktur: semestr, kredit, ardıcıllıq ---------- */
const SUBJECTS_PER_SEMESTER = 4; // müvəqqəti: 4 fənn = 1 semestr
const HOURS_PER_CREDIT = 10;     // müvəqqəti: 1 kredit = 10 saat (ECTS standartı 25–30 saatdır, qərarı verəndə dəyişin)

function isStubSubject(sid) {
  const s = DB.subjects[sid];
  return !s || s.stub || !s.tasks || !s.tasks.length;
}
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

/* ---------- Tamamlama ---------- */
function isSubjectComplete(subjectId) {
  if (isStubSubject(subjectId)) return false;
  if (getPassRecords()[subjectId]) return true;
  const s = DB.subjects[subjectId];
  const p = getProgress();
  const done = p[subjectId] ? Object.keys(p[subjectId]).length : 0;
  return done >= s.tasks.length;
}

// Hər fənnin statusu: 'done' | 'open' | 'locked' | 'soon'
// Fənnlər ardıcıl açılır: əvvəlki tamamlanmayınca növbəti kilidli qalır.
function getSubjectStatuses(program) {
  const out = {};
  let blocked = false;
  program.subjects.forEach(sid => {
    if (isStubSubject(sid)) { out[sid] = "soon"; blocked = true; return; }
    if (isSubjectComplete(sid)) { out[sid] = "done"; return; }
    out[sid] = blocked ? "locked" : "open";
    blocked = true;
  });
  return out;
}

function programCompletion(program) {
  const total = program.subjects.length;
  const doneIds = program.subjects.filter(isSubjectComplete);
  return {
    total,
    done: doneIds.length,
    percent: total ? Math.round((doneIds.length / total) * 100) : 0,
    credits: programCredits(program),
    earned: doneIds.reduce((a, sid) => a + subjectCredits(sid), 0),
    complete: total > 0 && doneIds.length === total
  };
}

/* ---------- Sertifikat: unikal kod + yoxlama rəqəmi ---------- */
const DIPLOMA_KEY = "ic_lh_diplomas";             // { programId: certId }
const CERT_REGISTRY_KEY = "icsh_certificates";    // { certId: record }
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
function isValidCertCode(code) {
  const c = String(code || "").trim().toUpperCase();
  if (!CERT_RE.test(c)) return false;
  return certCheckChar(c.slice(0, -1)) === c.slice(-1);
}
function normalizeCertCode(code) {
  return String(code || "").trim().toUpperCase();
}

function getCertRegistry() {
  try { return JSON.parse(localStorage.getItem(CERT_REGISTRY_KEY)) || {}; } catch (e) { return {}; }
}
function saveCertRegistry(reg) {
  localStorage.setItem(CERT_REGISTRY_KEY, JSON.stringify(reg));
}

function newCertCode(program) {
  const short = program.code.split("-").pop();   // IC-LH-CPM → CPM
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
  let links = {};
  try { links = JSON.parse(localStorage.getItem(DIPLOMA_KEY)) || {}; } catch (e) {}
  const reg = getCertRegistry();
  if (links[program.id] && reg[links[program.id]]) return reg[links[program.id]];

  const certId = newCertCode(program);
  const record = {
    certId,
    programId: program.id,
    programCode: program.code,
    name: "",
    date: new Date().toISOString(), // tamamlanma anında kilidlənir
    hours: program.hours,
    credits: programCredits(program),
    level: program.level,
    status: "ACTIVE"
  };
  reg[certId] = record;
  links[program.id] = certId;
  saveCertRegistry(reg);
  localStorage.setItem(DIPLOMA_KEY, JSON.stringify(links));
  return record;
}

function saveCertificateName(certId, name) {
  const reg = getCertRegistry();
  if (reg[certId]) { reg[certId].name = name; saveCertRegistry(reg); }
}

function getCertById(certId) {
  const reg = getCertRegistry();
  return reg[normalizeCertCode(certId)] || null;
}

function formatFullDate(isoDate, lang) {
  const d = new Date(isoDate);
  const monthsAz = ["yanvar","fevral","mart","aprel","may","iyun","iyul","avqust","sentyabr","oktyabr","noyabr","dekabr"];
  const monthsEn = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  if (lang === "en") return `${d.getDate()} ${monthsEn[d.getMonth()]} ${d.getFullYear()}`;
  return `${d.getDate()} ${monthsAz[d.getMonth()]} ${d.getFullYear()}`;
}

function buildLinkedInPost(program, cert, lang) {
  const verifyUrl = `${location.origin}${location.pathname.replace(/[^/]*$/, '')}verify.html?id=${cert.certId}`;
  if (lang === 'en') {
    return `I'm proud to share that I have completed the ${program.title.en} program at IndustrCons Skills Hub and received my completion certificate.\n\nCertificate ID: ${cert.certId}\nVerification: ${verifyUrl}\n\n#IndustrCons #SkillsHub #Construction #ProfessionalDevelopment`;
  }
  return `IndustrCons Skills Hub-da ${program.title.az} proqramını tamamladığımı və tamamlama sertifikatı aldığımı bölüşməkdən məmnunam.\n\nSertifikat kodu: ${cert.certId}\nYoxlama: ${verifyUrl}\n\n#IndustrCons #SkillsHub #İnşaat #PeşəkarİnkişafPlatforması`;
}

function initShell(active) {
  renderHeader(active);
  renderFooter();
  applyI18n();
}
