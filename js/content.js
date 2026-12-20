/* ===== IndustrCons Skills Hub — fənn məzmunu (AZ / EN) ===== */
const bi = (az, en) => ({ az, en });

// ---------- CPF-101 · Tikinti Planlaşdırmasının Əsasları ----------
Object.assign(DB.subjects["cpf-101"], {
  lessons: [
    { id: "cpf-l1", title: bi("WBS: layihəni hissələrə bölmək", "WBS: breaking the project into parts"),
      body: bi([
        "WBS (İş Bölgü Strukturu) layihənin bütün işlərini yuxarıdan aşağıya səviyyələrə bölən iyerarxiyadır. Səviyyə 1 bütün layihəni, aşağı səviyyələr isə paket və fəaliyyətləri göstərir.",
        "Düzgün WBS-də hər səviyyənin elementləri birlikdə üst səviyyənin 100%-ni əhatə edir (100% qaydası). Fəaliyyətlər təsadüfi sırayla yox, fiziki ardıcıllıqla (bina → mərtəbə → element) qruplaşdırılır."
      ], [
        "The WBS (Work Breakdown Structure) is a top-down hierarchy that splits all project work into levels. Level 1 is the whole project; lower levels show packages and activities.",
        "In a correct WBS, the elements of each level together cover 100% of the level above (the 100% rule). Activities are grouped by physical sequence (building → floor → element), not randomly."
      ]),
      points: bi(["WBS səviyyələri və 100% qaydası", "Fəaliyyət siyahısının hazırlanması", "Kodlaşdırma: hər elementin unikal kodu olmalıdır"],
                 ["WBS levels and the 100% rule", "Building the activity list", "Coding: every element needs a unique code"]),
      video: bi("YouTube-da axtarın: \"WBS construction project example\"", "Search YouTube for: \"WBS construction project example\"") },
    { id: "cpf-l2", title: bi("Asılılıqlar və şəbəkə diaqramı", "Dependencies and the network diagram"),
      body: bi([
        "Fəaliyyətlər arasında məntiqi əlaqə (asılılıq) olur. Dörd əsas növ var: Finish-to-Start (FS) — ən çox işlənən; Start-to-Start (SS); Finish-to-Finish (FF); Start-to-Finish (SF) — nadir.",
        "Şəbəkə diaqramında (AON — Activity on Node) hər fəaliyyət bir düyündür və oxlarla asılılıq göstərilir. Hər fəaliyyətin mütləq bir varisi və sələfi olmalıdır (başlanğıc və son istisna)."
      ], [
        "Activities are linked by logical relationships (dependencies). There are four types: Finish-to-Start (FS) — the most common; Start-to-Start (SS); Finish-to-Finish (FF); Start-to-Finish (SF) — rare.",
        "In an AON (Activity on Node) network diagram each activity is a node and arrows show dependencies. Every activity should have a predecessor and a successor (except the start and finish)."
      ]),
      points: bi(["FS, SS, FF, SF asılılıq növləri", "Gecikmə (lag) və qabaqlama (lead) anlayışı", "Açıq uclu (dangling) fəaliyyətlərin yoxlanması"],
                 ["FS, SS, FF, SF dependency types", "Lag and lead", "Checking for dangling activities"]),
      video: bi("YouTube-da axtarın: \"AON network diagram precedence\"", "Search YouTube for: \"AON network diagram precedence\"") },
    { id: "cpf-l3", title: bi("Kritik yol hesablaması", "Critical path calculation"),
      body: bi([
        "İrəli keçid (forward pass) ilə hər fəaliyyət üçün ES (erkən başlama) və EF (erkən bitmə) tapılır. Geri keçid (backward pass) ilə LS (gec başlama) və LF (gec bitmə) hesablanır.",
        "Ümumi float (TF) = LS − ES = LF − EF. Floatu 0 olan fəaliyyətlər kritik yolu təşkil edir: onların hər gecikməsi layihənin bitmə tarixini dəyişir."
      ], [
        "The forward pass gives each activity its ES (early start) and EF (early finish). The backward pass gives LS (late start) and LF (late finish).",
        "Total float (TF) = LS − ES = LF − EF. Activities with zero float form the critical path: any delay on them moves the project finish date."
      ]),
      points: bi(["ES, EF, LS, LF hesablanması", "Total float = LS − ES", "Kritik yol: float = 0"],
                 ["Calculating ES, EF, LS, LF", "Total float = LS − ES", "Critical path: float = 0"]),
      video: bi("YouTube-da axtarın: \"critical path method forward backward pass\"", "Search YouTube for: \"critical path method forward backward pass\"") },
    { id: "cpf-l4", title: bi("Gecikmə təhlili və S-Curve", "Delay analysis and the S-Curve"),
      body: bi([
        "Gecikmə təhlilində əsas sual budur: gecikmə kritik yolda idimi? Kritik olmayan fəaliyyətdəki gecikmə float-u aşmadıqda layihə müddətinə təsir etmir.",
        "S-Curve layihənin kumulyativ proqresini zamanla göstərən qrafikdir. Plan xətti ilə faktiki xətti müqayisə etmək layihənin vəziyyətini vizual olaraq göstərir. SPI = EV / PV cədvəl performansını ölçür."
      ], [
        "The key question in delay analysis: is the delay on the critical path? A delay on a non-critical activity does not affect the project duration as long as it stays within the float.",
        "The S-Curve shows cumulative progress over time. Comparing planned and actual lines shows the project status visually. SPI = EV / PV measures schedule performance."
      ]),
      points: bi(["Gecikmənin kritik yola təsirinin yoxlanması", "S-Curve: plan və faktiki xətt", "SPI = EV / PV (1-dən kiçik = geridə)"],
                 ["Checking whether a delay affects the critical path", "S-Curve: planned vs actual", "SPI = EV / PV (below 1 = behind)"]),
      video: bi("YouTube-da axtarın: \"S-curve construction progress SPI\"", "Search YouTube for: \"S-curve construction progress SPI\"") }
  ],
  quiz: [
    { q: bi("Finish-to-Start (FS) asılılığında hansı doğrudur?", "Which statement is true for a Finish-to-Start (FS) dependency?"),
      options: bi(["Varisin başlaması üçün sələfin bitməsi lazımdır", "İki fəaliyyət eyni anda başlayır", "Sələf varisdən sonra bitir", "Heç bir asılılıq yoxdur"],
                  ["The successor can start only after the predecessor finishes", "Both activities start at the same time", "The predecessor finishes after the successor", "There is no dependency"]),
      correct: 0, explain: bi("FS-də varis sələf bitəndən sonra başlayır. Ən çox istifadə olunan asılılıq növüdür.", "In FS the successor starts after the predecessor finishes. It is the most common dependency type.") },
    { q: bi("Kritik yol nədir?", "What is the critical path?"),
      options: bi(["Ən qısa iş yolu", "Ən uzun yol — float-u 0 olan fəaliyyətlər", "Ən ucuz yol", "Ən çox işçi olan yol"],
                  ["The shortest work path", "The longest path — activities with zero float", "The cheapest path", "The path with the most workers"]),
      correct: 1, explain: bi("Kritik yolun gecikməsi layihənin bitmə tarixini birbaşa dəyişir.", "A delay on the critical path directly changes the project finish date.") },
    { q: bi("Total float (TF) üçün hansı düstur doğrudur?", "Which formula is correct for total float (TF)?"),
      options: bi(["EF − ES", "LF − LS", "LS − ES və ya LF − EF", "EF − LS"],
                  ["EF − ES", "LF − LS", "LS − ES or LF − EF", "EF − LS"]),
      correct: 2, explain: bi("TF = LS − ES = LF − EF. Hər iki hesablama eyni nəticəni verməlidir.", "TF = LS − ES = LF − EF. Both calculations must give the same result.") },
    { q: bi("SPI = 0.85 nə deməkdir?", "What does SPI = 0.85 mean?"),
      options: bi(["Layihə planın gerisindədir", "Layihə vaxtından qabaqdadır", "Büdcə artıqdır", "Layihə tam planda gedir"],
                  ["The project is behind schedule", "The project is ahead of schedule", "There is a budget surplus", "The project is exactly on plan"]),
      correct: 0, explain: bi("SPI 1-dən kiçikdirsə, yerinə yetirilən iş plandan azdır.", "If SPI is below 1, the work completed is less than planned.") },
    { q: bi("WBS-in 100% qaydası nəyi bildirir?", "What does the 100% rule in a WBS mean?"),
      options: bi(["Hər səviyyənin elementləri üst səviyyəni tam əhatə edir", "Hər səviyyədə 100 fəaliyyət olmalıdır", "Layihə 100 gün çəkir", "100 nəfər eyni işi görür"],
                  ["The elements of each level fully cover the level above", "Each level must have 100 activities", "The project lasts 100 days", "100 people do the same work"]),
      correct: 0, explain: bi("Heç bir iş WBS-dən kənarda qalmamalı və ikiqat sayılmamalıdır.", "No work should be left outside the WBS or counted twice.") }
  ],
  finalTest: [
    { q: bi("A fəaliyyəti 4 gün, B (A-dan sonra) 6 gün, C (A-dan sonra) 3 gün çəkir. Layihənin müddəti neçə gündür?", "Activity A takes 4 days, B (after A) takes 6 days, C (after A) takes 3 days. What is the project duration?"),
      options: bi(["7 gün", "9 gün", "10 gün", "13 gün"], ["7 days", "9 days", "10 days", "13 days"]),
      correct: 2, explain: bi("A→B yolu 4+6=10 gün çəkir. Ən uzun yol kritik yoldur.", "Path A→B takes 4+6=10 days. The longest path is the critical path.") },
    { q: bi("Kritik olmayan fəaliyyətdə 3 gün gecikmə var, onun float-u 5 gündür. Layihə müddəti dəyişirmi?", "A non-critical activity is 3 days late and has 5 days of float. Does the project duration change?"),
      options: bi(["Bəli, 3 gün artır", "Bəli, 5 gün artır", "Xeyr, dəyişmir", "Yalnız büdcə dəyişir"], ["Yes, it increases by 3 days", "Yes, it increases by 5 days", "No, it does not change", "Only the budget changes"]),
      correct: 2, explain: bi("Gecikmə (3) float-u (5) aşmadığı üçün layihə müddəti dəyişmir.", "The delay (3) does not exceed the float (5), so the duration stays the same.") },
    { q: bi("Betonun qurumasından sonra qəliblərin açılması hansı asılılıq növünə aiddir?", "Removing formwork after the concrete has cured is which dependency type?"),
      options: bi(["Finish-to-Start (FS)", "Start-to-Start (SS)", "Finish-to-Finish (FF)", "Start-to-Finish (SF)"], ["Finish-to-Start (FS)", "Start-to-Start (SS)", "Finish-to-Finish (FF)", "Start-to-Finish (SF)"]),
      correct: 0, explain: bi("Qəliblərin açılması betonun bitməsindən sonra başlayır — FS.", "Formwork removal starts after the concrete finishes curing — FS.") },
    { q: bi("Lag (gecikdirmə) nədir?", "What is lag?"),
      options: bi(["Varisin başlamasını sələfdən sonra gözləmə müddəti", "Fəaliyyətin dayandırılması", "Büdcə gecikməsi", "Kritik yolda olmayan fəaliyyət"],
                  ["A waiting period before the successor starts after the predecessor", "Stopping an activity", "A budget delay", "An activity not on the critical path"]),
      correct: 0, explain: bi("Lag iki fəaliyyət arasında məcburi fasilədir (məs. beton qurumaq üçün 3 gün).", "Lag is a mandatory gap between activities (e.g. 3 days for concrete to cure).") },
    { q: bi("Forward pass (irəli keçid) ilə hansı dəyərlər hesablanır?", "Which values does the forward pass calculate?"),
      options: bi(["ES və EF", "LS və LF", "TF və FF", "SPI və CPI"], ["ES and EF", "LS and LF", "TF and FF", "SPI and CPI"]),
      correct: 0, explain: bi("İrəli keçid erkən başlama və erkən bitmə tarixlərini verir.", "The forward pass gives the early start and early finish dates.") },
    { q: bi("Kritik yol hesablanandan sonra plan dəyişərsə nə etmək lazımdır?", "If the plan changes after the critical path is calculated, what should you do?"),
      options: bi(["Yenidən hesablamaq", "Heç nə etməmək", "Yalnız S-Curve-ü dəyişmək", "Kritik fəaliyyətləri silmək"], ["Recalculate the network", "Do nothing", "Only change the S-Curve", "Delete the critical activities"]),
      correct: 0, explain: bi("Kritik yol dinamikdir — hər dəyişiklik ES/EF/LS/LF dəyərlərini dəyişə bilər.", "The critical path is dynamic — any change can alter ES/EF/LS/LF values.") },
    { q: bi("Hansı göstərici cədvəl performansını ölçür?", "Which indicator measures schedule performance?"),
      options: bi(["SPI", "CPI", "BAC", "EAC"], ["SPI", "CPI", "BAC", "EAC"]),
      correct: 0, explain: bi("SPI = EV / PV cədvəl, CPI isə xərc performansıdır.", "SPI = EV / PV measures schedule; CPI measures cost performance.") },
    { q: bi("S-Curve-də faktiki əyri plan əyrisinin altındadırsa, bu nə deməkdir?", "On an S-Curve, if the actual curve is below the planned curve, what does it mean?"),
      options: bi(["Layihə planın gerisindədir", "Layihə planın qabağındadır", "Plan düzgün deyil", "Layihə bitib"], ["The project is behind plan", "The project is ahead of plan", "The plan is wrong", "The project is finished"]),
      correct: 0, explain: bi("Faktiki proqres plandan azdırsa, layihə gecikir.", "If actual progress is less than planned, the project is delayed.") }
  ]
});

// ---------- PMF-101 · Layihə İdarəetməsinin Əsasları ----------
Object.assign(DB.subjects["pmf-101"], {
  lessons: [
    { id: "pmf-l1", title: bi("Layihənin həyat dövrü", "The project lifecycle"),
      body: bi([
        "Tikinti layihəsi başlanğıc, planlaşdırma, icra, nəzarət və təhvil-bağlanma mərhələlərindən keçir. Hər mərhələnin çıxış sənədi (məs. layihə nizamnaməsi, cədvəl, hesabat) növbəti mərhələnin girişidir.",
        "Layihə menecerinin əsas vəzifəsi mərhələlər arasında keçidi nəzarət altında saxlamaqdır. Bu keçidlərdə icazə (gate) mexanizmi qərarların kim tərəfindən verildiyini aydın edir."
      ], [
        "A construction project moves through initiation, planning, execution, control and closeout. The output of each phase (e.g. charter, schedule, report) is the input of the next.",
        "The project manager's main job is to keep transitions between phases under control. Approval gates make clear who decides to move forward."
      ]),
      points: bi(["Beş əsas mərhələ", "Çıxış sənədi → giriş sənədi əlaqəsi", "Gate (icazə) nöqtələri"],
                 ["Five main phases", "Output-to-input document link", "Approval gates"]),
      video: bi("YouTube-da axtarın: \"project lifecycle phases explained\"", "Search YouTube for: \"project lifecycle phases explained\"") },
    { id: "pmf-l2", title: bi("Maraqlı tərəflər və təsir xəritəsi", "Stakeholders and power mapping"),
      body: bi([
        "Maraqlı tərəf (stakeholder) layihədən təsirlənən və ya ona təsir edə bilən hər kəsdir: sifarişçi, podratçı, nəzarətçi, sakinlər, icma.",
        "Təsir/maraq xəritəsində tərəflər dörd kvadranta bölünür. Yüksək təsirli və yüksək maraqlı tərəflər ən yaxından idarə olunmalıdır (\"əvvəl razılaşdır\")."
      ], [
        "A stakeholder is anyone affected by the project or able to affect it: client, contractor, supervisor, residents, community.",
        "On a power/interest map stakeholders fall into four quadrants. High-power, high-interest stakeholders need the closest management (\"agree first\")."
      ]),
      points: bi(["Stakeholder register", "Təsir / maraq kvadrantları", "Hər tərəf üçün kommunikasiya yanaşması"],
                 ["Stakeholder register", "Power / interest quadrants", "A communication approach for each party"]),
      video: bi("YouTube-da axtarın: \"stakeholder power interest grid\"", "Search YouTube for: \"stakeholder power interest grid\"") },
    { id: "pmf-l3", title: bi("Əhatə bəyanatı", "The scope statement"),
      body: bi([
        "Əhatə bəyanatı layihənin nəyi daxil etdiyini, nəyi istisna etdiyini və təhvil veriləcək nəticələri təsvir edir. Ən çox problem məhz burada təsadüfən yaranır: \"təmir\" və ya \"tikinti\" sözləri fərqli başa düşülə bilər.",
        "Əhatə bəyanatı WBS ilə birbaşa bağlıdır: WBS-dəki hər paket əhatə bəyanatındakı bir təhvil elementinə uyğun gəlməlidir."
      ], [
        "The scope statement describes what the project includes, what it excludes and the deliverables to be handed over. Most disputes start here, when words like \"renovation\" are understood differently.",
        "The scope statement links directly to the WBS: every work package must map to a deliverable in the scope statement."
      ]),
      points: bi(["Daxil / istisna siyahısı", "Təhvil elementləri və qəbul meyarları", "Əhatə dəyişikliyinin nəzarəti"],
                 ["In-scope / out-of-scope lists", "Deliverables and acceptance criteria", "Scope change control"]),
      video: bi("YouTube-da axtarın: \"project scope statement example\"", "Search YouTube for: \"project scope statement example\"") },
    { id: "pmf-l4", title: bi("RACI matrisi və kommunikasiya planı", "The RACI matrix and communication plan"),
      body: bi([
        "RACI matrisi hər fəaliyyət üçün rolları göstərir: R (Responsible — icraçı), A (Accountable — məsuliyyət daşıyan, tək nəfər), C (Consulted — məsləhət verən), I (Informed — məlumatlandırılan).",
        "Kommunikasiya planı kimin, nəyi, nə vaxt və hansı vasitə ilə bildiyini müəyyən edir. Tikintidə həftəlik proqres iclası, aylıq hesabat və gündəlik qısa görüş adi formatdır."
      ], [
        "A RACI matrix shows roles for each activity: R (Responsible — does the work), A (Accountable — one person who owns the outcome), C (Consulted), I (Informed).",
        "A communication plan defines who informs whom, what, when and how. In construction, a weekly progress meeting, a monthly report and a daily short meeting are common formats."
      ]),
      points: bi(["Hər sətirdə yalnız bir A", "RACI matrisinin yaradılması", "Kommunikasiya matrisi: kim, nə, nə vaxt, necə"],
                 ["Only one A per row", "Building the RACI matrix", "Communication matrix: who, what, when, how"]),
      video: bi("YouTube-da axtarın: \"RACI matrix explained project management\"", "Search YouTube for: \"RACI matrix explained project management\"") }
  ],
  quiz: [
    { q: bi("Layihənin hansı mərhələsində layihə nizamnaməsi (charter) hazırlanır?", "In which phase is the project charter prepared?"),
      options: bi(["Başlanğıc", "Təhvil-bağlanma", "İcra", "Nəzarət"], ["Initiation", "Closeout", "Execution", "Control"]),
      correct: 0, explain: bi("Charter başlanğıc mərhələsində layihəni rəsmiləşdirir.", "The charter formalises the project in the initiation phase.") },
    { q: bi("Təsir/maraq xəritəsində yüksək təsirli və yüksək maraqlı tərəf necə idarə olunmalıdır?", "How should a high-power, high-interest stakeholder be managed?"),
      options: bi(["Ən yaxından, əvvəlcədən razılaşdırmaqla", "Yalnız hesabat göndərməklə", "Heç idarə olunmur", "Yalnız təhvildə məlumatlandırmaqla"],
                  ["Closely, agreeing early", "Only by sending reports", "They are not managed", "Only informed at handover"]),
      correct: 0, explain: bi("Yüksək təsir və maraq ciddi və erkən idarəetmə tələb edir.", "High power and interest require close and early management.") },
    { q: bi("RACI matrisində hər fəaliyyət üçün neçə \"A\" olmalıdır?", "How many \"A\" (Accountable) should each activity have in a RACI matrix?"),
      options: bi(["Bir", "İki", "Üç", "Heç biri"], ["One", "Two", "Three", "None"]),
      correct: 0, explain: bi("Məsuliyyət bölünməz olmalıdır — yalnız bir A.", "Accountability must not be split — only one A.") },
    { q: bi("Əhatə bəyanatında nə mütləq olmalıdır?", "What must a scope statement include?"),
      options: bi(["Daxil və istisna olunanlar", "Yalnız işçilərin adları", "Yalnız büdcə", "Yalnız hava proqnozu"],
                  ["What is included and excluded", "Only employee names", "Only the budget", "Only the weather forecast"]),
      correct: 0, explain: bi("Əhatə həm daxil, həm də istisnaları aydın göstərməlidir.", "Scope must clearly state both inclusions and exclusions.") },
    { q: bi("RACI-də \"C\" nəyi bildirir?", "What does \"C\" mean in RACI?"),
      options: bi(["Consulted — məsləhət verən", "Completed — tamamlanmış", "Controlled — nəzarətdə", "Cost — xərc"],
                  ["Consulted", "Completed", "Controlled", "Cost"]),
      correct: 0, explain: bi("C — qərardan əvvəl rəyi alınan tərəfdir.", "C is a party whose opinion is sought before a decision.") }
  ],
  finalTest: [
    { q: bi("Layihənin mərhələləri üçün düzgün ardıcıllıq hansıdır?", "Which is the correct order of project phases?"),
      options: bi(["Başlanğıc → Planlaşdırma → İcra → Nəzarət → Təhvil-bağlanma", "İcra → Başlanğıc → Nəzarət → Planlaşdırma → Təhvil", "Təhvil → İcra → Başlanğıc → Planlaşdırma → Nəzarət", "Planlaşdırma → Təhvil → Başlanğıc → İcra → Nəzarət"],
                  ["Initiation → Planning → Execution → Control → Closeout", "Execution → Initiation → Control → Planning → Closeout", "Closeout → Execution → Initiation → Planning → Control", "Planning → Closeout → Initiation → Execution → Control"]),
      correct: 0, explain: bi("Layihə məntiqi olaraq başlanğıcdan təhvilə doğru irəliləyir.", "A project logically moves from initiation to closeout.") },
    { q: bi("Maraqlı tərəflərin siyahısı hansı sənəddə saxlanılır?", "In which document are stakeholders recorded?"),
      options: bi(["Stakeholder register", "Qəbz kitabı", "Podratçının şəxsi jurnalı", "Şirkətin illik hesabatı"], ["Stakeholder register", "Receipt book", "A contractor's personal diary", "The company's annual report"]),
      correct: 0, explain: bi("Stakeholder register tərəflərin adı, rolu və idarəetmə yanaşmasını saxlayır.", "The stakeholder register records each party's name, role and engagement approach.") },
    { q: bi("Əhatə dəyişikliyi gəldikdə ilk addım nədir?", "When a scope change arrives, what is the first step?"),
      options: bi(["Təsirini qiymətləndirmək və rəsmi nəzarətdən keçirmək", "Dərhal icraya başlamaq", "Dəyişikliyi gizlətmək", "Yalnız sifarişçiyə zəng etmək"],
                  ["Assess the impact and pass it through formal change control", "Start work immediately", "Hide the change", "Just phone the client"]),
      correct: 0, explain: bi("Dəyişiklik vaxt, xərc və keyfiyyətə təsir edir, ona görə rəsmi qiymətləndirmə lazımdır.", "A change affects time, cost and quality, so it needs a formal impact assessment.") },
    { q: bi("RACI-də \"I\" nəyi bildirir?", "What does \"I\" mean in RACI?"),
      options: bi(["Informed — məlumatlandırılan", "Input — giriş", "Inspector — müfəttiş", "Issue — problem"], ["Informed", "Input", "Inspector", "Issue"]),
      correct: 0, explain: bi("I — qərar və ya nəticə barədə məlumat alan tərəfdir.", "I is a party that is kept informed of decisions or outcomes.") },
    { q: bi("Kommunikasiya planında aşağıdakılardan hansı olmalıdır?", "Which of the following belongs in a communication plan?"),
      options: bi(["Kim, nə, nə vaxt, hansı vasitə ilə", "Yalnız layihənin adı", "Yalnız işçilərin maaşları", "Yalnız hava şəraiti"],
                  ["Who, what, when, by which channel", "Only the project name", "Only salaries", "Only the weather"]),
      correct: 0, explain: bi("Kommunikasiya planı məlumat axınının dörd əsas elementini müəyyən edir.", "A communication plan defines the four core elements of information flow.") },
    { q: bi("Əhatə bəyanatındakı təhvil elementləri WBS ilə necə əlaqəlidir?", "How do scope deliverables relate to the WBS?"),
      options: bi(["Hər təhvil WBS-də bir paketə uyğun gəlir", "Əlaqəsi yoxdur", "WBS təhvildən sonra yazılır", "Yalnız büdcəyə baxır"],
                  ["Each deliverable maps to a WBS work package", "They are unrelated", "The WBS is written after handover", "It only looks at the budget"]),
      correct: 0, explain: bi("Əhatə və WBS uyğun olmalıdır — heç bir iş kənarda qalmamalıdır.", "Scope and WBS must match — no work should fall outside.") },
    { q: bi("Layihə nizamnaməsi (charter) hansı mərhələdə ən çox istifadə olunur?", "In which phase is the charter used the most?"),
      options: bi(["Başlanğıc və planlaşdırma", "Yalnız təhvil", "Yalnız icra zamanı", "Heç vaxt"], ["Initiation and planning", "Only at handover", "Only during execution", "Never"]),
      correct: 0, explain: bi("Charter layihənin səlahiyyət və məqsədini təyin edir və planlaşdırmanın əsasıdır.", "The charter sets the project's authority and objectives and underpins planning.") },
    { q: bi("Maraqlı tərəflərlə ünsiyyətdə əsas məqsəd nədir?", "What is the main goal of stakeholder communication?"),
      options: bi(["Gözləntiləri uyğunlaşdırmaq və risklərin erkən aşkarlanması", "Hər kəsi eyni məlumatla boğmaq", "Qərarları gizli saxlamaq", "Yalnız hesabat yazmaq"],
                  ["Align expectations and surface risks early", "Overload everyone with the same data", "Keep decisions secret", "Only write reports"]),
      correct: 0, explain: bi("Düzgün ünsiyyət gözləntiləri uyğunlaşdırır və problemləri gec olmadan göstərir.", "Good communication aligns expectations and surfaces problems before they grow.") },
    { q: bi("Yüksək maraqlı, aşağı təsirli tərəf üçün ən uyğun yanaşma hansıdır?", "What is the best approach for a high-interest, low-power stakeholder?"),
      options: bi(["Məlumatlandırmaq və rəyini almaq", "Tamamilə ignor etmək", "Qərar səlahiyyəti vermək", "Layihədən çıxarmaq"],
                  ["Keep informed and seek their input", "Ignore them completely", "Give them decision authority", "Remove them from the project"]),
      correct: 0, explain: bi("Bu tərəf layihəyə maraqlıdır, ona görə məlumatlandırılmalı və rəyi nəzərə alınmalıdır.", "They care about the project, so keep them informed and consider their feedback.") }
  ]
});

// ---------- EXCEL-ENG-101 · Mühəndislər üçün Excel ----------
Object.assign(DB.subjects["excel-eng-101"], {
  lessons: [
    { id: "exe-l1", title: bi("İnterfeys və mütləq/nisbi istinadlar", "Interface and absolute/relative references"),
      body: bi([
        "Excel-də hər xana A1 kimi sütun və sətir ünvanı ilə göstərilir. Formulun bir xanadan başqasına kopyalanması zamanı istinadlar dəyişir: bu nisbi istinaddır (A1).",
        "Dollar işarəsi ilə sabitlənmiş istinad ($A$1) kopyalanma zamanı dəyişmir. Qiymət cədvəli və ya əmsal kimi sabit dəyərlərə məhz belə istinad edilir."
      ], [
        "In Excel every cell has an address such as A1. When a formula is copied to another cell, relative references shift: this is a relative reference (A1).",
        "A reference fixed with dollar signs ($A$1) does not change when copied. Rates, coefficients and other constants are referenced this way."
      ]),
      points: bi(["A1 ünvanlama", "Nisbi (A1), mütləq ($A$1) və qarışıq ($A1) istinadlar", "F4 ilə istinad növünü dəyişmək"],
                 ["A1 addressing", "Relative (A1), absolute ($A$1) and mixed ($A1) references", "Switching reference type with F4"]),
      video: bi("YouTube-da axtarın: \"Excel absolute relative references F4\"", "Search YouTube for: \"Excel absolute relative references F4\"") },
    { id: "exe-l2", title: bi("SUM, SUMIF və COUNTIF", "SUM, SUMIF and COUNTIF"),
      body: bi([
        "SUM sütun və ya sətirdəki rəqəmləri toplayır. Real layihədə çox vaxt yalnız müəyyən kateqoriyanı toplamaq lazımdır: məsələn, yalnız \"Beton\" xərcləri.",
        "SUMIF(aralıq; şərt; toplanacaq_aralıq) şərtə uyğun sətirləri toplayır, COUNTIF isə şərtə uyğun xanaların sayını verir. Məsələn, neçə \"Gecikən\" fəaliyyət olduğunu sayır."
      ], [
        "SUM adds the numbers in a range. On real projects you often need to add only one category, for example only concrete costs.",
        "SUMIF(range; criteria; sum_range) adds rows that meet a condition; COUNTIF returns how many cells meet it, e.g. how many activities are \"Delayed\"."
      ]),
      points: bi(["SUM, SUMIF, COUNTIF sintaksisi", "Şərtdə mətn və rəqəm fərqi", "Kateqoriya əsasında xərc xülasəsi"],
                 ["SUM, SUMIF, COUNTIF syntax", "Text vs number criteria", "Cost summary by category"]),
      video: bi("YouTube-da axtarın: \"Excel SUMIF COUNTIF tutorial\"", "Search YouTube for: \"Excel SUMIF COUNTIF tutorial\"") },
    { id: "exe-l3", title: bi("SUMPRODUCT və VLOOKUP", "SUMPRODUCT and VLOOKUP"),
      body: bi([
        "SUMPRODUCT iki və ya daha çox aralığın müvafiq elementlərini vurub cəmləyir. Çəkili orta xərc (miqdar × vahid qiymət) məhz bu üsulla hesablanır.",
        "VLOOKUP cədvəldə açarı axtarır və həmin sətirdən digər sütunun dəyərini gətirir. Qiymət cədvəlindən vahid qiymətin əsas cədvələ çəkilməsi üçün idealdır. Tam uyğunluq üçün dördüncü arqument FALSE (və ya 0) yazılır."
      ], [
        "SUMPRODUCT multiplies matching elements of two or more ranges and adds them. A weighted cost (quantity × unit rate) is calculated this way.",
        "VLOOKUP searches a key in a table and returns a value from another column of the same row. It is ideal for pulling unit rates from a rate table. For exact matching, use FALSE (or 0) as the fourth argument."
      ]),
      points: bi(["SUMPRODUCT: çəkili cəm", "VLOOKUP: açar, sütun nömrəsi, FALSE", "Tam uyğunluq — #N/A xətasının səbəbi"],
                 ["SUMPRODUCT: weighted sum", "VLOOKUP: key, column index, FALSE", "Exact match — the cause of #N/A"]),
      video: bi("YouTube-da axtarın: \"Excel SUMPRODUCT and VLOOKUP exact match\"", "Search YouTube for: \"Excel SUMPRODUCT and VLOOKUP exact match\"") },
    { id: "exe-l4", title: bi("Şərti formatlaşdırma və sadə dashboard", "Conditional formatting and a simple dashboard"),
      body: bi([
        "Şərti formatlaşdırma xanaların rəngini qaydalara görə dəyişir. Gecikən fəaliyyətlər qırmızı, vaxtında olanlar yaşıl göstərilə bilər. Bu, böyük cədvəldə problemi bir baxışda görməyə imkan verir.",
        "Pivot cədvəl məlumatı qruplaşdırıb xülasə edir. Bu iki vasitəni birləşdirərək sadə bir proqres paneli qurmaq olar: əsas göstəricilər yuxarıda, detallar aşağıda."
      ], [
        "Conditional formatting changes cell colours by rules. Delayed activities can be red and on-time ones green, so problems are visible at a glance in a large table.",
        "A pivot table groups and summarises data. Combining both tools gives a simple progress panel: key indicators at the top, details below."
      ]),
      points: bi(["Qaydalar əsasında rəng", "Pivot cədvəl ilə qruplaşdırma", "Yuxarıda KPI, aşağıda detal"],
                 ["Rule-based colours", "Grouping with a pivot table", "KPIs at the top, details below"]),
      video: bi("YouTube-da axtarın: \"Excel conditional formatting pivot table dashboard\"", "Search YouTube for: \"Excel conditional formatting pivot table dashboard\"") }
  ],
  quiz: [
    { q: bi("Formulu kopyalayanda dəyişməyən istinad necə yazılır?", "How do you write a reference that does not change when a formula is copied?"),
      options: bi(["$A$1", "A1", "1A", "A$"], ["$A$1", "A1", "1A", "A$"]),
      correct: 0, explain: bi("Dollar işarəsi sütun və sətiri sabitləyir.", "Dollar signs lock the column and the row.") },
    { q: bi("Yalnız \"Beton\" kateqoriyasının xərclərini toplamaq üçün hansı funksiya ən uyğundur?", "Which function best adds only the costs of the \"Concrete\" category?"),
      options: bi(["SUMIF", "COUNT", "AVERAGE", "MAX"], ["SUMIF", "COUNT", "AVERAGE", "MAX"]),
      correct: 0, explain: bi("SUMIF şərtə uyğun sətirləri toplayır.", "SUMIF adds rows that match a condition.") },
    { q: bi("Miqdar × vahid qiymət əsasında çəkili cəmi hansı funksiya ilə hesablamaq olar?", "Which function calculates a weighted total of quantity × unit rate?"),
      options: bi(["SUMPRODUCT", "COUNTIF", "IF", "LEFT"], ["SUMPRODUCT", "COUNTIF", "IF", "LEFT"]),
      correct: 0, explain: bi("SUMPRODUCT müvafiq elementləri vurub toplayır.", "SUMPRODUCT multiplies matching elements and adds them.") },
    { q: bi("VLOOKUP-un dördüncü arqumenti FALSE olduqda nə olur?", "What happens when the fourth argument of VLOOKUP is FALSE?"),
      options: bi(["Tam uyğunluq axtarılır", "Təxmini uyğunluq axtarılır", "Nəticə tərsinə çevrilir", "Cədvəl silinir"],
                  ["An exact match is searched", "An approximate match is searched", "The result is reversed", "The table is deleted"]),
      correct: 0, explain: bi("FALSE tam uyğunluq deməkdir — təxmini axtarışdan fərqli olaraq səhv nəticə vermir.", "FALSE means exact match — unlike approximate search, it avoids wrong results.") },
    { q: bi("Gecikən fəaliyyətləri bir baxışda görmək üçün hansı vasitə ən uyğundur?", "Which tool is best for spotting delayed activities at a glance?"),
      options: bi(["Şərti formatlaşdırma", "Yalnız rəng seçmək", "Şriftin ölçüsünü dəyişmək", "Səhifənin sərhədləri"],
                  ["Conditional formatting", "Just picking a colour", "Changing font size", "Page borders"]),
      correct: 0, explain: bi("Şərti formatlaşdırma qaydalara görə avtomatik rəng verir.", "Conditional formatting colours cells automatically based on rules.") }
  ],
  finalTest: [
    { q: bi("$B$2 xanasındakı vahid qiymət sabit saxlanılmalıdır. Hansı istinad düzgündür?", "The unit rate in $B$2 must stay fixed. Which reference is correct?"),
      options: bi(["$B$2", "B2", "B$2", "2B"], ["$B$2", "B2", "B$2", "2B"]),
      correct: 0, explain: bi("Sütun və sətir hər iki tərəfdə dollarla sabitlənir.", "Both column and row are locked with dollar signs.") },
    { q: bi("Kateqoriya sütununda \"Armatur\" sözünün neçə dəfə olduğunu saymaq üçün hansı funksiya?", "Which function counts how many times \"Rebar\" appears in a category column?"),
      options: bi(["COUNTIF", "SUMIF", "VLOOKUP", "SUMPRODUCT"], ["COUNTIF", "SUMIF", "VLOOKUP", "SUMPRODUCT"]),
      correct: 0, explain: bi("COUNTIF şərtə uyğun xanaların sayını verir.", "COUNTIF returns the number of cells matching a condition.") },
    { q: bi("VLOOKUP-da 3-cü arqument nəyi bildirir?", "In VLOOKUP, what does the 3rd argument mean?"),
      options: bi(["Qaytarılacaq sütunun nömrəsi", "Axtarılan mətn", "Cədvəlin adı", "Xananın rəngi"],
                  ["The column number to return", "The text to search", "The table name", "The cell colour"]),
      correct: 0, explain: bi("Üçüncü arqument cədvəldə hansı sütundan dəyər götürüləcəyini göstərir.", "The third argument says which column of the table to return a value from.") },
    { q: bi("VLOOKUP #N/A xətası verirsə, ən çox rast gəlinən səbəb nədir?", "If VLOOKUP returns #N/A, what is the most common cause?"),
      options: bi(["Açar dəyər cədvəldə tam eyni yazılmayıb", "Excel-in tarixi səhvdir", "Xana çox genişdir", "Funksiya çox sürətlidir"],
                  ["The lookup key does not match exactly in the table", "Excel's date is wrong", "The cell is too wide", "The function is too fast"]),
      correct: 0, explain: bi("Boşluq, böyük-kiçik hərf və ya tip fərqi tam uyğunluğu pozur.", "Extra spaces, text-vs-number or a typo break an exact match.") },
    { q: bi("SUMPRODUCT(A2:A10; B2:B10) nəyi hesablayır?", "What does SUMPRODUCT(A2:A10; B2:B10) calculate?"),
      options: bi(["A və B sütunlarında müvafiq sətirlərin hasillərinin cəmini", "Yalnız A sütununun cəmini", "Ən böyük dəyəri", "Sətirlərin sayını"],
                  ["The sum of row-by-row products of columns A and B", "Only the total of column A", "The largest value", "The number of rows"]),
      correct: 0, explain: bi("Hər sətirdə A×B hesablanır və nəticələr toplanır.", "A×B is computed on each row and the results are added.") },
    { q: bi("Pivot cədvəlin əsas məqsədi nədir?", "What is the main purpose of a pivot table?"),
      options: bi(["Məlumatı qruplaşdırıb xülasə etmək", "Şəkil əlavə etmək", "Faylı şifrələmək", "Printeri idarə etmək"],
                  ["Group and summarise data", "Insert pictures", "Encrypt the file", "Control the printer"]),
      correct: 0, explain: bi("Pivot cədvəl böyük cədvəli kateqoriyalara görə xülasə edir.", "A pivot table summarises a large table by categories.") },
    { q: bi("Şərti formatlaşdırmanın üstünlüyü nədir?", "What is the advantage of conditional formatting?"),
      options: bi(["Dəyər dəyişəndə rəng avtomatik yenilənir", "Faylın ölçüsünü azaldır", "Formulları silir", "İnternetə qoşulur"],
                  ["Colours update automatically when values change", "It reduces file size", "It deletes formulas", "It connects to the internet"]),
      correct: 0, explain: bi("Qaydalar qurulduqdan sonra rəng dəyərlərlə birlikdə avtomatik dəyişir.", "Once rules are set, colours update with the values automatically.") },
    { q: bi("Dashboard üçün ən yaxşı təşkilat hansıdır?", "What is the best layout for a dashboard?"),
      options: bi(["Əsas göstəricilər yuxarıda, detallar aşağıda", "Hər şey bir xanada", "Ən aşağıda KPI-lar", "Rənglər olmadan"],
                  ["Key indicators at the top, details below", "Everything in one cell", "KPIs at the bottom", "No colours at all"]),
      correct: 0, explain: bi("Rəhbər göstəriciləri ilk baxışda görməlidir.", "Managers should see the key indicators first.") }
  ]
});
// ---------- EM-101 · Mühəndislər üçün Riyaziyyat ----------
Object.assign(DB.subjects["eng-math-101"], {
  stub: false,
  description: bi("Tikintidə hər gün istifadə olunan riyaziyyat: vahidlər, faiz, həcm, maillik və ölçmə nəticələrinin statistikası.", "The maths used every day on site: units, percentages, volumes, slopes and the statistics of measurements."),
  why: bi("Miqdarları səhv hesablamaq ən bahalı səhvlərdəndir: çox və ya az beton sifariş etmək, yanlış maillik. Bu fənn həmin hesablamaları etibarlı etməyi öyrədir.", "Wrong quantities are among the most expensive mistakes: ordering too much or too little concrete, or getting a slope wrong. This subject makes those calculations reliable."),
  outcomes: bi(
    ["Vahidləri düzgün çevirmək və faiz hesablamaq", "Sahə və həcmi (beton, qazıntı) hesablamaq", "Maillik və yüksəklik üçün triqonometriya tətbiq etmək", "Ölçmə nəticələrinin orta və standart sapmasını hesablamaq"],
    ["Convert units and calculate percentages correctly", "Calculate areas and volumes (concrete, excavation)", "Apply trigonometry to slopes and heights", "Calculate the mean and standard deviation of measurements"]),
  prerequisites: bi("Orta məktəb riyaziyyatı", "High-school mathematics"),
  skills: bi(["Vahid çevrilməsi", "Faiz və nisbət", "Həcm hesablaması", "Triqonometriya", "Statistika"], ["Unit conversion", "Percentages and ratios", "Volume calculation", "Trigonometry", "Statistics"]),
  applications: bi("Miqdar sifarişi, qazıntı və beton həcmi, səki və yol mailliyi, tikinti laboratoriya nəticələrinin təhlili.", "Quantity orders, excavation and concrete volumes, road and pavement gradients, analysis of laboratory results."),
  resources: [
    { title: "Advanced Engineering Mathematics", org: "Erwin Kreyszig (Wiley)", type: bi("Dərslik", "Textbook"), why: bi("Mühəndislik riyaziyyatının əsas istinad kitabıdır.", "The standard reference for engineering mathematics.") },
    { title: "ISO 80000 — Quantities and units", org: "ISO", type: bi("Standart", "Standard"), why: bi("Vahidlərin və kəmiyyət işarələrinin beynəlxalq qaydaları.", "International rules for units and quantity symbols.") }
  ],
  tasks: [
    { id: "em-t1", title: bi("Tapşırıq 1 — Beton həcmi və sifariş", "Task 1 — Concrete volume and order"),
      role: bi("Siz Junior Quantity Surveyor rolundasınız.", "You are a Junior Quantity Surveyor."),
      scenario: bi("Bir təbəqənin ölçüsü 12 m × 8 m, qalınlığı 250 mm-dir. Beton 10% itki ilə sifariş olunacaq. Həcmi hesablayın və neçə m³ sifariş edəcəyinizi göstərin.", "A slab measures 12 m × 8 m with a thickness of 250 mm. Concrete will be ordered with a 10% allowance for waste. Calculate the volume and state how many m³ you will order."),
      instructions: bi("Mm-ləri metrə çevirin, həcmi hesablayın, 10% itki əlavə edin və nəticəni yuvarlaqlaşdırın.", "Convert mm to m, calculate the volume, add a 10% allowance and round the result."),
      criteria: bi(["Vahid çevrilməsi düzgündür", "Həcm düzgün hesablanıb (12 × 8 × 0.25 = 24 m³)", "10% itki düzgün əlavə olunub (26.4 → 27 m³)"], ["Units are converted correctly", "Volume is correct (12 × 8 × 0.25 = 24 m³)", "10% allowance is added correctly (26.4 → 27 m³)"]),
      format: bi("Mətn cavabı (hesablama addımları ilə)", "Written answer (with calculation steps)"), time: bi("30 dəqiqə", "30 minutes") },
    { id: "em-t2", title: bi("Tapşırıq 2 — Səki mailliyi", "Task 2 — Pavement gradient"),
      role: bi("Siz Site Engineer rolundasınız.", "You are a Site Engineer."),
      scenario: bi("20 m uzunluğunda səkinin başlanğıcda yüksəkliyi 0.00 m, sonunda isə 0.40 m-dir. Maillik faizlə və dərəcə ilə nə qədərdir? Həmçinin 1:20 mailliyi olan səkinin 20 m-də yüksəkliyini hesablayın.", "A 20 m pavement rises from 0.00 m at the start to 0.40 m at the end. What is its gradient in percent and in degrees? Also, what is the height rise of a 1:20 gradient over 20 m?"),
      instructions: bi("Maillik = Δh / L. Faizə çevirmək üçün 100-ə vurun, dərəcə üçün arctan istifadə edin.", "Gradient = Δh / L. Multiply by 100 for percent; use arctan for degrees."),
      criteria: bi(["Maillik düzgün hesablanıb (2%)", "Dərəcə düzgündür (≈1.15°)", "1:20 mailliyində yüksəlmə düzgündür (1.00 m)"], ["Gradient is correct (2%)", "Angle is correct (≈1.15°)", "Rise for 1:20 is correct (1.00 m)"]),
      format: bi("Mətn cavabı", "Written answer"), time: bi("30 dəqiqə", "30 minutes") }
  ],
  lessons: [
    { id: "em-l1", title: bi("Vahidlər, nisbət və faiz", "Units, ratios and percentages"),
      body: bi(["Tikintidə ölçü vahidləri qarışdırılır: mm, sm, m, m² və m³. Hesablamadan əvvəl hamısını eyni vahidə çevirmək ən vacib addımdır.", "Faiz əlavəsi (məs. 10% itki) üçün miqdarı 1.10-a vurursunuz. Azalma üçün 0.90-a vurulur. Bu qayda sifariş və büdcə hesablarında hər gün işlənir."],
        ["Construction mixes units: mm, cm, m, m² and m³. Converting everything to one unit before calculating is the most important step.", "To add a 10% allowance multiply the quantity by 1.10; for a 10% reduction multiply by 0.90. You use this in orders and budgets every day."]),
      points: bi(["1 m = 1000 mm; 1 m³ = 1000 litr", "Faiz əlavəsi: ×(1 + p)", "Vahidi əvvəlcədən yoxlayın"], ["1 m = 1000 mm; 1 m³ = 1000 litres", "Adding a percentage: ×(1 + p)", "Check units first"]),
      video: bi("YouTube-da axtarın: \"unit conversion construction mm m m3\"", "Search YouTube for: \"unit conversion construction mm m m3\"") },
    { id: "em-l2", title: bi("Sahə və həcm", "Area and volume"),
      body: bi(["Düzbucaqlı sahə = en × uzunluq. Təbəqə və ya divar üçün həcm = sahə × qalınlıq. Məsələn, 5 m × 4 m təbəqə 0.15 m qalınlıqda 3 m³ beton tələb edir.", "Qazıntı həcmində trapezoidal kəsik üçün orta en və ya orta sahə üsulu istifadə olunur. Gil və qum kimi materiallar qazıntıdan sonra həcmi artırır (qabarma), buna görə sifariş üçün düzəliş lazımdır."],
        ["Rectangular area = width × length. Slab or wall volume = area × thickness. For example, a 5 m × 4 m slab 0.15 m thick needs 3 m³ of concrete.", "For excavation with a trapezoidal section, use the average area method. Soils swell after excavation, so an adjustment is needed for disposal and backfill orders."]),
      points: bi(["Həcm = sahə × qalınlıq", "Trapesiya və orta sahə üsulu", "Qabarma (swell) düzəlişi"], ["Volume = area × thickness", "Trapezoid and average-area method", "Swell adjustment"]),
      video: bi("YouTube-da axtarın: \"volume of concrete slab calculation\"", "Search YouTube for: \"volume of concrete slab calculation\"") },
    { id: "em-l3", title: bi("Triqonometriya: maillik və yüksəklik", "Trigonometry: slopes and heights"),
      body: bi(["Üçbucaq düşüncəsi tikintidə hər yerdədir: səkinin mailliyi, dam bucağı və ya hündürlük ölçüsü. Əsas düstur tan(θ) = qarşı / yan-dır.", "Faiz mailliyi ilə dərəcə fərqlidir: 10% maillik ≈ 5.7°. Layihə sənədində hansı vahidin istifadə olunduğunu həmişə yoxlayın."],
        ["Triangle thinking is everywhere on site: a pavement gradient, a roof pitch or a height measurement. The core formula is tan(θ) = opposite / adjacent.", "A percentage gradient is not the same as an angle: 10% ≈ 5.7°. Always check which unit the drawing uses."]),
      points: bi(["tan(θ) = qarşı / yan", "Faiz ↔ dərəcə çevrilməsi", "Sənəddəki vahidi yoxlayın"], ["tan(θ) = opposite / adjacent", "Percent ↔ degree conversion", "Check the unit on the drawing"]),
      video: bi("YouTube-da axtarın: \"trigonometry slope gradient percent to degrees\"", "Search YouTube for: \"trigonometry slope gradient percent to degrees\"") },
    { id: "em-l4", title: bi("Statistika: orta və standart sapma", "Statistics: mean and standard deviation"),
      body: bi(["Beton nümunələrinin möhkəmlik nəticələri bir-birindən fərqlənir. Orta (mean) mərkəzi dəyəri verir, standart sapma isə səpələnməni göstərir. Kiçik sapma prosesin sabit olduğunu bildirir.", "Median ekstrem dəyərlərə az həssasdır, buna görə bəzi ölçmələrdə ortanın yerinə median istifadə olunur."],
        ["Concrete cube strength results vary. The mean gives the central value; the standard deviation shows the spread. A small spread means a stable process.", "The median is less sensitive to extreme values, so it is sometimes used instead of the mean."]),
      points: bi(["Orta (mean) və median", "Standart sapma: səpələnmə", "Kiçik sapma = sabit proses"], ["Mean and median", "Standard deviation: spread", "Small spread = stable process"]),
      video: bi("YouTube-da axtarın: \"mean median standard deviation explained\"", "Search YouTube for: \"mean median standard deviation explained\"") }
  ],
  quiz: [
    { q: bi("1 m³ neçə litrdir?", "How many litres are in 1 m³?"), options: bi(["100", "1000", "10 000", "100 000"], ["100", "1000", "10 000", "100 000"]), correct: 1, explain: bi("1 m³ = 1000 dm³ = 1000 litr.", "1 m³ = 1000 dm³ = 1000 litres.") },
    { q: bi("Ölçüləri 5 m × 4 m, qalınlığı 0.15 m olan təbəqənin həcmi neçə m³-dür?", "What is the volume of a 5 m × 4 m slab, 0.15 m thick?"), options: bi(["0.3", "3", "3.5", "20"], ["0.3", "3", "3.5", "20"]), correct: 1, explain: bi("5 × 4 × 0.15 = 3 m³.", "5 × 4 × 0.15 = 3 m³.") },
    { q: bi("100 m³ materiala 10% əlavə etmək üçün miqdar neçə olur?", "What is 100 m³ with a 10% allowance added?"), options: bi(["10", "100", "110", "1010"], ["10", "100", "110", "1010"]), correct: 2, explain: bi("100 × 1.10 = 110 m³.", "100 × 1.10 = 110 m³.") },
    { q: bi("10% maillik təxminən neçə dərəcədir?", "Roughly how many degrees is a 10% gradient?"), options: bi(["1°", "5.7°", "10°", "45°"], ["1°", "5.7°", "10°", "45°"]), correct: 1, explain: bi("arctan(0.10) ≈ 5.7°.", "arctan(0.10) ≈ 5.7°.") },
    { q: bi("Standart sapma nəyi göstərir?", "What does the standard deviation show?"), options: bi(["Ortanın yerini", "Nəticələrin səpələnməsini", "Ən böyük dəyəri", "Ölçmə sayını"], ["The location of the mean", "The spread of results", "The largest value", "The number of measurements"]), correct: 1, explain: bi("Sapma dəyərlərin ortadan nə qədər uzaqlaşdığını göstərir.", "The deviation shows how far values lie from the mean.") }
  ],
  finalTest: [
    { q: bi("Sahəsi 30 m², qalınlığı 0.2 m olan döşəmə üçün neçə m³ beton lazımdır?", "How many m³ of concrete are needed for a 30 m² slab, 0.2 m thick?"), options: bi(["3", "6", "15", "60"], ["3", "6", "15", "60"]), correct: 1, explain: bi("30 × 0.2 = 6 m³.", "30 × 0.2 = 6 m³.") },
    { q: bi("Maillik 2% olan səkinin 50 m-də yüksəlməsi neçə metrdir?", "What is the rise over 50 m of a 2% gradient?"), options: bi(["0.5 m", "1 m", "2 m", "5 m"], ["0.5 m", "1 m", "2 m", "5 m"]), correct: 1, explain: bi("50 × 0.02 = 1 m.", "50 × 0.02 = 1 m.") },
    { q: bi("Vahidləri qarışdırmaq hansı səhvə səbəb olur?", "Mixing units leads to which kind of error?"), options: bi(["Miqdar və büdcə səhvi", "Yalnız rəng səhvi", "Heç bir təsiri yoxdur", "Yalnız tarix səhvi"], ["Quantity and budget errors", "Only colour errors", "No effect", "Only date errors"]), correct: 0, explain: bi("Yanlış vahid miqdarı bir neçə dəfə dəyişdirə bilər.", "A wrong unit can change a quantity by orders of magnitude.") },
    { q: bi("tan(θ) düsturunda θ bucağı üçün hansı nisbət istifadə olunur?", "In tan(θ), which ratio is used for the angle θ?"), options: bi(["Qarşı / yan", "Yan / hipotenuza", "Hipotenuza / qarşı", "Qarşı × yan"], ["Opposite / adjacent", "Adjacent / hypotenuse", "Hypotenuse / opposite", "Opposite × adjacent"]), correct: 0, explain: bi("tan(θ) = qarşı / yan tərəf.", "tan(θ) = opposite / adjacent side.") },
    { q: bi("Qazıntıdan sonra torpağın həcmi adətən necə dəyişir?", "How does the volume of soil usually change after excavation?"), options: bi(["Artır (qabarma)", "Dəyişmir", "Azalır həmişə", "Sıfır olur"], ["It increases (swell)", "It does not change", "It always decreases", "It becomes zero"]), correct: 0, explain: bi("Qazılmış torpaq boşluqlar yarandığı üçün həcmcə artır.", "Excavated soil expands because air gaps are created.") },
    { q: bi("Ortadan çox fərqlənən ekstrem dəyərlərə ən az həssas göstərici hansıdır?", "Which measure is least sensitive to extreme values?"), options: bi(["Median", "Orta (mean)", "Cəm", "Maksimum"], ["Median", "Mean", "Sum", "Maximum"]), correct: 0, explain: bi("Median sıralanmış ortadakı dəyərdir və ekstremlərdən az təsirlənir.", "The median is the middle value of ordered data and is less affected by outliers.") },
    { q: bi("Standart sapma kiçikdirsə, bu nə deməkdir?", "If the standard deviation is small, what does that mean?"), options: bi(["Proses sabitdir", "Proses pozulub", "Ölçmə yoxdur", "Orta sıfırdır"], ["The process is stable", "The process has broken down", "There are no measurements", "The mean is zero"]), correct: 0, explain: bi("Kiçik səpələnmə nəticələrin bir-birinə yaxın olduğunu göstərir.", "Small spread means results are close together.") },
    { q: bi("10% itki əlavə etməyin düzgün yolu hansıdır?", "What is the correct way to add a 10% allowance?"), options: bi(["Miqdarı 1.10-a vurmaq", "Miqdarı 0.10-a bölmək", "Miqdara 0.10 əlavə etmək", "Miqdarı 10-a bölmək"], ["Multiply the quantity by 1.10", "Divide by 0.10", "Add 0.10 to the quantity", "Divide by 10"]), correct: 0, explain: bi("Miqdar ×1.10 əlavə 10% verir.", "×1.10 adds 10%.") },
    { q: bi("Hər iki tapşırığın nəticəsi hansı ədədlə ifadə olunur?", "How should results of such tasks be expressed?"), options: bi(["Düzgün vahid və məntiqi yuvarlaqlaşdırma ilə", "Yalnız çarpaz xətlərlə", "Rəng kodu ilə", "Söz şəklində"], ["With correct units and sensible rounding", "Only with crossed lines", "By colour code", "In words only"]), correct: 0, explain: bi("Vahid və yuvarlaqlaşdırma sifarişin düzgün olması üçün vacibdir.", "Units and rounding are essential for the order to be correct.") }
  ]
});

// ---------- RCD-101 · Tikinti Çertyojlarının Oxunması ----------
Object.assign(DB.subjects["read-dwg-101"], {
  stub: false,
  description: bi("Plan, kəsik, fasad və detal çertyojlarını oxumaq, ölçüləri və simvolları düzgün başa düşmək.", "Read plans, sections, elevations and detail drawings; understand dimensions and symbols correctly."),
  why: bi("Çertyoj layihənin dili və müqavilənin texniki hissəsidir. Səhv oxunmuş çertyoj yanlış quraşdırmaya və yenidən işə səbəb olur.", "The drawing is the project's language and the technical part of the contract. A misread drawing leads to wrong installation and rework."),
  outcomes: bi(["Plan, kəsik və fasadı ayırd etmək", "Ölçü xətləri və miqyası oxumaq", "Ümumi tikinti simvollarını tanımaq", "Səviyyə (level) qeydlərini izləmək", "Tolerantlıq və detal işarələrini başa düşmək"], ["Tell plans, sections and elevations apart", "Read dimension lines and scale", "Recognise common construction symbols", "Follow level annotations", "Understand tolerances and detail references"]),
  prerequisites: bi("Yoxdur", "None"),
  skills: bi(["Plan oxuma", "Kəsik və fasad", "Ölçü və miqyas", "Simvollar", "Səviyyə qeydləri"], ["Plan reading", "Sections and elevations", "Dimensions and scale", "Symbols", "Level annotations"]),
  applications: bi("Site Engineer, QS və Planning Engineer üçün gündəlik bacarıq: quraşdırma, ölçmə, miqdar çıxarışı və icraya nəzarət.", "A daily skill for Site Engineers, QSs and Planning Engineers: setting out, measurement, quantity take-off and inspection."),
  resources: [
    { title: "ISO 128 — Technical drawings: general principles of presentation", org: "ISO", type: bi("Standart", "Standard"), why: bi("Çertyoj təqdimatının beynəlxalq əsas qaydaları.", "The international basic rules for drawing presentation.") },
    { title: "ASME Y14.5 — Dimensioning and Tolerancing", org: "ASME", type: bi("Standart", "Standard"), why: bi("Tolerantlıq və ölçü işarələrinin ən çox istifadə olunan standartı.", "The most widely used standard for tolerancing and dimension symbols.") }
  ],
  tasks: [
    { id: "rd-t1", title: bi("Tapşırıq 1 — Plan və kəsiyin uyğunluğu", "Task 1 — Matching a plan and a section"),
      role: bi("Siz Junior Site Engineer rolundasınız.", "You are a Junior Site Engineer."),
      scenario: bi("Sizə bir binanın birinci mərtəbə planı və A-A kəsiyi verilib. Kəsikdəki döşəmə səviyyəsi +0.00, tavan +3.20-dir. Planda divarın qalınlığı və otaqların ölçüləri var.", "You are given the ground-floor plan and section A-A of a building. The floor level in the section is +0.00 and the ceiling is +3.20. The plan shows wall thickness and room sizes."),
      instructions: bi("Planda kəsik xəttini tapın, kəsiyin hansı istiqamətə baxdığını müəyyən edin və otağın hündürlüyünü təsdiqləyin.", "Find the cutting line on the plan, identify the viewing direction and confirm the room height."),
      criteria: bi(["Kəsik xətti düzgün tapılıb", "Baxış istiqaməti göstərilib", "Hündürlük (3.20 m) təsdiqlənib"], ["Cutting line correctly located", "Viewing direction stated", "Height (3.20 m) confirmed"]),
      format: bi("Mətn cavabı", "Written answer"), time: bi("40 dəqiqə", "40 minutes") },
    { id: "rd-t2", title: bi("Tapşırıq 2 — Ölçü və miqyas yoxlaması", "Task 2 — Dimension and scale check"),
      role: bi("Siz QS Assistant rolundasınız.", "You are a QS Assistant."),
      scenario: bi("Çertyojda divarın uzunluğu 4500 yazılıb, miqyas 1:50-dir. Çertyoj kağızda ölçəndə divar 92 mm-dir. Ölçü ilə miqyas uyğundurmu?", "A drawing shows a wall length of 4500, at 1:50 scale. Measured on paper the wall is 92 mm. Do the dimension and the scale agree?"),
      instructions: bi("Ölçü vahidini (mm) və miqyası (1:50) yoxlayın. Kağızdakı ölçüdən real uzunluğu hesablayın.", "Check the unit (mm) and the scale (1:50). Calculate the real length from the paper measurement."),
      criteria: bi(["Real uzunluq hesablanıb (92 × 50 = 4600 mm)", "Uyğunsuzluq (4500 ↔ 4600) qeyd olunub", "Yoxlama üçün tövsiyə verilib"], ["Real length calculated (92 × 50 = 4600 mm)", "Mismatch (4500 vs 4600) noted", "A recommendation for checking is given"]),
      format: bi("Mətn cavabı", "Written answer"), time: bi("30 dəqiqə", "30 minutes") }
  ],
  lessons: [
    { id: "rd-l1", title: bi("Çertyoj növləri və layout", "Drawing types and layout"),
      body: bi(["Plan üfüqi kəsikdən baxışdır, kəsik şaquli kəsiyi göstərir, fasad xarici görünüşdür. Hər çertyojda başlıq bloku (title block) olur: layihə adı, rəqəm, revizya və tarix.", "Revizya nömrəsi ən vacib məlumatdır. İcraya həmişə son təsdiqlənmiş revizyanı götürün; köhnə nüsxə ilə işləmək ən çox rast gəlinən səhvdir."],
        ["A plan is a horizontal cut-view from above, a section shows a vertical cut, and an elevation shows the external face. Every drawing has a title block with project name, number, revision and date.", "The revision number is the most important field. Always work from the latest approved revision; using an old copy is one of the most common mistakes."]),
      points: bi(["Plan, kəsik, fasad fərqi", "Başlıq bloku məlumatları", "Son təsdiqlənmiş revizya"], ["Plan, section, elevation differences", "Title block information", "The latest approved revision"]),
      video: bi("YouTube-da axtarın: \"how to read construction drawings plan section elevation\"", "Search YouTube for: \"how to read construction drawings plan section elevation\"") },
    { id: "rd-l2", title: bi("Ölçülər və miqyas", "Dimensions and scale"),
      body: bi(["Ölçü rəqəmləri adətən mm ilə yazılır və vahid göstərilmir. Ölçü xətləri ölçülən elementə paralel olur. Çertyojdakı miqyas (məs. 1:50) kağızdakı uzunluğu real ölçüyə çevirmək üçündür.", "Çertyojdan ölçü götürmək əvəzinə daima yazılmış ölçüyə etibar edin. Əgər çertyoj ölçüsü ilə kağızdakı ölçü fərqlidirsə, bu barədə məlumat verin."],
        ["Dimension figures are usually in mm and the unit is not written. Dimension lines are parallel to the measured element. The scale (e.g. 1:50) converts paper length to real length.", "Always trust the written dimension rather than measuring the drawing. If a measured value differs from the written one, report it."]),
      points: bi(["Ölçü rəqəmləri: mm", "Miqyas: kağız × miqyas = real", "Yazılmış ölçü ölçülmüş ölçüdən üstündür"], ["Dimension figures in mm", "Scale: paper × scale = real", "Written dimension overrides measured dimension"]),
      video: bi("YouTube-da axtarın: \"architectural drawing scale dimensions tutorial\"", "Search YouTube for: \"architectural drawing scale dimensions tutorial\"") },
    { id: "rd-l3", title: bi("Səviyyələr və simvollar", "Levels and symbols"),
      body: bi(["Səviyyə (level) qeydləri (məs. +3.20, −0.15) bitmiş döşəmə, tavan və ya drenaj səviyyəsini göstərir. Müsbət və mənfi işarələr istinad nöqtəsinə nisbətən yuxarı və ya aşağı deməkdir.", "Simvollar (qapı, pəncərə, drenaj, ştutser) hər layihədə legend (açar) cədvəlində izah olunur. Legenddə olmayan simvolu təxmin etməyin — sorğu göndərin."],
        ["Level annotations (e.g. +3.20, −0.15) show finished floor, ceiling or drainage levels relative to a datum. Plus and minus mean above and below the datum.", "Symbols (door, window, drain, outlet) are explained in the legend on each project. Never guess a symbol that is not in the legend — raise an RFI."]),
      points: bi(["Səviyyə: istinad nöqtəsinə nisbətən", "Legend (açar cədvəli) həmişə yoxlanılır", "Təxmin etmək yox, sorğu (RFI)"], ["Levels are relative to the datum", "Always check the legend", "No guessing — raise an RFI"]),
      video: bi("YouTube-da axtarın: \"construction drawing symbols legend levels\"", "Search YouTube for: \"construction drawing symbols legend levels\"") },
    { id: "rd-l4", title: bi("Tolerantlıq və detallar", "Tolerances and details"),
      body: bi(["Tolerantlıq ölçünün icazə verilən sapmasıdır: məsələn 3000 ±5 mm. Strukturda və quraşdırmada tolerantlıq daha sıx olur. Detal çertyojları (məs. 1:10) birləşmənin necə yığılacağını göstərir.", "Detal işarəsi (ölçü ilə birlikdə dairə içində nömrə) detal çertyojunun harada olduğunu göstərir. Bu zənciri izləmək çertyojun tam oxunmasının əsasıdır."],
        ["Tolerance is the permitted deviation of a dimension, e.g. 3000 ±5 mm. Tolerances are tighter for structure and installation. Detail drawings (e.g. 1:10) show how a joint is assembled.", "A detail reference (a number in a circle) shows where the detail drawing is. Following this chain is essential for a full reading of the drawings."]),
      points: bi(["Tolerantlıq: ±", "Detal çertyojları (1:10 və s.)", "Detal işarəsinin izlənməsi"], ["Tolerance: ±", "Detail drawings (1:10 etc.)", "Following detail references"]),
      video: bi("YouTube-da axtarın: \"tolerance dimensioning explained\"", "Search YouTube for: \"tolerance dimensioning explained\"") }
  ],
  quiz: [
    { q: bi("Plan çertyojunda hansı baxış göstərilir?", "What view does a plan drawing show?"), options: bi(["Yuxarıdan, üfüqi kəsik", "Yandan şaquli kəsik", "Xarici fasad", "3D görünüş"], ["Top-down horizontal cut", "Side vertical section", "External elevation", "3D view"]), correct: 0, explain: bi("Plan üfüqi kəsikdən yuxarıya baxışdır.", "A plan is a horizontal cut viewed from above.") },
    { q: bi("İcraya hansı revizya əsas götürülür?", "Which revision should be used for construction?"), options: bi(["Son təsdiqlənmiş", "Ən köhnə", "Ən çox səhifəli", "Ən rəngli"], ["The latest approved", "The oldest", "The one with most pages", "The most colourful"]), correct: 0, explain: bi("Yalnız son təsdiqlənmiş revizya icra üçün etibarlıdır.", "Only the latest approved revision is valid for construction.") },
    { q: bi("Miqyas 1:50 olduqda kağızdakı 10 mm neçə mm real ölçüdür?", "At 1:50, what real length does 10 mm on paper represent?"), options: bi(["50 mm", "500 mm", "5 mm", "1000 mm"], ["50 mm", "500 mm", "5 mm", "1000 mm"]), correct: 1, explain: bi("10 × 50 = 500 mm.", "10 × 50 = 500 mm.") },
    { q: bi("+3.20 səviyyəsi nəyi göstərir?", "What does a +3.20 level mean?"), options: bi(["İstinad nöqtəsindən 3.20 m yuxarı", "3.20 sm aşağı", "3.20 kq", "Pəncərənin ölçüsü"], ["3.20 m above the datum", "3.20 cm below", "3.20 kg", "The window size"]), correct: 0, explain: bi("Müsbət işarə istinad nöqtəsindən yuxarıdır.", "A positive sign is above the datum.") },
    { q: bi("Legenddə olmayan simvol tapsanız nə etməlisiniz?", "If you find a symbol not in the legend, what should you do?"), options: bi(["Sorğu (RFI) göndərmək", "Təxmin edib icraya başlamaq", "Simvolu silmək", "Digər layihəyə baxmaq"], ["Raise an RFI", "Guess and start work", "Delete the symbol", "Look at another project"]), correct: 0, explain: bi("Təxmin səhvə və yenidən işə səbəb olur — sorğu düzgün addımdır.", "Guessing leads to errors and rework — an RFI is the right step.") }
  ],
  finalTest: [
    { q: bi("Ölçü xətti necə yerləşir?", "How is a dimension line placed?"), options: bi(["Ölçülən elementə paralel", "Ölçülən elementə perpendikulyar və kəsişən", "Şaquli, həmişə", "Ölçüsüz"], ["Parallel to the measured element", "Crossing it perpendicularly", "Always vertical", "Without measurement"]), correct: 0, explain: bi("Ölçü xətti elementə paralel çəkilir və ölçüləri açıq göstərir.", "Dimension lines are drawn parallel to the element they measure.") },
    { q: bi("Plan çertyojunda kəsik xətti harada göstərilir?", "Where is the cutting line shown on a plan?"), options: bi(["Planda, kəsiyin istiqamətini göstərən xətt", "Başlıq blokunda", "Legenddə", "Fasadda"], ["On the plan, showing the section direction", "In the title block", "In the legend", "On the elevation"]), correct: 0, explain: bi("Kəsik xətti planda çəkilir və baxış istiqamətini göstərir.", "The cutting line is drawn on the plan and shows the viewing direction.") },
    { q: bi("Miqyas 1:100, kağızdakı uzunluq 45 mm-dirsə, real uzunluq?", "At 1:100, a paper length of 45 mm is what real length?"), options: bi(["4.5 m", "45 m", "450 mm", "0.45 m"], ["4.5 m", "45 m", "450 mm", "0.45 m"]), correct: 0, explain: bi("45 × 100 = 4500 mm = 4.5 m.", "45 × 100 = 4500 mm = 4.5 m.") },
    { q: bi("Tolerantlıq ±5 mm nəyi bildirir?", "What does a tolerance of ±5 mm mean?"), options: bi(["Ölçü 5 mm sapma ilə qəbul olunur", "Ölçü 5 mm-dir sabit", "Ölçü 10 mm-dir", "Ölçü yoxdur"], ["The dimension is accepted with a 5 mm deviation", "The dimension is exactly 5 mm", "The dimension is 10 mm", "There is no dimension"]), correct: 0, explain: bi("± işarəsi icazə verilən sapmanı göstərir.", "The ± sign gives the permitted deviation.") },
    { q: bi("Detal işarəsi (dairə içində nömrə) nəyə işarə edir?", "What does a detail reference (number in a circle) point to?"), options: bi(["Ayrıca detal çertyojuna", "Qiymət siyahısına", "Təhlükəsizlik qaydasına", "Şəxsi qeydlərə"], ["A separate detail drawing", "A price list", "A safety rule", "Personal notes"]), correct: 0, explain: bi("Detal işarəsi məlumatın hansı çertyojda olduğunu göstərir.", "It points to the drawing that contains the detail.") },
    { q: bi("Səviyyə istinad nöqtəsi nə üçündür?", "What is a datum level used for?"), options: bi(["Bütün səviyyələri ölçmək üçün ümumi başlanğıc", "Rəngləri təyin etmək", "Maaşı hesablamaq", "Sənədi imzalamaq"], ["A common starting point for all levels", "Choosing colours", "Calculating salaries", "Signing the document"]), correct: 0, explain: bi("Bütün səviyyələr eyni istinaddan ölçülür.", "All levels are measured from the same reference.") },
    { q: bi("Çertyojda yazılmış ölçü ilə kağızda ölçülmüş ölçü fərqlənirsə nə etməlisiniz?", "If the written dimension and the measured paper dimension differ, what should you do?"), options: bi(["Yazılmış ölçüyə əsaslanıb fərqi qeyd etmək", "Kağızdakı ölçünü götürmək", "Heç nə etməmək", "Çertyojun səhifəsini kəsmək"], ["Rely on the written dimension and report the difference", "Use the measured paper value", "Do nothing", "Cut the page"]), correct: 0, explain: bi("Yazılmış ölçü üstündür; fərq ayrıca bildirilməlidir.", "The written dimension prevails; the difference must be reported.") },
    { q: bi("Başlıq bloku nədən ibarətdir?", "What does a title block contain?"), options: bi(["Layihə adı, rəqəm, revizya, tarix", "Yalnız rəng kodları", "Yalnız qiymətlər", "Heç nə"], ["Project name, number, revision, date", "Only colour codes", "Only prices", "Nothing"]), correct: 0, explain: bi("Başlıq bloku çertyojun kimliyini və versiyasını təsdiqləyir.", "The title block identifies the drawing and its version.") }
  ]
});
// ---------- FID-101 · FIDIC-in Əsasları ----------
Object.assign(DB.subjects["fidic-101"], {
  stub: false,
  description: bi("FIDIC müqavilə ailəsinin məntiqi: rollar, müddətlər, dəyişikliklər, iddialar (claims) və gecikmə cəzaları.", "The logic of the FIDIC contract family: roles, time limits, variations, claims and delay damages."),
  why: bi("Beynəlxalq tikinti layihələrinin çoxu FIDIC əsasında bağlanır. Müddət və bildiriş qaydalarını bilməyən mühəndis pul və vaxt itirir.", "Most international construction projects are contracted under FIDIC. An engineer who does not know the notice and time rules loses money and time."),
  outcomes: bi(["FIDIC nəşrlərini (Red, Yellow, Silver) fərqləndirmək", "Engineer, Employer və Contractor rollarını izah etmək", "Dəyişiklik (Variation) prosesini izləmək", "İddia (Claim) üçün bildiriş müddətini tətbiq etmək", "Gecikmə cəzası və Force Majeure məntiqini başa düşmək"], ["Distinguish FIDIC editions (Red, Yellow, Silver)", "Explain the roles of Engineer, Employer and Contractor", "Follow the Variation process", "Apply the notice period for a Claim", "Understand delay damages and force majeure logic"]),
  prerequisites: bi("Tikinti layihə idarəetməsinin əsasları (CPF-101 tövsiyə olunur)", "Construction project management basics (CPF-101 recommended)"),
  skills: bi(["Müqavilə oxuma", "Bildiriş müddətləri", "Dəyişiklik idarəetməsi", "Claim hazırlığı", "Gecikmə cəzası"], ["Contract reading", "Notice periods", "Variation management", "Claim preparation", "Delay damages"]),
  applications: bi("Contracts Engineer, Claims Manager, Project Manager və QS üçün: dəyişiklik qiymətləndirmə, iddia hazırlığı və müqavilə uyğunluğu.", "For Contracts Engineers, Claims Managers, Project Managers and QSs: variation valuation, claim preparation and contract compliance."),
  resources: [
    { title: "Conditions of Contract for Construction (Red Book), 2nd ed. 2017", org: "FIDIC", type: bi("Müqavilə şərtləri", "Contract conditions"), why: bi("Əsas nəşrdir; maddə nömrələri bu mətnə əsaslanır.", "The core edition; clause numbers in this subject refer to it.") },
    { title: "Conditions of Contract for Plant and Design-Build (Yellow Book), 2nd ed. 2017", org: "FIDIC", type: bi("Müqavilə şərtləri", "Contract conditions"), why: bi("Design-Build layihələrində rolların fərqini başa düşmək üçün.", "To understand role differences in design-build projects.") }
  ],
  tasks: [
    { id: "fd-t1", title: bi("Tapşırıq 1 — Dəyişiklik bildirişi", "Task 1 — Variation notice"),
      role: bi("Siz Contracts Engineer rolundasınız.", "You are a Contracts Engineer."),
      scenario: bi("Site-da sifarişçi əlavə bir çıxış (pilləkən) tələb edir. Bu, müqavilə işlərinə daxil deyil. Podratçı bu tələbi Engineer-ə yazılı olaraq çatdırmalıdır.", "On site the Employer asks for an extra staircase, which is outside the contract works. The Contractor must notify the Engineer in writing."),
      instructions: bi("Dəyişiklik üçün qısa yazılı bildiriş hazırlayın: tələbin mənbəyi, təsvir, təsirlər (vaxt və xərc), və Engineer-dən gözlənilən cavab.", "Draft a short written notice: source of the request, description, impact on time and cost, and the response expected from the Engineer."),
      criteria: bi(["Tələbin mənbəyi və tarixi göstərilib", "Vaxt və xərc təsiri qiymətləndirilib", "Engineer-dən cavab tələb olunub"], ["Source and date of the request stated", "Time and cost impact assessed", "A response from the Engineer is requested"]),
      format: bi("Mətn (bildiriş layihəsi)", "Text (draft notice)"), time: bi("40 dəqiqə", "40 minutes") },
    { id: "fd-t2", title: bi("Tapşırıq 2 — İddia (Claim) müddəti", "Task 2 — Claim time limit"),
      role: bi("Siz Claims Coordinator rolundasınız.", "You are a Claims Coordinator."),
      scenario: bi("Hadisə 1 martda baş verib və podratçı bunun iddia üçün əsas olduğunu 3 martda bilib. Podratçı bildirişi 2 aprel tarixində göndərib. FIDIC Red Book 2017-də bildiriş müddəti 28 gündür.", "The event happened on 1 March and the Contractor became aware of its claim basis on 3 March. The notice was sent on 2 April. Under FIDIC Red Book 2017 the notice period is 28 days."),
      instructions: bi("Bildirişin vaxtında olub-olmadığını yoxlayın. Müddəti 3 martdan (bu tarixdən) hesablayın. Mənbə maddəsini (cl. 20.2) qeyd edin və risk barədə tövsiyə verin.", "Check whether the notice was timely. Count the 28 days from 3 March. Cite the clause (cl. 20.2) and advise on the risk."),
      criteria: bi(["Müddət 3 martdan hesablanıb (son tarix 31 mart)", "Bildirişin gec olduğu qeyd olunub", "Risk və tövsiyə verilib (məs. əsaslandırma, üzr)"], ["Period counted from 3 March (deadline 31 March)", "Late notice identified", "Risk and recommendation given (e.g. justification, reservation of rights)"]),
      format: bi("Mətn cavabı", "Written answer"), time: bi("40 dəqiqə", "40 minutes") }
  ],
  lessons: [
    { id: "fd-l1", title: bi("FIDIC ailəsi", "The FIDIC family"),
      body: bi(["FIDIC (Beynəlxalq Müşavirlər Federasiyası) müqavilə şablonları hazırlayır. Red Book tikinti üçün, Yellow Book avadanlıq və design-build üçün, Silver Book isə açar təhvili (EPC/Turnkey) üçün istifadə olunur.", "Seçim layihənin risk bölgüsünü müəyyən edir. Layihə sifarişçisi dizaynı hansı tərəfin etdiyini bu seçimlə təyin edir."],
        ["FIDIC publishes model contracts. The Red Book is for construction, the Yellow Book for plant and design-build, and the Silver Book for EPC/turnkey projects.", "The choice determines how risk is shared. It also decides which party carries the design."]),
      points: bi(["Red, Yellow, Silver: fərq", "Seçim risk bölgüsünü dəyişir", "Dizayn məsuliyyəti"], ["Red, Yellow, Silver: differences", "The choice changes risk allocation", "Design responsibility"]),
      video: bi("YouTube-da axtarın: \"FIDIC Red Yellow Silver book explained\"", "Search YouTube for: \"FIDIC Red Yellow Silver book explained\"") },
    { id: "fd-l2", title: bi("Rollar: Employer, Contractor, Engineer", "Roles: Employer, Contractor, Engineer"),
      body: bi(["Employer (sifarişçi) müqaviləni bağlayır və ödəniş edir. Contractor (podratçı) işi görür. Engineer (Mühəndis, cl. 3) Employer adından idarə edir: təsdiq, sertifikat və dəyişiklik qərarları verir.", "Engineer qərar verərkən tərəflər arasında neytral olmalıdır. Onun qərarlarına etiraz müddəti və qaydası müqavilədə müəyyən olunur."],
        ["The Employer signs the contract and pays. The Contractor carries out the works. The Engineer (clause 3) administers the contract on the Employer's behalf: approvals, certificates and variation decisions.", "The Engineer must act impartially between the parties. Objection periods and procedures are set out in the contract."]),
      points: bi(["Employer: sifarişçi və ödəyici", "Engineer: təsdiq və sertifikat (cl. 3)", "Engineer-in qərarına etiraz qaydası"], ["Employer: client and payer", "Engineer: approvals and certificates (cl. 3)", "Procedure for objecting to Engineer's decisions"]),
      video: bi("YouTube-da axtarın: \"FIDIC roles employer contractor engineer\"", "Search YouTube for: \"FIDIC roles employer contractor engineer\"") },
    { id: "fd-l3", title: bi("Dəyişikliklər və iddialar", "Variations and claims"),
      body: bi(["Dəyişiklik (Variation, cl. 13) müqavilə işlərinin əhatəsini, keyfiyyətini və ya sırasını dəyişən tələbdir. Podratçı bu dəyişikliyin qiymətini və vaxt təsirini təqdim etməlidir.", "İddia (Claim, cl. 20) müqavilədən doğan hər hansı hüququn tələbidir. FIDIC 2017-də podratçı hadisəni öyrəndikdən sonra 28 gün ərzində bildiriş verməlidir. Bu müddət keçərsə hüquq itirilə bilər."],
        ["A Variation (clause 13) is a request that changes the scope, quality or sequence of the works. The Contractor must submit the price and time impact.", "A Claim (clause 20) is a request for any entitlement under the contract. Under FIDIC 2017 the Contractor must give notice within 28 days of becoming aware of the event. A late notice may lose the entitlement."]),
      points: bi(["Variation: cl. 13", "Claim: cl. 20, 28 gün bildiriş", "Müddəti keçmiş bildiriş hüququ itirə bilər"], ["Variation: cl. 13", "Claim: cl. 20, 28-day notice", "A late notice may lose the entitlement"]),
      video: bi("YouTube-da axtarın: \"FIDIC claims notice 28 days clause 20\"", "Search YouTube for: \"FIDIC claims notice 28 days clause 20\"") },
    { id: "fd-l4", title: bi("Gecikmə cəzası və Force Majeure", "Delay damages and force majeure"),
      body: bi(["Əgər podratçı müqavilə müddətini pozarsa, Employer gecikmə cəzası (delay damages, cl. 8.7) tələb edə bilər. Cəza məbləği adətən müqavilədə gündəlik məbləğ və maksimum həddlə göstərilir.", "Force Majeure (istisna hadisələr, cl. 18) podratçını müəyyən hallarda müddət uzadılması və xərc qaytarılması hüququ verir. Lakin bu hadisələr də dərhal bildirilməlidir."],
        ["If the Contractor fails to finish on time, the Employer may claim delay damages (clause 8.7). The contract usually sets a daily rate and a maximum cap.", "Exceptional events (force majeure, clause 18) can give the Contractor an extension of time and cost relief in defined cases. They too must be notified promptly."]),
      points: bi(["Delay damages: gündəlik məbləğ və üst hədd", "Force Majeure: cl. 18", "Hər iki halda bildiriş vacibdir"], ["Delay damages: daily rate and cap", "Force majeure: cl. 18", "Notice is essential in both cases"]),
      video: bi("YouTube-da axtarın: \"FIDIC delay damages force majeure explained\"", "Search YouTube for: \"FIDIC delay damages force majeure explained\"") }
  ],
  quiz: [
    { q: bi("Design-build layihələri üçün hansı FIDIC nəşri ən uyğundur?", "Which FIDIC edition is best suited to design-build projects?"), options: bi(["Yellow Book", "Red Book", "Silver Book", "Heç biri"], ["Yellow Book", "Red Book", "Silver Book", "None"]), correct: 0, explain: bi("Yellow Book avadanlıq və design-build üçündür.", "The Yellow Book is for plant and design-build.") },
    { q: bi("Engineer hansı maddədə təsvir olunur?", "Which clause describes the Engineer?"), options: bi(["Cl. 3", "Cl. 13", "Cl. 20", "Cl. 18"], ["Cl. 3", "Cl. 13", "Cl. 20", "Cl. 18"]), correct: 0, explain: bi("Engineer cl. 3-də təsvir olunur.", "The Engineer is described in clause 3.") },
    { q: bi("FIDIC Red Book 2017-də claim bildirişi üçün müddət nə qədərdir?", "What is the claim notice period under FIDIC Red Book 2017?"), options: bi(["7 gün", "14 gün", "28 gün", "90 gün"], ["7 days", "14 days", "28 days", "90 days"]), correct: 2, explain: bi("Hadisədən xəbərdar olduqdan sonra 28 gün.", "28 days after becoming aware of the event.") },
    { q: bi("Dəyişiklik (Variation) hansı maddədədir?", "Which clause covers Variations?"), options: bi(["Cl. 13", "Cl. 8.7", "Cl. 18", "Cl. 3"], ["Cl. 13", "Cl. 8.7", "Cl. 18", "Cl. 3"]), correct: 0, explain: bi("Dəyişikliklər cl. 13-dədir.", "Variations are in clause 13.") },
    { q: bi("Delay damages nəyə aiddir?", "What do delay damages relate to?"), options: bi(["Müqavilə müddətinin pozulması", "Ödənişin gecikməsi", "Podratçının maaşı", "Materialın rəngi"], ["Breach of the completion time", "Late payment", "The contractor's salary", "The colour of materials"]), correct: 0, explain: bi("Gecikmə cəzası müqavilə müddətinin pozulmasına görə tətbiq olunur.", "Delay damages apply when the completion time is breached.") }
  ],
  finalTest: [
    { q: bi("Silver Book hansı layihə modelinə uyğundur?", "Which project model suits the Silver Book?"), options: bi(["EPC / açar təhvili", "Yalnız ölçmə", "Yalnız icarə", "Yalnız təmir"], ["EPC / turnkey", "Measurement only", "Leasing only", "Repairs only"]), correct: 0, explain: bi("Silver Book EPC / açar təhvili layihələri üçündür.", "The Silver Book is for EPC / turnkey projects.") },
    { q: bi("Engineer-in rolu nədir?", "What is the Engineer's role?"), options: bi(["Employer adından təsdiq və sertifikat vermək", "Materialları özü almaq", "Maaş ödəmək", "Podratçını əvəz etmək"], ["Approve and certify on the Employer's behalf", "Buy materials itself", "Pay salaries", "Replace the Contractor"]), correct: 0, explain: bi("Engineer Employer adından idarəetmə və təsdiq işləri görür.", "The Engineer administers and approves on the Employer's behalf.") },
    { q: bi("Dəyişikliyin qiymətləndirilməsi üçün podratçı nəyi təqdim etməlidir?", "What must the Contractor submit to value a variation?"), options: bi(["Qiymət və vaxt təsiri", "Yalnız şəkil", "Yalnız imza", "Heç nə"], ["Price and time impact", "Only a photo", "Only a signature", "Nothing"]), correct: 0, explain: bi("Həm xərc, həm də vaxt təsiri təqdim olunmalıdır.", "Both cost and time impact must be submitted.") },
    { q: bi("Claim hüququnu itirməmək üçün ən vacib şey nədir?", "What is most important to avoid losing a claim entitlement?"), options: bi(["Müddətdə bildiriş vermək", "Daha çox səhifə yazmaq", "Gec imza atmaq", "Gözləmək"], ["Giving notice within the time limit", "Writing more pages", "Signing late", "Waiting"]), correct: 0, explain: bi("Müddət keçərsə hüquq itirilə bilər.", "Missing the time limit may lose the entitlement.") },
    { q: bi("Force Majeure hadisəsində podratçının ilk addımı nədir?", "What is the Contractor's first step after a force majeure event?"), options: bi(["Dərhal bildiriş vermək", "Gözləmək ta bitənə", "Sifarişçini təqsirləndirmək", "Heç nə"], ["Give prompt notice", "Wait until it ends", "Blame the Employer", "Do nothing"]), correct: 0, explain: bi("Hadisə barədə dərhal bildiriş tələb olunur.", "Prompt notification of the event is required.") },
    { q: bi("Gecikmə cəzasında hansı məlumat müqavilədə adətən olur?", "What does the contract usually specify for delay damages?"), options: bi(["Gündəlik məbləğ və üst hədd", "Podratçının rəngi", "Hava proqnozu", "Heç nə"], ["Daily rate and cap", "The Contractor's colour", "A weather forecast", "Nothing"]), correct: 0, explain: bi("Gündəlik məbləğ və maksimum hədd müqavilədə göstərilir.", "The daily rate and maximum cap are stated in the contract.") },
    { q: bi("Müqavilə maddələrinin nömrələri hansı nəşrdən asılıdır?", "Clause numbers depend on which thing?"), options: bi(["Müqavilənin nəşri və versiyası", "Layihənin rəngi", "Podratçının adı", "Hava"], ["The contract edition and version", "The project colour", "The Contractor's name", "The weather"]), correct: 0, explain: bi("Hər nəşrin maddə nömrələri fərqli ola bilər — həmişə istinad etdiyiniz nəşri yoxlayın.", "Each edition may number clauses differently — always check the edition you cite.") },
    { q: bi("İddia ilə dəyişiklik arasındakı əsas fərq nədir?", "What is the main difference between a claim and a variation?"), options: bi(["Dəyişiklik işin özünü dəyişir, iddia hüququn tələbidir", "Heç bir fərq yoxdur", "İddia həmişə ödənişsizdir", "Dəyişiklik yalnız podratçıya aiddir"], ["A variation changes the work; a claim asserts an entitlement", "There is no difference", "A claim is always unpaid", "A variation concerns only the Contractor"]), correct: 0, explain: bi("Dəyişiklik işin dəyişməsidir; iddia müqavilədən doğan tələbdir.", "A variation changes the work; a claim is a request based on the contract.") }
  ]
});

// ---------- CAP-CPM · Yekun Layihə: Layihə İdarəetmə Paketi ----------
Object.assign(DB.subjects["capstone-cpm"], {
  stub: false,
  description: bi("CPM ixtisasının yekun layihəsi: kiçik tikinti layihəsi üçün WBS, cədvəl, xərc xülasəsi, RACI və ünsiyyət planı.", "The CPM programme capstone: WBS, schedule, cost summary, RACI and communication plan for a small construction project."),
  why: bi("Yekun layihə bütün fənlərdə öyrənilənləri bir sənəddə birləşdirir. Real layihə paketinə bənzər nəticə göstərmək peşəkar portfelinizin ən güclü hissəsidir.", "The capstone brings everything from the programme into one deliverable. A result that resembles a real project package is the strongest part of a professional portfolio."),
  outcomes: bi(["Kiçik layihə üçün WBS və cədvəl hazırlamaq", "Kritik yolu və gecikməni təhlil etmək", "Xərc xülasəsi və proqres hesabatı yazmaq", "RACI və ünsiyyət planı qurmaq", "Bütün paketi peşəkar formada təqdim etmək"], ["Prepare a WBS and schedule for a small project", "Analyse the critical path and delay", "Write a cost summary and progress report", "Build a RACI and communication plan", "Present the full package professionally"]),
  prerequisites: bi("CPF-101, PMF-101, EXE-101, FID-101 və RCD-101 (və ya ekvivalent bilik)", "CPF-101, PMF-101, EXE-101, FID-101 and RCD-101 (or equivalent knowledge)"),
  skills: bi(["Layihə paketi", "Cədvəl və kritik yol", "Xərc xülasəsi", "RACI", "Təqdimat"], ["Project package", "Schedule and critical path", "Cost summary", "RACI", "Presentation"]),
  applications: bi("Portfel, işə müraciət və ya daxili layihə təqdimatı üçün real iş nümunəsi.", "A real work sample for a portfolio, job application or internal project presentation."),
  resources: [
    { title: "A Guide to the Project Management Body of Knowledge (PMBOK Guide), 7th ed.", org: "PMI", type: bi("Bələdçi", "Guide"), why: bi("Layihə idarəetməsinin əsas çərçivəsi.", "The core framework for project management.") },
    { title: "ISO 21500:2021 — Project, programme and portfolio management", org: "ISO", type: bi("Standart", "Standard"), why: bi("Layihə idarəetməsi üçün beynəlxalq təlimat.", "International guidance for project management.") }
  ],
  tasks: [
    { id: "cc-t1", title: bi("Tapşırıq 1 — Layihə paketi: WBS və cədvəl", "Task 1 — Project package: WBS and schedule"),
      role: bi("Siz Planning Engineer rolundasınız.", "You are a Planning Engineer."),
      scenario: bi("Üç mərtəbəli inzibati binanın konstruksiya işləri (qazıntı, bünövrə, sütun, döşəmə, divar) üçün layihə paketi hazırlanmalıdır. Müddət 120 iş günüdür.", "A project package is needed for the structural works (excavation, foundation, columns, slabs, walls) of a three-storey office building. Duration is 120 working days."),
      instructions: bi("WBS-i üç səviyyədə qurun, 12–15 fəaliyyət üçün asılılıqları təyin edin və kritik yolu hesablayın. Nəticəni Excel cədvəlində təqdim edin.", "Build a three-level WBS, define dependencies for 12–15 activities, and calculate the critical path. Present the result in an Excel sheet."),
      criteria: bi(["WBS 100% qaydasına uyğundur", "Asılılıqlar məntiqi və tam təyin olunub", "Kritik yol və müddət düzgün hesablanıb", "Excel cədvəli oxunaqlıdır"], ["WBS follows the 100% rule", "Dependencies are logical and complete", "Critical path and duration are correct", "The Excel sheet is readable"]),
      format: bi("Excel cədvəli + qısa izahat", "Excel sheet + short explanation"), time: bi("4 saat", "4 hours") },
    { id: "cc-t2", title: bi("Tapşırıq 2 — İcra hesabatı və təqdimat", "Task 2 — Progress report and presentation"),
      role: bi("Siz Project Controls Engineer rolundasınız.", "You are a Project Controls Engineer."),
      scenario: bi("Layihənin 40-cı günündə 3 fəaliyyət gecikir. Plan dəyəri (PV) 320, icra olunmuş iş (EV) 270 və faktiki xərc (AC) 300-dür. Rəhbərliyə qısa hesabat və RACI + ünsiyyət planı təqdim etməlisiniz.", "On day 40, three activities are late. Planned value (PV) is 320, earned value (EV) is 270 and actual cost (AC) is 300. You must present a short report to management with a RACI and communication plan."),
      instructions: bi("SPI = EV / PV və CPI = EV / AC hesablayın, gecikmənin kritik yola təsirini qeyd edin, bərpa tədbiri təklif edin. RACI cədvəli və kommunikasiya planı əlavə edin.", "Calculate SPI = EV / PV and CPI = EV / AC, state whether the delay affects the critical path, propose a recovery action, and attach a RACI and communication plan."),
      criteria: bi(["SPI ≈ 0.84 və CPI ≈ 0.90 düzgün hesablanıb", "Kritik yola təsir qiymətləndirilib", "Bərpa tədbiri konkret və ölçülə bilən təklif olunub", "RACI və kommunikasiya planı tamdır"], ["SPI ≈ 0.84 and CPI ≈ 0.90 correctly calculated", "Impact on the critical path assessed", "A concrete, measurable recovery action proposed", "RACI and communication plan are complete"]),
      format: bi("Qısa hesabat (1–2 səhifə)", "Short report (1–2 pages)"), time: bi("3 saat", "3 hours") }
  ],
  lessons: [
    { id: "cc-l1", title: bi("Yekun layihənin strukturu", "Structure of the capstone"),
      body: bi(["Yekun layihə dörd hissədən ibarətdir: WBS, cədvəl (kritik yol ilə), xərc xülasəsi və idarəetmə sənədləri (RACI, ünsiyyət planı). Hər hissə əvvəlki fənlərə uyğun gəlir.", "Təqdimat qısa və məntiqli olmalıdır: layihə haqqında qısa məlumat, əsas nəticələr, risklər və tövsiyələr. Rəqəmlərin izahı hər zaman yazılmalıdır."],
        ["The capstone has four parts: WBS, schedule with the critical path, cost summary, and management documents (RACI, communication plan). Each part maps to an earlier subject.", "The presentation should be short and logical: project overview, key results, risks and recommendations. Every number needs an explanation."]),
      points: bi(["Dörd hissə: WBS, cədvəl, xərc, sənədlər", "Hər hissə bir fənnə uyğundur", "Hər rəqəmin izahı"], ["Four parts: WBS, schedule, cost, documents", "Each part maps to a subject", "Every number is explained"]),
      video: bi("YouTube-da axtarın: \"construction project management package example\"", "Search YouTube for: \"construction project management package example\"") },
    { id: "cc-l2", title: bi("İcra hesabatı və EVM göstəriciləri", "Progress reporting and EVM indicators"),
      body: bi(["Earned Value Management (EVM) üç əsas dəyərə əsaslanır: PV (planlaşdırılmış dəyər), EV (qazanılmış dəyər) və AC (faktiki xərc). SPI = EV/PV cədvəli, CPI = EV/AC xərci ölçür.", "SPI və CPI 1-dən kiçikdirsə, uyğun olaraq gecikmə və ya xərc artımı var deməkdir. Bu rəqəmlər rəhbərliyə sadə dillə izah olunmalıdır."],
        ["Earned Value Management (EVM) uses three core values: PV (planned value), EV (earned value) and AC (actual cost). SPI = EV/PV measures schedule, CPI = EV/AC measures cost.", "If SPI or CPI is below 1, the project is behind schedule or over cost respectively. Explain these numbers to management in plain language."]),
      points: bi(["PV, EV, AC", "SPI = EV / PV", "CPI = EV / AC"], ["PV, EV, AC", "SPI = EV / PV", "CPI = EV / AC"]),
      video: bi("YouTube-da axtarın: \"earned value management EVM SPI CPI explained\"", "Search YouTube for: \"earned value management EVM SPI CPI explained\"") },
    { id: "cc-l3", title: bi("Təqdimat və sənəd keyfiyyəti", "Presentation and document quality"),
      body: bi(["Yaxşı layihə paketi oxucunu bir baxışda başa salır: başlıq, tarix, versiya, mənbə və məsuliyyət sahibi göstərilir. Cədvəllər vahidlərlə, qrafiklər isə başlıqla təqdim olunur.", "Son yoxlama siyahısı: rəqəmlər yoxlanılıb, asılılıqlar tam, kritik yol düzgün, RACI-də hər sətirdə yalnız bir A, ünsiyyət planı aydındır."],
        ["A good package lets the reader understand it at a glance: title, date, version, sources and owner are shown. Tables carry units, charts carry titles.", "Final checklist: numbers checked, dependencies complete, critical path correct, one A per RACI row, and a clear communication plan."]),
      points: bi(["Başlıq, tarix, versiya, məsuliyyət", "Son yoxlama siyahısı", "Rəqəmlərin və məntiqin yoxlanması"], ["Title, date, version, owner", "Final checklist", "Checking numbers and logic"]),
      video: bi("YouTube-da axtarın: \"how to present a project report professionally\"", "Search YouTube for: \"how to present a project report professionally\"") }
  ],
  quiz: [
    { q: bi("Yekun layihənin neçə əsas hissəsi var?", "How many main parts does the capstone have?"), options: bi(["Üç", "Dörd", "İki", "Altı"], ["Three", "Four", "Two", "Six"]), correct: 1, explain: bi("WBS, cədvəl, xərc və idarəetmə sənədləri — dörd hissə.", "WBS, schedule, cost and management documents — four parts.") },
    { q: bi("SPI nə ilə hesablanır?", "How is SPI calculated?"), options: bi(["EV / PV", "AC / EV", "PV / EV", "EV × AC"], ["EV / PV", "AC / EV", "PV / EV", "EV × AC"]), correct: 0, explain: bi("SPI = EV / PV cədvəl performansıdır.", "SPI = EV / PV measures schedule performance.") },
    { q: bi("CPI 1-dən kiçikdirsə nə deməkdir?", "What does a CPI below 1 mean?"), options: bi(["Xərc planı keçir", "Xərc planın altındadır", "Layihə vaxtından qabaqdadır", "Hesabat səhvdir"], ["Costs are over plan", "Costs are under plan", "The project is ahead of schedule", "The report is wrong"]), correct: 0, explain: bi("CPI < 1 olduqda real xərc qazanılmış dəyərdən çoxdur.", "When CPI < 1 the actual cost exceeds the earned value.") },
    { q: bi("RACI matrisinin hər sətirində neçə A olmalıdır?", "How many A should each RACI row have?"), options: bi(["Bir", "İki", "Üç", "Sıfır"], ["One", "Two", "Three", "Zero"]), correct: 0, explain: bi("Məsuliyyət tək nəfərdə olmalıdır.", "Accountability must sit with one person.") },
    { q: bi("Təqdimatda hər cədvəldə nə olmalıdır?", "What should every table in the presentation have?"), options: bi(["Vahidlər və mənbə", "Yalnız rəng", "Heç nə", "Şəkil"], ["Units and source", "Only colour", "Nothing", "A picture"]), correct: 0, explain: bi("Vahid və mənbə rəqəmlərin düzgün oxunmasını təmin edir.", "Units and a source make the numbers reliable and readable.") }
  ],
  finalTest: [
    { q: bi("PV = 500, EV = 400 olduqda SPI neçədir?", "If PV = 500 and EV = 400, what is SPI?"), options: bi(["0.8", "1.25", "0.5", "1.0"], ["0.8", "1.25", "0.5", "1.0"]), correct: 0, explain: bi("400 / 500 = 0.8.", "400 / 500 = 0.8.") },
    { q: bi("EV = 400, AC = 450 olduqda CPI neçədir?", "If EV = 400 and AC = 450, what is CPI?"), options: bi(["0.89", "1.13", "0.11", "1.00"], ["0.89", "1.13", "0.11", "1.00"]), correct: 0, explain: bi("400 / 450 ≈ 0.89.", "400 / 450 ≈ 0.89.") },
    { q: bi("Yekun WBS hansı qaydaya uyğun olmalıdır?", "The capstone WBS must follow which rule?"), options: bi(["100% qaydası", "Yalnız tarix qaydası", "Rəng qaydası", "Heç bir qayda"], ["The 100% rule", "Only a date rule", "A colour rule", "No rule"]), correct: 0, explain: bi("Hər səviyyə üst səviyyəni tam əhatə etməlidir.", "Each level must fully cover the level above.") },
    { q: bi("Kritik yol dəyişdikdə nə etmək lazımdır?", "When the critical path changes, what should you do?"), options: bi(["Cədvəli yenidən hesablamaq", "Köhnə cədvəli saxlamaq", "Kritik fəaliyyətləri silmək", "Heç nə"], ["Recalculate the schedule", "Keep the old schedule", "Delete critical activities", "Nothing"]), correct: 0, explain: bi("Kritik yol dinamikdir və hər dəyişiklik yenidən hesablanmalıdır.", "The critical path is dynamic; every change requires recalculation.") },
    { q: bi("Bərpa tədbiri necə olmalıdır?", "How should a recovery action be defined?"), options: bi(["Konkret və ölçülə bilən", "Ümumi və ölçülməz", "Təxirə salınmış", "Məsuliyyətsiz"], ["Concrete and measurable", "Vague and unmeasurable", "Postponed", "Without ownership"]), correct: 0, explain: bi("Hansı işin, kim tərəfindən, nə vaxt görüləcəyi göstərilməlidir.", "It should state what will be done, by whom and by when.") },
    { q: bi("Ünsiyyət planında olmalı olmayan element hansıdır?", "Which element does NOT belong in a communication plan?"), options: bi(["Kim və nə vaxt məlumat alır", "Hansı vasitə ilə", "Hər hansı şəxsi gündəlik", "Məlumatın növü"], ["Who receives information and when", "Through which channel", "A personal diary", "The type of information"]), correct: 2, explain: bi("Şəxsi gündəlik layihə kommunikasiyasının hissəsi deyil.", "A personal diary is not part of project communication.") },
    { q: bi("Gecikmənin kritik yola təsirini necə yoxlayırsınız?", "How do you check whether a delay affects the critical path?"), options: bi(["Floatu gecikmə ilə müqayisə etməklə", "Rəngə baxmaqla", "Hava proqnozu ilə", "Heç cür"], ["Comparing the float with the delay", "Looking at colours", "Using a weather forecast", "There is no way"]), correct: 0, explain: bi("Gecikmə float-u aşırsa kritik yola təsir edir.", "If the delay exceeds the float, it affects the critical path.") },
    { q: bi("Yekun paketin ən güclü xüsusiyyəti nədir?", "What is the strongest feature of a capstone package?"), options: bi(["Real layihəyə oxşar, izahlı və yoxlanmış nəticələr", "Ən çox səhifə", "Ən parlaq rənglər", "Ən qısa mətn"], ["Realistic, explained and checked results", "The most pages", "The brightest colours", "The shortest text"]), correct: 0, explain: bi("Portfel üçün keyfiyyət və izahlılıq say və görünüşdən daha vacibdir.", "For a portfolio, quality and explanation matter more than page count or looks.") }
  ]
});
// ---------- QAQC-101 · QA/QC-nin Əsasları ----------
Object.assign(DB.subjects["qaqc-101"], {
  lessons: [
    { id: "qa-l1", title: bi("QA və QC: fərq və keyfiyyət planı", "QA vs QC and the quality plan"),
      body: bi(["Keyfiyyət təminatı (QA) prosesə nəzarət edən sistemdir: necə işləyəcəyik, hansı standartlara əməl edəcəyik. Keyfiyyət nəzarəti (QC) isə nəticəni yoxlayır: düzgün alındımı?", "Keyfiyyət planı (Quality Plan) layihənin meyarlarını, məsuliyyətləri və yoxlama nöqtələrini təsvir edir. Plan olmadan yoxlama təsadüfi və sübutsuz qalır."],
        ["Quality assurance (QA) is the system that controls the process: how we will work and which standards we follow. Quality control (QC) checks the result: was it done right?", "The quality plan describes the criteria, responsibilities and inspection points. Without a plan, inspection is random and has no evidence."]),
      points: bi(["QA = proses, QC = nəticə", "Keyfiyyət planının məzmunu", "Yoxlama nöqtələri və məsuliyyət"], ["QA = process, QC = result", "What a quality plan contains", "Inspection points and responsibility"]),
      video: bi("YouTube-da axtarın: \"QA vs QC construction quality difference\"", "Search YouTube for: \"QA vs QC construction quality difference\"") },
    { id: "qa-l2", title: bi("ITP və yoxlama səviyyələri", "ITP and inspection levels"),
      body: bi(["İnspeksiya və Test Planı (ITP) hər iş növü üçün addımları, yoxlama nöqtələrini (Hold, Witness, Review) və qəbul meyarlarını göstərir. Hold nöqtəsində iş növbəti addıma keçmir, əvvəlcə müştəri və ya nəzarətçi təsdiq verməlidir.", "Witness nöqtəsində nəzarətçi iştirak edir, Review nöqtəsində isə sənəd yoxlanılır. Bu, hər nöqtənin ciddiliyini müəyyən edir."],
        ["An Inspection and Test Plan (ITP) lists steps, inspection points (Hold, Witness, Review) and acceptance criteria for each work type. At a Hold point work does not proceed until the client or supervisor approves.", "At a Witness point the inspector attends; at a Review point documents are checked. This defines the seriousness of each point."]),
      points: bi(["Hold: iş dayanır, təsdiq gözlənilir", "Witness: nəzarətçi iştirak edir", "Review: sənəd yoxlanılır"], ["Hold: work stops until approval", "Witness: the inspector attends", "Review: documents are checked"]),
      video: bi("YouTube-da axtarın: \"ITP hold witness point construction\"", "Search YouTube for: \"ITP hold witness point construction\"") },
    { id: "qa-l3", title: bi("Uyğunsuzluq (NCR) yaratmaq və təsnif etmək", "Creating and classifying a non-conformance (NCR)"),
      body: bi(["NCR (Non-Conformance Report) meyar ilə uyğunsuzluq olduqda yazılır. NCR-də nə baş verdiyi, harada, nə vaxt və kim tərəfindən aşkarlandığı konkret göstərilməlidir. Ümumi ifadə (\"keyfiyyət pisdir\") qəbuledilməzdir.", "Təsnifat adətən kritik, əsas və kiçik olur. Kritik uyğunsuzluq təhlükəsizliyə və ya konstruksiyaya təsir edir və dərhal dayandırma tələb edir."],
        ["An NCR is raised when work does not meet a criterion. It must state what happened, where, when and who found it. A vague statement such as \"quality is poor\" is not acceptable.", "Classification is usually critical, major or minor. A critical non-conformance affects safety or structure and requires immediate stop-work."]),
      points: bi(["NCR: konkret, izlənə bilən", "Təsnifat: kritik / əsas / kiçik", "Kritik hal — dərhal dayandırma"], ["NCR: specific and traceable", "Classification: critical / major / minor", "Critical case — immediate stop-work"]),
      video: bi("YouTube-da axtarın: \"non conformance report NCR construction example\"", "Search YouTube for: \"non conformance report NCR construction example\"") },
    { id: "qa-l4", title: bi("Səbəb analizi (5 Why) və sənədləşmə", "Root-cause analysis (5 Whys) and documentation"),
      body: bi(["5 Why üsulu əlamətdən başlayaraq \"niyə?\" sualını beş dəfə verir. Məqsəd simptomu yox, əsas səbəbi tapmaqdır. Məsələn, \"beton çatlayıb\" → nəm qarışıq → su ölçüsü yoxlanmayıb → ölçü cihazı yoxdur → təchizat planında nəzərə alınmayıb.", "Keyfiyyət sənədləri (qeydlər, sertifikatlar, NCR bağlanışı) izlənə bilən olmalıdır. Bağlanmamış NCR layihənin açıq riskidir."],
        ["The 5 Whys method starts from the symptom and asks \"why?\" five times. The aim is the root cause, not the symptom. For example: cracked concrete → wet mix → water not checked → no measuring tool → not in the supply plan.", "Quality records (logs, certificates, NCR closure) must be traceable. An open NCR is an open project risk."]),
      points: bi(["5 Why: simptomdan səbəbə", "Əsas səbəbə görə düzəliş", "Açıq NCR-lər izlənməlidir"], ["5 Whys: from symptom to cause", "Corrective action on the root cause", "Open NCRs must be tracked"]),
      video: bi("YouTube-da axtarın: \"5 whys root cause analysis example\"", "Search YouTube for: \"5 whys root cause analysis example\"") }
  ],
  quiz: [
    { q: bi("QC nəyi yoxlayır?", "What does QC check?"), options: bi(["Nəticəni", "Yalnız maaşları", "Hava proqnozunu", "Podratçının adını"], ["The result", "Only salaries", "The weather forecast", "The contractor's name"]), correct: 0, explain: bi("QC nəticənin meyarlara uyğunluğunu yoxlayır.", "QC checks the result against the criteria.") },
    { q: bi("ITP-də Hold nöqtəsi nəyi bildirir?", "What does a Hold point mean in an ITP?"), options: bi(["İş təsdiq olunana qədər dayanır", "İş sürətlə davam edir", "Heç bir yoxlama yoxdur", "Yalnız təhlükəsizlik"], ["Work stops until approved", "Work continues fast", "No inspection", "Safety only"]), correct: 0, explain: bi("Hold nöqtəsi keçilmədən iş növbəti addıma keçməməlidir.", "Work must not proceed past a Hold point without approval.") },
    { q: bi("NCR-də ən vacib məlumat hansıdır?", "What is the most important information in an NCR?"), options: bi(["Konkret uyğunsuzluq, yer və tarix", "Yalnız imza", "Yalnız şəkil", "Yalnız rəng"], ["The specific non-conformance, location and date", "Only a signature", "Only a photo", "Only a colour"]), correct: 0, explain: bi("İzlənə bilmək üçün konkret məlumat lazımdır.", "Specific data is needed for traceability.") },
    { q: bi("Kritik uyğunsuzluq üçün ən uyğun addım hansıdır?", "What is the right step for a critical non-conformance?"), options: bi(["Dərhal dayandırma", "Gözləmə", "Yalnız qeyd etmək", "Heç nə"], ["Immediate stop-work", "Wait", "Just note it", "Nothing"]), correct: 0, explain: bi("Təhlükəsizlik və konstruksiya riski varsa, iş dərhal dayandırılır.", "If safety or structural risk exists, work stops immediately.") },
    { q: bi("5 Why üsulunun məqsədi nədir?", "What is the goal of the 5 Whys?"), options: bi(["Əsas səbəbi tapmaq", "Simptomu gizlətmək", "Günahkar axtarmaq", "Sənədi dəyişmək"], ["Find the root cause", "Hide the symptom", "Find someone to blame", "Change the document"]), correct: 0, explain: bi("Məqsəd təkrarlanmanın qarşısını almaq üçün əsas səbəbi tapmaqdır.", "The aim is to find the root cause and prevent recurrence.") }
  ],
  finalTest: [
    { q: bi("Keyfiyyət planı nəyi müəyyən edir?", "What does a quality plan define?"), options: bi(["Meyarlar, məsuliyyət və yoxlama nöqtələri", "Yalnız büdcə", "Yalnız hava", "Yalnız işçi sayı"], ["Criteria, responsibilities and inspection points", "Only the budget", "Only the weather", "Only the headcount"]), correct: 0, explain: bi("Plan keyfiyyətin necə idarə olunacağını təsvir edir.", "The plan describes how quality will be managed.") },
    { q: bi("Witness nöqtəsində nə baş verir?", "What happens at a Witness point?"), options: bi(["Nəzarətçi iştirak edir", "Sənəd yoxlanılır", "İş dayanır", "Heç nə"], ["The inspector attends", "Documents are checked", "Work stops", "Nothing"]), correct: 0, explain: bi("Witness nöqtəsində nəzarətçi işin icrasını müşahidə edir.", "At a Witness point the inspector observes the work.") },
    { q: bi("Beton çatlayıbsa, hansı sual səbəb analizinin başlanğıcıdır?", "If concrete has cracked, which question starts the root-cause analysis?"), options: bi(["Niyə çatlayıb?", "Kim gülüb?", "Neçə gün qalıb?", "Rəng nədir?"], ["Why did it crack?", "Who laughed?", "How many days are left?", "What colour is it?"]), correct: 0, explain: bi("5 Why məhz \"niyə?\" sualı ilə başlayır.", "5 Whys starts with the question \"why?\".") },
    { q: bi("NCR bağlanmadan layihə nə vəziyyətdədir?", "While an NCR is open, what is the project's status?"), options: bi(["Açıq risk var", "Təhlükəsiz", "Tamamlanıb", "Heç bir risk yoxdur"], ["An open risk exists", "Safe", "Completed", "No risk"]), correct: 0, explain: bi("Açıq NCR həll olunmamış keyfiyyət riskidir.", "An open NCR is an unresolved quality risk.") },
    { q: bi("Keyfiyyət sənədlərində nə vacibdir?", "What matters in quality records?"), options: bi(["İzlənə bilmək", "Rəngli olmaq", "Qalın olmaq", "Gec yazılmaq"], ["Traceability", "Being coloured", "Being thick", "Being written late"]), correct: 0, explain: bi("Sənəd hər addımın kim, nə vaxt, nə üçün olduğunu göstərməlidir.", "A record must show who did what, when and why.") },
    { q: bi("QA və QC arasındakı əsas fərq nədir?", "What is the main difference between QA and QC?"), options: bi(["QA proses, QC nəticə üzərində işləyir", "Heç bir fərq yoxdur", "QA yalnız təhlükəsizlik üçündür", "QC yalnız büdcə üçündür"], ["QA works on the process, QC on the result", "There is no difference", "QA is only for safety", "QC is only for the budget"]), correct: 0, explain: bi("QA sistemi qurur, QC isə nəticəni yoxlayır.", "QA builds the system; QC checks the output.") },
    { q: bi("Uyğunsuzluq təsnifatında \"kiçik\" (minor) nə deməkdir?", "What does \"minor\" mean in non-conformance classification?"), options: bi(["Təhlükəsizliyə və konstruksiyaya təsiri yoxdur və ya az", "Yoxlanılmır", "Ən təhlükəlidir", "Layihəni dayandırır"], ["No or little effect on safety or structure", "It is not inspected", "It is the most dangerous", "It stops the project"]), correct: 0, explain: bi("Kiçik uyğunsuzluq düzəldilir, amma dərhal dayandırma tələb etmir.", "A minor non-conformance is corrected but does not require immediate stop-work.") },
    { q: bi("Düzəldici tədbir (corrective action) nəyə yönəlməlidir?", "At what should a corrective action be aimed?"), options: bi(["Əsas səbəbə", "Yalnız görünən hissəyə", "Yalnız sənədə", "Heç nəyə"], ["The root cause", "Only the visible part", "Only the paperwork", "Nothing"]), correct: 0, explain: bi("Əsas səbəb aradan qaldırılmasa, eyni problem təkrarlanacaq.", "If the root cause is not removed, the same problem will recur.") }
  ]
});

// ---------- MAT-101 · Tikinti Materialları ----------
Object.assign(DB.subjects["materials-101"], {
  stub: false,
  description: bi("Sement, beton, armatur və aqreqatlar: xüsusiyyətlər, sınaq nəticələrinin oxunması və material qəbulu.", "Cement, concrete, reinforcement and aggregates: properties, reading test results and material receipt."),
  why: bi("Material keyfiyyəti konstruksiyanın ömrünü müəyyən edir. Səhv material və ya səhv sınaq nəticəsi ən bahalı yenidən işlərə səbəb olur.", "Material quality determines the life of the structure. A wrong material or a misread test result causes the most expensive rework."),
  outcomes: bi(["Sement və beton qarışığının əsas göstəricilərini izah etmək", "Su/sement nisbətinin möhkəmliyə təsirini başa düşmək", "Armatur sinifləri və sertifikatlarını oxumaq", "Materialın qəbul yoxlamasını aparmaq", "Beton sınaq nəticələrini şərh etmək"], ["Explain the key properties of cement and concrete mix", "Understand the effect of water-cement ratio on strength", "Read reinforcement grades and certificates", "Perform material receiving checks", "Interpret concrete test results"]),
  prerequisites: bi("Yoxdur", "None"),
  skills: bi(["Beton qarışığı", "Armatur", "Aqreqat", "Sertifikat oxuma", "Sınaq nəticəsi"], ["Concrete mix", "Reinforcement", "Aggregates", "Certificate reading", "Test results"]),
  applications: bi("QA/QC Engineer, Site Engineer və Procurement üçün: material qəbulu, beton dökülməsi icazəsi və tədarük sənədlərinin yoxlanması.", "For QA/QC Engineers, Site Engineers and Procurement: material receipt, concrete pour approval and checking supply documents."),
  resources: [
    { title: "ACI 211.1 — Standard Practice for Selecting Proportions for Normal Concrete", org: "ACI", type: bi("Standart", "Standard"), why: bi("Beton qarışığının tərkibinin seçilməsi üçün əsas təlimat.", "Basic guidance for selecting concrete mix proportions.") },
    { title: "ASTM C150 — Standard Specification for Portland Cement", org: "ASTM", type: bi("Standart", "Standard"), why: bi("Portland sementinin xüsusiyyətlərinin standartı.", "The standard for Portland cement properties.") }
  ],
  tasks: [
    { id: "mt-t1", title: bi("Tapşırıq 1 — Beton sınağının şərhi", "Task 1 — Interpreting a concrete test"),
      role: bi("Siz QA/QC Engineer rolundasınız.", "You are a QA/QC Engineer."),
      scenario: bi("C30 sinifli betonun 7 günlük sınaq nəticələri: 21.5, 22.0, 19.8 MPa. Layihə tələbi 28 gün üçün 30 MPa-dır. Nümunələrin 7 günlük nəticəsi 28 günlük möhkəmliyi tam təyin etmir.", "7-day test results for C30 concrete: 21.5, 22.0, 19.8 MPa. The project requirement is 30 MPa at 28 days. A 7-day result does not fully determine the 28-day strength."),
      instructions: bi("Orta və ən aşağı nəticəni hesablayın. 7 günlük nəticənin 28 günlük qiymətləndirmədə nə ifadə etdiyini izah edin. Növbəti addımı təklif edin.", "Calculate the mean and the lowest result. Explain what a 7-day result does and does not tell about 28-day strength. Propose the next step."),
      criteria: bi(["Orta (≈21.1 MPa) və minimum (19.8) düzgündür", "7 günlük nəticənin məhdudiyyəti izah olunub", "28 günlük sınağın gözlənildiyi və ya əlavə tədbir təklif olunub"], ["Mean (≈21.1 MPa) and minimum (19.8) are correct", "The limit of a 7-day result is explained", "The 28-day test is awaited or additional action is proposed"]),
      format: bi("Mətn cavabı", "Written answer"), time: bi("40 dəqiqə", "40 minutes") },
    { id: "mt-t2", title: bi("Tapşırıq 2 — Material qəbulu: qərar", "Task 2 — Material receipt decision"),
      role: bi("Siz Site QA Inspector rolundasınız.", "You are a Site QA Inspector."),
      scenario: bi("Armatur partiyası (12 mm, 6 ton) gəldi. Sertifikat (MTC) yoxdur, bəzi çubuqlarda səth pası var. Layihə təsdiqli sinif tələb edir.", "A rebar batch (12 mm, 6 tonnes) has arrived. There is no Mill Test Certificate (MTC) and some bars show surface rust. The project requires an approved grade."),
      instructions: bi("Qəbul meyarlarını yoxlayın və qərar verin: qəbul, şərtli qəbul və ya rədd. Qərarınızı əsaslandırın və tədarükçüyə göndəriləcək tələbi yazın.", "Check the acceptance criteria and decide: accept, conditionally accept or reject. Justify the decision and write the request to the supplier."),
      criteria: bi(["Sertifikatsız partiya qəbul edilmir (və ya şərtli)", "Səth pası meyarı tətbiq olunub", "Tədarükçüyə konkret tələb yazılıb"], ["A batch without a certificate is not accepted (or only conditionally)", "The surface-rust criterion is applied", "A specific request to the supplier is written"]),
      format: bi("Qərar qeydi (1 səhifə)", "Decision record (1 page)"), time: bi("40 dəqiqə", "40 minutes") }
  ],
  lessons: [
    { id: "mt-l1", title: bi("Sement və beton qarışığı", "Cement and the concrete mix"),
      body: bi(["Beton sementin, suyun, aqreqatın və bəzən qatqıların qarışığıdır. Əsas göstərici su/sement (w/c) nisbətidir: nisbət artdıqca möhkəmlik azalır, çünki artıq su boşluq yaradır.", "Çökmə (slump) betonun axıcılığını ölçür. Layihə tələbinə uyğun slump olmalıdır: çox axıcı beton ayrılmağa, az axıcı isə tökülməyə səbəb olur."],
        ["Concrete is a mix of cement, water, aggregate and sometimes admixtures. The key ratio is water-cement (w/c): as it rises, strength falls, because extra water creates voids.", "Slump measures workability. It must match the specification: too fluid concrete segregates, too stiff concrete is hard to place."]),
      points: bi(["w/c artdıqca möhkəmlik azalır", "Slump: axıcılıq", "Qarışığın layihə tələbinə uyğunluğu"], ["Higher w/c means lower strength", "Slump: workability", "Mix must match the specification"]),
      video: bi("YouTube-da axtarın: \"water cement ratio concrete strength slump test\"", "Search YouTube for: \"water cement ratio concrete strength slump test\"") },
    { id: "mt-l2", title: bi("Armatur və sınıflar", "Reinforcement and grades"),
      body: bi(["Armatur (rebar) betonun dartılmaya davamlılığını təmin edir. Çubuqların diametri, sinfi və səth vəziyyəti layihə sənədinə uyğun olmalıdır. Sinif (məs. B500) çubuğun axma möhkəmliyini göstərir.", "Hər partiya üçün Mill Test Certificate (MTC) tələb olunur. Sertifikatda kimyəvi tərkib və mexaniki xassələr olur. Sertifikatı olmayan partiya izlənə bilmir."],
        ["Reinforcement (rebar) carries tensile loads in concrete. Bar diameter, grade and surface condition must match the drawings. The grade (e.g. B500) indicates the yield strength.", "Each batch needs a Mill Test Certificate (MTC) with chemical composition and mechanical properties. A batch without one cannot be traced."]),
      points: bi(["Diametr, sinif, səth", "MTC: hər partiya üçün", "Sertifikatsız partiya izlənə bilmir"], ["Diameter, grade, surface", "MTC for every batch", "A batch without MTC cannot be traced"]),
      video: bi("YouTube-da axtarın: \"rebar grade MTC mill test certificate explained\"", "Search YouTube for: \"rebar grade MTC mill test certificate explained\"") },
    { id: "mt-l3", title: bi("Aqreqatlar və nümunə götürmə", "Aggregates and sampling"),
      body: bi(["Aqreqat (qum, çınqıl) betonun 70–80%-ni təşkil edir. Dənə ölçüsü, təmizlik (lil və üzvi qarışıqlar) və rütubət yoxlanmalıdır. Rütubət su/sement nisbətinə birbaşa təsir edir.", "Nümunə götürmə üçün təsadüfi və təmsilçi olmalıdır: bir çəlləkdən deyil, partiyanın müxtəlif yerlərindən. Səhv nümunə götürmə yaxşı materialı pis göstərə bilər."],
        ["Aggregates (sand, gravel) make up 70–80% of concrete. Grading, cleanliness (silt and organic matter) and moisture must be checked. Moisture directly affects the w/c ratio.", "Sampling must be random and representative: from different parts of the batch, not from one spot. Poor sampling can make good material look bad."]),
      points: bi(["Dənə ölçüsü və təmizlik", "Rütubət w/c-ni dəyişir", "Təmsilçi nümunə götürmə"], ["Grading and cleanliness", "Moisture changes the w/c", "Representative sampling"]),
      video: bi("YouTube-da axtarın: \"aggregate sampling concrete moisture content\"", "Search YouTube for: \"aggregate sampling concrete moisture content\"") },
    { id: "mt-l4", title: bi("Material qəbulu və sınaq nəticəsinin şərhi", "Material receipt and reading test results"),
      body: bi(["Qəbul prosesi: sənədlərin yoxlanması (sertifikat, partiya nömrəsi), vizual baxış, tələb olunan halda sınaq. Uyğunsuzluq varsa material karantinə alınır və qərar verilənə qədər işə buraxılmır.", "Sınaq nəticələrini şərh edərkən orta, minimum və tələb olunan dəyərlə müqayisə vacibdir. Tək bir zəif nəticə bəzən nümunə götürmə səhvidir, amma bu ehtimal sənədləşdirilməlidir."],
        ["Receipt process: check documents (certificate, batch number), visual inspection, and testing when required. If non-conforming, material is quarantined and not used until a decision is made.", "When reading test results compare the mean, the minimum and the required value. A single weak result may be a sampling error, but this must be documented."]),
      points: bi(["Qəbul: sənəd, vizual, sınaq", "Karantin: uyğunsuz material", "Ortadan çox minimum da vacibdir"], ["Receipt: documents, visual, testing", "Quarantine non-conforming material", "The minimum matters as well as the mean"]),
      video: bi("YouTube-da axtarın: \"material receiving inspection construction quarantine\"", "Search YouTube for: \"material receiving inspection construction quarantine\"") }
  ],
  quiz: [
    { q: bi("Su/sement nisbəti artdıqca nə olur?", "As the water-cement ratio rises, what happens?"), options: bi(["Möhkəmlik azalır", "Möhkəmlik artır", "Heç bir təsir yoxdur", "Beton daha möhkəm olur"], ["Strength falls", "Strength rises", "No effect", "Concrete gets stronger"]), correct: 0, explain: bi("Artıq su boşluqlar yaradır və möhkəmliyi azaldır.", "Extra water creates voids and reduces strength.") },
    { q: bi("Çökmə (slump) nəyi ölçür?", "What does slump measure?"), options: bi(["Betonun axıcılığını", "Betonun rəngini", "Sementin qiymətini", "Armaturun uzunluğunu"], ["Workability of concrete", "The colour of concrete", "The price of cement", "The length of rebar"]), correct: 0, explain: bi("Slump betonun yerləşdirilmə asanlığını göstərir.", "Slump shows how easily concrete can be placed.") },
    { q: bi("Hər armatur partiyası üçün hansı sənəd tələb olunur?", "Which document is required for each rebar batch?"), options: bi(["Mill Test Certificate (MTC)", "Ezamiyyət vərəqəsi", "Reklam", "Qonaq siyahısı"], ["Mill Test Certificate (MTC)", "Travel slip", "Advertisement", "Guest list"]), correct: 0, explain: bi("MTC partiyanın kimyəvi və mexaniki xassələrini təsdiqləyir.", "The MTC confirms the batch's chemical and mechanical properties.") },
    { q: bi("Aqreqatın rütubəti nəyə təsir edir?", "What does aggregate moisture affect?"), options: bi(["Su/sement nisbətinə", "Binanın rənginə", "Təhlükəsizlik nişanlarına", "Ofis ödənişinə"], ["The water-cement ratio", "The colour of the building", "Safety signs", "Office payments"]), correct: 0, explain: bi("Aqreqatdakı su qarışıqdakı əlavə suya çevrilir.", "Water held in aggregate becomes extra mix water.") },
    { q: bi("Qəbul zamanı uyğunsuz material necə işlənməlidir?", "How should non-conforming material be handled at receipt?"), options: bi(["Karantinə alınmalı və qərar gözləməlidir", "Dərhal işə buraxılmalıdır", "Atılmalıdır, sənədləşdirilmədən", "Gizlədilməlidir"], ["Quarantined until a decision", "Used immediately", "Thrown away without records", "Hidden"]), correct: 0, explain: bi("Karantin uyğunsuz materialın səhvən işə düşməsinin qarşısını alır.", "Quarantine prevents non-conforming material from being used by mistake.") }
  ],
  finalTest: [
    { q: bi("Betonun möhkəmliyini artırmaq üçün əsas tədbir hansıdır?", "What is a key measure to increase concrete strength?"), options: bi(["Su/sement nisbətini azaltmaq", "Suyu artırmaq", "Qumu çıxarmaq", "Kürləməni dayandırmaq"], ["Reduce the water-cement ratio", "Add more water", "Remove the sand", "Stop curing"]), correct: 0, explain: bi("Az su ilə daha sıx struktur alınır və möhkəmlik artır.", "Less water gives a denser structure and higher strength.") },
    { q: bi("Sınaq nəticələri: 32, 34, 29 MPa. Orta neçədir?", "Test results: 32, 34, 29 MPa. What is the mean?"), options: bi(["31.7", "32", "34", "29"], ["31.7", "32", "34", "29"]), correct: 0, explain: bi("(32 + 34 + 29) / 3 = 95 / 3 ≈ 31.7 MPa.", "(32 + 34 + 29) / 3 = 95 / 3 ≈ 31.7 MPa.") },
    { q: bi("Armatur sinifi nəyi göstərir?", "What does a rebar grade indicate?"), options: bi(["Axma möhkəmliyini", "Çubuğun rəngini", "Satış qiymətini", "Anbar nömrəsini"], ["Yield strength", "The colour of the bar", "The sale price", "The warehouse number"]), correct: 0, explain: bi("Sinif çubuğun mexaniki xassəsini təyin edir.", "The grade defines the mechanical property of the bar.") },
    { q: bi("Nümunə götürmənin ən düzgün yolu hansıdır?", "What is the most correct way to take a sample?"), options: bi(["Partiyanın müxtəlif yerlərindən təsadüfi", "Yalnız ən yaxşı yerdən", "Yalnız çıxışda", "Heç bir qayda yoxdur"], ["Randomly from different parts of the batch", "Only from the best spot", "Only at the exit", "There is no rule"]), correct: 0, explain: bi("Təmsilçi nümunə partiyanın real vəziyyətini göstərir.", "A representative sample shows the true state of the batch.") },
    { q: bi("Tək bir aşağı sınaq nəticəsi nə deməkdir?", "What can a single low test result mean?"), options: bi(["Nümunə və ya sınaq səhvi ola bilər, sənədləşdirilməlidir", "Mütləq material pisdir", "Heç bir əhəmiyyəti yoxdur", "Sınaq silinir"], ["It may be a sampling or testing error; document it", "The material is definitely bad", "It means nothing", "Delete the test"]), correct: 0, explain: bi("Səbəbi araşdırmadan qərar vermək düzgün deyil; hər şey sənədləşdirilir.", "Do not decide without investigating; document everything.") },
    { q: bi("Sementin xüsusiyyətləri üçün hansı standart istinad olunur?", "Which standard is referenced for Portland cement properties?"), options: bi(["ASTM C150", "ISO 128", "ASME Y14.5", "ISO 31000"], ["ASTM C150", "ISO 128", "ASME Y14.5", "ISO 31000"]), correct: 0, explain: bi("ASTM C150 Portland sementinin spesifikasiyasıdır.", "ASTM C150 is the specification for Portland cement.") },
    { q: bi("Material qəbulunda ilk addım nədir?", "What is the first step in material receipt?"), options: bi(["Sənədlərin yoxlanması", "Materialın satılması", "Rənginin dəyişdirilməsi", "Daşınma"], ["Checking the documents", "Selling the material", "Changing its colour", "Moving it"]), correct: 0, explain: bi("Sənəd və partiya nömrəsi yoxlanmadan material izlənə bilməz.", "Without document and batch checks, material cannot be traced.") },
    { q: bi("Beton sınaq nümunəsi götürülərkən hansı dəyər yazılmalıdır?", "What must be recorded when a concrete test sample is taken?"), options: bi(["Tarix, yer, partiya və slump", "Yalnız rəng", "Yalnız çəki", "Heç nə"], ["Date, location, batch and slump", "Only colour", "Only weight", "Nothing"]), correct: 0, explain: bi("Tam izlənmə üçün nümunənin kimliyi və şəraiti yazılmalıdır.", "For full traceability the sample's identity and conditions must be recorded.") }
  ]
});

// ---------- DOC-101 · Mühəndis Sənədləşməsi ----------
Object.assign(DB.subjects["docs-101"], {
  stub: false,
  description: bi("Layihə sənədləşməsi: RFI, transmittal, sənəd reyestri, revizya nəzarəti və as-built çertyojlar.", "Project documentation: RFIs, transmittals, the document register, revision control and as-built drawings."),
  why: bi("Sənədsiz iş yoxdur: nə edildiyini, kim tərəfindən və hansı versiya ilə olduğunu sübut edən yalnız sənəddir. Pis sənədləşmə claim-lərin və mübahisələrin əsas səbəbidir.", "Work without records cannot be proven. Poor documentation is a main source of claims and disputes."),
  outcomes: bi(["Sənəd reyestri (Document Register) qurmaq", "RFI (məlumat sorğusu) yazmaq", "Transmittal (göndərmə qeydi) hazırlamaq", "Revizya və adlandırma qaydalarını tətbiq etmək", "As-built sənədlərin hazırlanmasını izləmək"], ["Build a Document Register", "Write a Request for Information (RFI)", "Prepare a transmittal", "Apply revision and naming conventions", "Track preparation of as-built documents"]),
  prerequisites: bi("Yoxdur", "None"),
  skills: bi(["Sənəd reyestri", "RFI", "Transmittal", "Revizya nəzarəti", "As-built"], ["Document register", "RFI", "Transmittal", "Revision control", "As-built"]),
  applications: bi("Document Controller, Contracts Engineer, Site Engineer və Project Coordinator üçün gündəlik iş.", "Daily work for Document Controllers, Contracts Engineers, Site Engineers and Project Coordinators."),
  resources: [
    { title: "ISO 19650-1:2018 — Organization and digitization of information about buildings (BIM) — Concepts and principles", org: "ISO", type: bi("Standart", "Standard"), why: bi("Layihə məlumatının və sənədlərinin idarə olunması üçün beynəlxalq çərçivə.", "An international framework for managing project information and documents.") },
    { title: "ISO 9001:2015 — Quality management systems (document control clause 7.5)", org: "ISO", type: bi("Standart", "Standard"), why: bi("Sənədlərin nəzarəti və saxlanılması tələbləri.", "Requirements for controlling and retaining documents.") }
  ],
  tasks: [
    { id: "dc-t1", title: bi("Tapşırıq 1 — RFI yazın", "Task 1 — Write an RFI"),
      role: bi("Siz Site Engineer rolundasınız.", "You are a Site Engineer."),
      scenario: bi("Çertyojda sütunun armatur sxemi ilə planda ölçü bir-birinə uyğun deyil: sütun 400×400 yazılıb, detalda 450×450 göstərilib. Sütunun qəliblənməsi sabah başlayır.", "The drawings disagree: a column is 400×400 on the plan but 450×450 on the reinforcement detail. Formwork for the column starts tomorrow."),
      instructions: bi("Qısa, konkret RFI yazın: konu, istinad çertyojlar və revizyalar, uyğunsuzluq, sizin təklifiniz və cavab müddəti.", "Write a short, specific RFI: subject, drawing references and revisions, the discrepancy, your proposal and the response date needed."),
      criteria: bi(["Çertyoj və revizya nömrələri göstərilib", "Uyğunsuzluq konkret təsvir olunub", "Cavab üçün müddət (sabahdan əvvəl) qeyd olunub"], ["Drawing and revision numbers are stated", "The discrepancy is described specifically", "A response date (before tomorrow) is given"]),
      format: bi("RFI mətni", "RFI text"), time: bi("30 dəqiqə", "30 minutes") },
    { id: "dc-t2", title: bi("Tapşırıq 2 — Sənəd reyestri", "Task 2 — Document register"),
      role: bi("Siz Document Controller rolundasınız.", "You are a Document Controller."),
      scenario: bi("Layihənin 5 sənədi var: iki çertyojun revizya B və C versiyaları, bir spesifikasiya (rev A), bir RFI (cavablanıb) və bir transmittal. Reyestrdə hər sənədin son versiyası və statusu olmalıdır.", "A project has five items: two drawings with revisions B and C, one specification (rev A), one RFI (answered) and one transmittal. The register must show the latest revision and status of each."),
      instructions: bi("Sənəd reyestri cədvəli qurun: sənəd nömrəsi, ad, son revizya, status (təsdiqli/gözləyən), tarix. Köhnə revizyaları necə işarələdiyinizi izah edin.", "Build a register table: document number, title, latest revision, status (approved/pending), date. Explain how you mark superseded revisions."),
      criteria: bi(["Hər sənəd üçün son revizya göstərilib", "Status və tarix doğrudur", "Köhnə revizyaların işarələnməsi izah olunub"], ["Latest revision shown for each document", "Status and date are correct", "Marking of superseded revisions is explained"]),
      format: bi("Cədvəl + qısa izahat", "Table + short explanation"), time: bi("40 dəqiqə", "40 minutes") }
  ],
  lessons: [
    { id: "dc-l1", title: bi("Sənəd reyestri və adlandırma", "The document register and naming"),
      body: bi(["Sənəd reyestri layihədəki bütün sənədlərin siyahısıdır: nömrə, ad, revizya, status və tarix. Reyestr düzgün olduqda hər kəs son versiyanı bir baxışda tapa bilir.", "Adlandırma qaydası (məs. PRJ-STR-DWG-001_rev-C) sənədin layihə, növ, nömrə və revizyasını dərhal göstərməlidir. Qaydalar bütün layihə üzrə eyni olmalıdır."],
        ["The document register lists all project documents: number, title, revision, status and date. When it is correct, anyone can find the latest version at a glance.", "A naming convention (e.g. PRJ-STR-DWG-001_rev-C) should show project, type, number and revision immediately. The rules must be the same across the project."]),
      points: bi(["Reyestr: bütün sənədlərin siyahısı", "Adlandırma: layihə-növ-nömrə-revizya", "Qaydalar bütün layihədə eyni"], ["Register: list of all documents", "Naming: project-type-number-revision", "Rules are the same across the project"]),
      video: bi("YouTube-da axtarın: \"document control register naming convention construction\"", "Search YouTube for: \"document control register naming convention construction\"") },
    { id: "dc-l2", title: bi("RFI: məlumat sorğusu", "RFI: request for information"),
      body: bi(["RFI çertyoj, spesifikasiya və ya işin icrası ilə bağlı aydınlıq tələb edən rəsmi sorğudur. Yaxşı RFI konkretdir: hansı sənəd, hansı yer, hansı uyğunsuzluq və sizin təklifiniz.", "RFI-nin cavabı gecikdikdə iş dayanır və ya claim yarana bilər. Buna görə RFI-lər vaxtında göndərilir və izlənilir."],
        ["An RFI is a formal request for clarification of a drawing, specification or work method. A good RFI is specific: which document, which location, which discrepancy and your proposal.", "If the answer is delayed, work can stop or a claim may arise. RFIs are therefore sent on time and tracked."]),
      points: bi(["RFI: konkret sual + təklif", "Vaxtında göndərmək və izləmək", "Gecikmə claim-ə yol aça bilər"], ["RFI: specific question + proposal", "Send and track on time", "Delay can lead to a claim"]),
      video: bi("YouTube-da axtarın: \"how to write an RFI construction\"", "Search YouTube for: \"how to write an RFI construction\"") },
    { id: "dc-l3", title: bi("Transmittal və revizya nəzarəti", "Transmittals and revision control"),
      body: bi(["Transmittal sənədlərin hansı tarixdə, kimə, hansı revizya ilə göndərildiyini qeydə alan sənəddir. Göndərilən hər sənəd transmittal-la izlənilir ki, sonradan \"almamışam\" deyilməsin.", "Revizya nəzarəti köhnə və yeni versiyaların qarışmasının qarşısını alır. Yeni revizya gələndə köhnə nüsxələr arxivə keçirilir və ya \"superseded\" kimi işarələnir."],
        ["A transmittal records which documents were sent, to whom, on what date and in which revision. Every sent document is tracked, so there is no later claim that it was never received.", "Revision control prevents old and new versions being mixed. When a new revision arrives, old copies are archived or marked \"superseded\"."]),
      points: bi(["Transmittal: göndərmənin qeydi", "Revizya: köhnə nüsxələri ayırmaq", "Superseded işarəsi"], ["Transmittal: a record of sending", "Revision: separate old copies", "Superseded marking"]),
      video: bi("YouTube-da axtarın: \"transmittal document control revision explained\"", "Search YouTube for: \"transmittal document control revision explained\"") },
    { id: "dc-l4", title: bi("As-built sənədlər", "As-built documents"),
      body: bi(["As-built (tikildiyi kimi) çertyojlar işin real icrasını göstərir. Dəyişikliklər, tapılmış fərqlər və quraşdırılmış elementlərin dəqiq yerləri bu sənədlərdə qeyd olunur.", "As-built sənədlər təhvil-bağlanmanın ayrılmaz hissəsidir. Onlar olmadan istismar və gələcək təmir çətinləşir, əlavə xərc yaranır."],
        ["As-built drawings show the real execution of the work. Changes, discovered differences and exact locations of installed elements are recorded on them.", "As-built records are part of handover. Without them, operation and future repairs become difficult and costly."]),
      points: bi(["Real icranın qeydi", "Dəyişikliklərin və fərqlərin yazılması", "Təhvil-bağlanmanın tələbi"], ["Record of real execution", "Recording changes and differences", "A handover requirement"]),
      video: bi("YouTube-da axtarın: \"as-built drawings construction handover\"", "Search YouTube for: \"as-built drawings construction handover\"") }
  ],
  quiz: [
    { q: bi("Sənəd reyestrində nə olmalıdır?", "What must a document register contain?"), options: bi(["Nömrə, ad, son revizya, status", "Yalnız şəkil", "Yalnız təchizatçı", "Yalnız qiymət"], ["Number, title, latest revision, status", "Only a picture", "Only the supplier", "Only a price"]), correct: 0, explain: bi("Reyestr son versiyanı və statusu göstərməlidir.", "The register must show the latest revision and status.") },
    { q: bi("RFI nə üçün göndərilir?", "What is an RFI sent for?"), options: bi(["Aydınlıq və ya məlumat tələb etmək üçün", "Maaş ödəmək üçün", "Reklam üçün", "Şəxsi məktub üçün"], ["To request clarification or information", "To pay salaries", "For advertising", "For a personal letter"]), correct: 0, explain: bi("RFI çertyoj və ya icra ilə bağlı rəsmi aydınlıq sorğusudur.", "An RFI is a formal request for clarification on a drawing or work.") },
    { q: bi("Transmittal nəyi qeyd edir?", "What does a transmittal record?"), options: bi(["Sənədlərin göndərilməsini", "Hava şəraitini", "Yemək siyahısını", "İş saatlarını"], ["Sending of documents", "The weather", "A food list", "Working hours"]), correct: 0, explain: bi("Transmittal kimə, nə vaxt, hansı revizya ilə göndərildiyini qeyd edir.", "A transmittal records what was sent, to whom, when and in which revision.") },
    { q: bi("Köhnə revizya necə işarələnməlidir?", "How should an old revision be marked?"), options: bi(["Superseded (əvəz olunub)", "Silinməlidir həmişə", "Rəngi dəyişdirilməlidir", "Heç nə"], ["Superseded", "It must always be deleted", "Its colour is changed", "Nothing"]), correct: 0, explain: bi("Superseded işarəsi köhnə versiyanın istifadə olunmamalı olduğunu göstərir.", "The superseded mark shows the old version must not be used.") },
    { q: bi("As-built çertyojlar nə göstərir?", "What do as-built drawings show?"), options: bi(["İşin real icrasını", "Yalnız planı", "Yalnız qiyməti", "Gələcək planı"], ["The real execution of the work", "Only the plan", "Only the price", "The future plan"]), correct: 0, explain: bi("As-built sənədlər tikildiyi kimi real vəziyyəti qeyd edir.", "As-built documents record the real built condition.") }
  ],
  finalTest: [
    { q: bi("Yaxşı RFI-də ən vacib element nədir?", "What is the most important element of a good RFI?"), options: bi(["Konkret sənəd, yer və uyğunsuzluq", "Uzun şeir", "Rəngli şəkil", "Tarixsiz mətn"], ["A specific document, location and discrepancy", "A long poem", "A coloured picture", "An undated text"]), correct: 0, explain: bi("Konkretlik cavabın sürətli və düzgün olmasını təmin edir.", "Specificity makes the answer quick and correct.") },
    { q: bi("Revizya B və C olduqda icraya hansı istifadə olunmalıdır?", "When revisions B and C exist, which one is used for construction?"), options: bi(["Son təsdiqlənmiş (C)", "Ən köhnə (B)", "Hər ikisi eyni vaxtda", "Ən rəngli"], ["The latest approved (C)", "The oldest (B)", "Both at once", "The most colourful"]), correct: 0, explain: bi("Yalnız son təsdiqlənmiş revizya icra üçün etibarlıdır.", "Only the latest approved revision is valid for construction.") },
    { q: bi("Transmittal olmadan sənəd göndərilibsə, risk nədir?", "What is the risk if a document was sent without a transmittal?"), options: bi(["Göndərilmə sübut olunmur, mübahisə yarana bilər", "Heç bir risk yoxdur", "Sənəd avtomatik təsdiqlənir", "Büdcə artır"], ["Sending cannot be proven; disputes may arise", "There is no risk", "The document is approved automatically", "The budget rises"]), correct: 0, explain: bi("Göndərmənin sübutu olmadan \"almamışam\" iddiası qarşısını almaq çətinləşir.", "Without proof of sending, a \"not received\" claim is hard to rebut.") },
    { q: bi("Adlandırma qaydasının əsas məqsədi nədir?", "What is the main purpose of a naming convention?"), options: bi(["Sənədi dərhal tanımaq", "Faylı gizlətmək", "Fayl ölçüsünü artırmaq", "Printeri idarə etmək"], ["To identify a document immediately", "To hide the file", "To increase file size", "To control the printer"]), correct: 0, explain: bi("Düzgün ad sənədin kimliyini və versiyasını göstərir.", "A correct name shows the document's identity and version.") },
    { q: bi("RFI cavabı gecikirsə ən böyük risk nədir?", "If an RFI answer is delayed, what is the biggest risk?"), options: bi(["İş dayanması və claim", "Yemək qiymətinin artması", "Rənglərin dəyişməsi", "Heç bir risk"], ["Work stoppage and a claim", "Food prices rising", "Colours changing", "No risk"]), correct: 0, explain: bi("Gecikən RFI işi dayandırıb iddia yarada bilər.", "A delayed RFI can stop work and give rise to a claim.") },
    { q: bi("As-built sənədlər nə vaxt hazırlanmağa başlamalıdır?", "When should as-built preparation begin?"), options: bi(["İş icra olunduqca", "Yalnız layihə bitəndə, son gündə", "Heç vaxt", "Layihədən əvvəl"], ["As the work is executed", "Only on the last day", "Never", "Before the project starts"]), correct: 0, explain: bi("Dəyişikliklər icra zamanı qeyd olunmasa, sonradan xatırlamaq çətindir.", "If changes are not recorded during execution, they are hard to recall later.") },
    { q: bi("Sənəd reyestrinin statusu nə üçün lazımdır?", "Why is the status in the register needed?"), options: bi(["Hansının təsdiqli olduğunu bilmək üçün", "Maaşı hesablamaq üçün", "Səhifə nömrələmək üçün", "Yalnız gözəllik üçün"], ["To know which documents are approved", "To calculate salaries", "To number pages", "Only for looks"]), correct: 0, explain: bi("Status hansı sənədin icra üçün istifadə oluna biləcəyini göstərir.", "Status shows which document can be used for construction.") },
    { q: bi("Sənədlərin nəzarəti ISO 9001-də hansı bəndlə bağlıdır?", "Which ISO 9001 clause covers document control?"), options: bi(["7.5", "1.1", "10.2", "3.4"], ["7.5", "1.1", "10.2", "3.4"]), correct: 0, explain: bi("ISO 9001:2015 sənədləşmə tələblərini bənd 7.5-də verir.", "ISO 9001:2015 gives documentation requirements in clause 7.5.") }
  ]
});
// ---------- RSK-101 · Risklərin İdarə Edilməsi ----------
Object.assign(DB.subjects["risk-101"], {
  stub: false,
  description: bi("Tikinti layihəsində riskin müəyyən edilməsi, qiymətləndirilməsi, cavab strategiyaları və risk reyestrinin idarə olunması.", "Identifying and assessing construction project risks, response strategies and managing the risk register."),
  why: bi("Tikintidə risklər adətən gizli qalır və gec aşkar olunur: hava, tədarük, podratçı, dizayn dəyişikliyi. Erkən aşkarlama həm vaxtı, həm pulu qoruyur.", "Construction risks often stay hidden and surface late: weather, supply, subcontractors, design change. Early identification protects both time and money."),
  outcomes: bi(["Layihə riskləri siyahısını hazırlamaq", "Ehtimal × təsir matrisi ilə qiymətləndirmək", "Dörd cavab strategiyasını (qaçınma, azaltma, ötürmə, qəbul) seçmək", "Risk reyestri qurmaq və izləmək", "Risk barədə rəhbərliyə qısa hesabat yazmaq"], ["Prepare a list of project risks", "Assess them with a probability × impact matrix", "Choose among four response strategies (avoid, mitigate, transfer, accept)", "Build and track a risk register", "Write a short risk report for management"]),
  prerequisites: bi("Yoxdur", "None"),
  skills: bi(["Risk identifikasiyası", "Ehtimal × təsir", "Cavab strategiyaları", "Risk reyestri", "Monitorinq"], ["Risk identification", "Probability × impact", "Response strategies", "Risk register", "Monitoring"]),
  applications: bi("Project Manager, Planning Engineer, Contracts və QS üçün: layihə başlanğıcında risk seminarları, aylıq risk icmalları və claim qarşısının alınması.", "For Project Managers, Planning Engineers, Contracts and QS: risk workshops at project start, monthly risk reviews and claim prevention."),
  resources: [
    { title: "ISO 31000:2018 — Risk management: Guidelines", org: "ISO", type: bi("Standart", "Standard"), why: bi("Risk idarəetməsinin beynəlxalq prinsip və çərçivəsi.", "The international principles and framework of risk management.") },
    { title: "A Guide to the PMBOK — Project Risk Management chapter", org: "PMI", type: bi("Bələdçi", "Guide"), why: bi("Layihə riskləri üçün praktiki addımlar.", "Practical steps for project risks.") }
  ],
  tasks: [
    { id: "rk-t1", title: bi("Tapşırıq 1 — Risk reyestri", "Task 1 — Risk register"),
      role: bi("Siz Planning Engineer rolundasınız.", "You are a Planning Engineer."),
      scenario: bi("Bina tikintisinin bünövrə mərhələsinə 3 həftə qalıb. Yağış mövsümü gəlir, bir podratçının təcrübəsi məhduddur, armatur tədarükü gec ola bilər.", "The foundation stage of a building starts in 3 weeks. The rainy season is coming, one subcontractor has limited experience and rebar supply may be late."),
      instructions: bi("Üç risk üçün reyestr sətirləri yazın: risk təsviri, ehtimal (1–5), təsir (1–5), skor (ehtimal × təsir), sahib və cavab strategiyası.", "Write register rows for three risks: description, probability (1–5), impact (1–5), score (probability × impact), owner and response strategy."),
      criteria: bi(["Hər risk konkret təsvir olunub", "Skor düzgün hesablanıb", "Hər risk üçün sahib və cavab göstərilib"], ["Each risk is specifically described", "Score is correctly calculated", "Owner and response are given for each risk"]),
      format: bi("Cədvəl", "Table"), time: bi("40 dəqiqə", "40 minutes") },
    { id: "rk-t2", title: bi("Tapşırıq 2 — Cavab strategiyası", "Task 2 — Response strategy"),
      role: bi("Siz Project Manager rolundasınız.", "You are a Project Manager."),
      scenario: bi("Armatur tədarükçüsünün 2 həftə gecikmə riski yüksək skorludur (20). Rəhbərlik qərar istəyir.", "The rebar supplier's 2-week delay risk has a high score (20). Management wants a decision."),
      instructions: bi("Dörd strategiyadan (qaçınma, azaltma, ötürmə, qəbul) ən uyğununu seçin, səbəbini izah edin və bir konkret tədbir yazın.", "Choose the most suitable of the four strategies (avoid, mitigate, transfer, accept), explain why, and write one concrete action."),
      criteria: bi(["Strategiya seçimi əsaslandırılıb", "Konkret tədbir və tarix var", "Qalıq risk (residual risk) qeyd olunub"], ["Strategy choice is justified", "A concrete action and date are given", "Residual risk is noted"]),
      format: bi("Qısa hesabat", "Short report"), time: bi("30 dəqiqə", "30 minutes") }
  ],
  lessons: [
    { id: "rk-l1", title: bi("Risklərin müəyyən edilməsi", "Identifying risks"),
      body: bi(["Risk gözlənilməz hadisənin layihəyə təsiridir, həm mənfi, həm də müsbət ola bilər. Tikintidə əsas risk qrupları: hava, tədarük, podratçı, dizayn, sifarişçi qərarları, təhlükəsizlik və maliyyə.", "Riskləri birlikdə tapmaq üçün risk seminarı (brainstorming) və keçmiş layihələrin dərsləri faydalıdır. Siyahı boş qalmamalıdır: hər risk bir sətir olaraq reyestrə yazılır."],
        ["A risk is an uncertain event that affects the project, positively or negatively. Main construction risk groups: weather, supply, subcontractors, design, client decisions, safety and finance.", "Risk workshops and lessons from past projects help identify risks. Each risk becomes one line in the register."]),
      points: bi(["Risk qrupları", "Risk seminarı və keçmiş dərslər", "Hər risk reyestrdə bir sətir"], ["Risk groups", "Risk workshop and past lessons", "Each risk is one line in the register"]),
      video: bi("YouTube-da axtarın: \"construction project risk identification workshop\"", "Search YouTube for: \"construction project risk identification workshop\"") },
    { id: "rk-l2", title: bi("Ehtimal × təsir matrisi", "The probability × impact matrix"),
      body: bi(["Hər risk üçün ehtimal (1–5) və təsir (1–5) qiymətləndirilir. Skor = ehtimal × təsir. Skor 15 və yuxarısı yüksək, 8–14 orta, 7-dən aşağı aşağı risk kimi qəbul olunur (layihə qaydalarına görə dəyişə bilər).", "Təsir vaxt, xərc, keyfiyyət və təhlükəsizliyə görə ayrıca qiymətləndirilə bilər. Ən yüksək təsirli kateqoriya skoru müəyyən edir."],
        ["Each risk gets a probability (1–5) and impact (1–5). Score = probability × impact. A score of 15 or more is high, 8–14 medium, and 7 or less low (thresholds can differ by project).", "Impact can be assessed separately for time, cost, quality and safety; the highest impact category sets the score."]),
      points: bi(["Skor = ehtimal × təsir", "Yüksək / orta / aşağı həddlər", "Təsir çoxölçülü ola bilər"], ["Score = probability × impact", "High / medium / low thresholds", "Impact can be multi-dimensional"]),
      video: bi("YouTube-da axtarın: \"risk matrix probability impact score explained\"", "Search YouTube for: \"risk matrix probability impact score explained\"") },
    { id: "rk-l3", title: bi("Cavab strategiyaları", "Response strategies"),
      body: bi(["Dörd əsas strategiya var: Qaçınma (riski tamamilə aradan qaldırmaq — məs. alternativ metod), Azaltma (ehtimal və ya təsiri azaltmaq — məs. ehtiyat tədarükçü), Ötürmə (sığorta və ya müqavilə ilə başqa tərəfə vermək), Qəbul (riski qəbul edib ehtiyat fond ayırmaq).", "Hər strategiyadan sonra qalıq risk (residual risk) qalır. Bu qalığın da qiymətləndirilməsi və sahibinin təyin olunması lazımdır."],
        ["There are four main strategies: Avoid (remove the risk, e.g. change method), Mitigate (reduce probability or impact, e.g. backup supplier), Transfer (pass to another party by insurance or contract), Accept (keep the risk and set a contingency).", "After any strategy a residual risk remains. It too must be assessed and given an owner."]),
      points: bi(["Qaçınma, azaltma, ötürmə, qəbul", "Hər strategiyanın konkret nümunəsi", "Qalıq riskin qiymətləndirilməsi"], ["Avoid, mitigate, transfer, accept", "A concrete example for each", "Assess the residual risk"]),
      video: bi("YouTube-da axtarın: \"risk response strategies avoid mitigate transfer accept\"", "Search YouTube for: \"risk response strategies avoid mitigate transfer accept\"") },
    { id: "rk-l4", title: bi("Risk reyestrinin idarə olunması", "Managing the risk register"),
      body: bi(["Risk reyestri canlı sənəddir: hər həftə yenilənir, bağlanmış risklər arxivə keçir, yeni risklər əlavə olunur. Reyestr layihə iclaslarının daimi gündəliyinə daxil edilməlidir.", "Riskin baş verməsi halında (risk realised) reyestrdə bu qeyd olunur və tədbir planı işə salınır. Bu, öyrənmə üçün keçmiş layihə bazası yaradır."],
        ["The risk register is a living document: updated weekly, closed risks are archived, new risks are added. It should be a standing item at project meetings.", "When a risk occurs (realised), the register records it and the response plan is activated. This builds a lessons-learned base for future projects."]),
      points: bi(["Reyestr həftəlik yenilənir", "Risk realised: tədbir planı işə düşür", "Öyrənmə bazası"], ["Register updated weekly", "Risk realised: response plan activated", "Lessons-learned base"]),
      video: bi("YouTube-da axtarın: \"risk register management project meetings\"", "Search YouTube for: \"risk register management project meetings\"") }
  ],
  quiz: [
    { q: bi("Risk skoru necə hesablanır?", "How is a risk score calculated?"), options: bi(["Ehtimal × təsir", "Ehtimal + təsir", "Təsir − ehtimal", "Heç biri"], ["Probability × impact", "Probability + impact", "Impact − probability", "None"]), correct: 0, explain: bi("Skor = ehtimal × təsir.", "Score = probability × impact.") },
    { q: bi("Riski tamamilə aradan qaldıran strategiya hansıdır?", "Which strategy removes the risk completely?"), options: bi(["Qaçınma", "Qəbul", "Ötürmə", "Azaltma"], ["Avoid", "Accept", "Transfer", "Mitigate"]), correct: 0, explain: bi("Qaçınma riskin mənbəyini aradan qaldırır.", "Avoid removes the source of the risk.") },
    { q: bi("Riskin sığorta ilə başqa tərəfə verilməsi hansı strategiyadır?", "Which strategy gives the risk to another party through insurance?"), options: bi(["Ötürmə", "Qaçınma", "Qəbul", "Azaltma"], ["Transfer", "Avoid", "Accept", "Mitigate"]), correct: 0, explain: bi("Ötürmə riski sığorta və ya müqavilə ilə üçüncü tərəfə verir.", "Transfer gives the risk to a third party via insurance or contract.") },
    { q: bi("Risk reyestri nə qədər tez-tez yenilənməlidir?", "How often should the risk register be updated?"), options: bi(["Mütəmadi (məs. həftəlik)", "Heç vaxt", "İllik bir dəfə", "Yalnız layihə bitəndə"], ["Regularly (e.g. weekly)", "Never", "Once a year", "Only at the end"]), correct: 0, explain: bi("Risk reyestri canlı sənəddir və mütəmadi yenilənir.", "The register is a living document updated regularly.") },
    { q: bi("Qalıq risk (residual risk) nədir?", "What is residual risk?"), options: bi(["Tədbirdən sonra qalan risk", "Heç bir risk olmayan vəziyyət", "Layihənin son günü", "Sığorta haqqı"], ["The risk remaining after the response", "A state with no risk", "The last day of the project", "An insurance premium"]), correct: 0, explain: bi("Hər cavabdan sonra müəyyən risk qalır və o da idarə olunmalıdır.", "Some risk remains after any response and must be managed too.") }
  ],
  finalTest: [
    { q: bi("Skor 20 olan riska ən uyğun münasibət hansıdır?", "What is the most suitable response to a risk scoring 20?"), options: bi(["Yüksək prioritet, dərhal tədbir", "Nəzərə almamaq", "Yalnız qeyd etmək", "Sonraya saxlamaq"], ["High priority, immediate action", "Ignore it", "Just note it", "Postpone it"]), correct: 0, explain: bi("Yüksək skor dərhal və konkret tədbir tələb edir.", "A high score requires immediate, concrete action.") },
    { q: bi("Ehtiyat tədarükçü tapmaq hansı strategiyanın nümunəsidir?", "Finding a backup supplier is an example of which strategy?"), options: bi(["Azaltma", "Qaçınma", "Qəbul", "Ötürmə"], ["Mitigate", "Avoid", "Accept", "Transfer"]), correct: 0, explain: bi("Ehtiyat tədarükçü təsiri azaldır.", "A backup supplier reduces the impact.") },
    { q: bi("Ehtiyat fond (contingency) ayırmaq hansı strategiyadır?", "Setting aside a contingency fund is which strategy?"), options: bi(["Qəbul", "Qaçınma", "Ötürmə", "Heç biri"], ["Accept", "Avoid", "Transfer", "None"]), correct: 0, explain: bi("Riski qəbul edib ehtiyat vəsait ayırmaq qəbul strategiyasıdır.", "Accepting the risk and reserving funds is the accept strategy.") },
    { q: bi("Ehtimal 4, təsir 5 olan riskin skoru neçədir?", "What is the score of a risk with probability 4 and impact 5?"), options: bi(["20", "9", "1", "45"], ["20", "9", "1", "45"]), correct: 0, explain: bi("4 × 5 = 20.", "4 × 5 = 20.") },
    { q: bi("Risk realised olduqda reyestrdə nə edilməlidir?", "When a risk is realised, what should happen in the register?"), options: bi(["Qeyd olunur və tədbir planı işə salınır", "Silinir", "Gizlədilir", "Heç nə"], ["It is recorded and the response plan is activated", "It is deleted", "It is hidden", "Nothing"]), correct: 0, explain: bi("Realised risk izlənməli və tədbir planı başlamalıdır.", "A realised risk must be tracked and the response plan started.") },
    { q: bi("Risk reyestrinin layihə iclasında müntəzəm müzakirəsinin məqsədi?", "Why discuss the risk register regularly in project meetings?"), options: bi(["Yeni riskləri erkən tapmaq və tədbirləri izləmək", "Vaxt itirmək", "Yalnız formallıq", "Yemək sifarişi"], ["To spot new risks early and track responses", "To waste time", "Only as a formality", "To order food"]), correct: 0, explain: bi("Müntəzəm baxış riskləri gec olmadan aşkarlayır.", "Regular review catches risks before they grow.") },
    { q: bi("Risklərin ən təhlükəli xüsusiyyəti nədir?", "What is the most dangerous feature of risks?"), options: bi(["Gec aşkar olunması", "Rəngli olması", "Qısa olması", "Ucuz olması"], ["Being discovered late", "Being coloured", "Being short", "Being cheap"]), correct: 0, explain: bi("Gec aşkar olunan risk ən bahalı cavabı tələb edir.", "A risk found late demands the most expensive response.") },
    { q: bi("Cavab strategiyası seçimində nəyi nəzərə almaq lazımdır?", "What should be considered when choosing a response strategy?"), options: bi(["Ehtimal, təsir, xərc və qalıq risk", "Yalnız rəng", "Yalnız hava", "Yalnız ad"], ["Probability, impact, cost and residual risk", "Only colour", "Only weather", "Only the name"]), correct: 0, explain: bi("Seçim əsaslı olmalıdır: effekt, xərc və qalıq risk birlikdə nəzərə alınır.", "The choice must be justified by effect, cost and residual risk together.") }
  ]
});

// ---------- CAP-QAQC · Yekun Layihə: QA/QC Sistemi ----------
Object.assign(DB.subjects["capstone-qaqc"], {
  stub: false,
  description: bi("QA/QC ixtisasının yekun layihəsi: keyfiyyət planı, iki iş növü üçün ITP, NCR jurnalı və keyfiyyət göstəriciləri paneli.", "The QA/QC programme capstone: a quality plan, ITPs for two work types, an NCR log and a quality KPI panel."),
  why: bi("Yekun layihə real keyfiyyət sisteminin işlədiyini göstərir. Bu sənədlər işə götürən şirkətə sizin sistemi qurmaq bacarığınızı sübut edir.", "The capstone shows a working quality system. These documents prove to an employer that you can build one."),
  outcomes: bi(["Layihə üçün keyfiyyət planı yazmaq", "İki iş növü üçün ITP hazırlamaq", "NCR jurnalı qurmaq və təsnif etmək", "Səbəb analizi (5 Why) aparmaq", "Keyfiyyət KPI-larını izləmək"], ["Write a project quality plan", "Prepare ITPs for two work types", "Set up and classify an NCR log", "Carry out a root-cause analysis (5 Whys)", "Track quality KPIs"]),
  prerequisites: bi("QAQC-101, MAT-101, DOC-101 və RSK-101 (və ya ekvivalent bilik)", "QAQC-101, MAT-101, DOC-101 and RSK-101 (or equivalent knowledge)"),
  skills: bi(["Keyfiyyət planı", "ITP", "NCR jurnalı", "Səbəb analizi", "KPI paneli"], ["Quality plan", "ITP", "NCR log", "Root-cause analysis", "KPI panel"]),
  applications: bi("QA/QC Engineer, Quality Coordinator və Site Engineer üçün portfel nümunəsi və real layihə sisteminin şablonu.", "A portfolio sample and a template for a real project system, for QA/QC Engineers, Quality Coordinators and Site Engineers."),
  resources: [
    { title: "ISO 9001:2015 — Quality management systems: Requirements", org: "ISO", type: bi("Standart", "Standard"), why: bi("Keyfiyyət idarəetmə sisteminin əsas tələbləri.", "The core requirements of a quality management system.") },
    { title: "ISO 10005:2018 — Quality management: Guidelines for quality plans", org: "ISO", type: bi("Standart", "Standard"), why: bi("Keyfiyyət planlarının hazırlanması üçün təlimat.", "Guidance for preparing quality plans.") }
  ],
  tasks: [
    { id: "cq-t1", title: bi("Tapşırıq 1 — Keyfiyyət planı və ITP", "Task 1 — Quality plan and ITP"),
      role: bi("Siz QA/QC Engineer rolundasınız.", "You are a QA/QC Engineer."),
      scenario: bi("Üç mərtəbəli bina üçün keyfiyyət planı hazırlanmalıdır. Plana beton dökülməsi və armatur quraşdırılması üçün ITP daxil olmalıdır.", "A quality plan is needed for a three-storey building. It must include ITPs for concrete pouring and rebar installation."),
      instructions: bi("Keyfiyyət planının əsas bölmələrini yazın (məqsəd, məsuliyyət, standartlar). Hər iki iş növü üçün ITP cədvəli hazırlayın: addım, yoxlama, nöqtə tipi (Hold/Witness/Review), qəbul meyarı.", "Write the main sections of the quality plan (objective, responsibilities, standards). Prepare an ITP table for each work type: step, check, point type (Hold/Witness/Review), acceptance criterion."),
      criteria: bi(["Keyfiyyət planı əsas bölmələri əhatə edir", "Hər ITP-də ən azı bir Hold nöqtəsi var", "Qəbul meyarları konkretdir"], ["Quality plan covers the main sections", "Each ITP has at least one Hold point", "Acceptance criteria are specific"]),
      format: bi("Sənəd (plan + 2 ITP cədvəli)", "Document (plan + 2 ITP tables)"), time: bi("4 saat", "4 hours") },
    { id: "cq-t2", title: bi("Tapşırıq 2 — NCR jurnalı və KPI paneli", "Task 2 — NCR log and KPI panel"),
      role: bi("Siz Quality Coordinator rolundasınız.", "You are a Quality Coordinator."),
      scenario: bi("Bir ay ərzində 6 uyğunsuzluq qeydə alınıb: 1 kritik, 2 əsas, 3 kiçik. Dörd NCR bağlanıb, ikisi açıqdır. Rəhbərliyə aylıq keyfiyyət hesabatı lazımdır.", "In one month 6 non-conformances were recorded: 1 critical, 2 major, 3 minor. Four NCRs are closed and two are open. Management needs a monthly quality report."),
      instructions: bi("NCR jurnalı cədvəli qurun, bağlanma faizini və açıq kritik/əsas NCR-ləri göstərən KPI sətirləri yazın, ən çox rast gəlinən səbəb üçün 5 Why analizi əlavə edin.", "Build an NCR log table, write KPI lines showing closure rate and open critical/major NCRs, and add a 5 Whys analysis for the most frequent cause."),
      criteria: bi(["Bağlanma faizi düzgündür (4/6 ≈ 67%)", "Açıq kritik/əsas NCR-lər ayrıca göstərilib", "5 Why analizi əsas səbəbə çatır"], ["Closure rate is correct (4/6 ≈ 67%)", "Open critical/major NCRs are shown separately", "The 5 Whys reaches a root cause"]),
      format: bi("Cədvəl + hesabat", "Table + report"), time: bi("3 saat", "3 hours") }
  ],
  lessons: [
    { id: "cq-l1", title: bi("Yekun layihənin strukturu", "Structure of the capstone"),
      body: bi(["Yekun layihə üç hissədən ibarətdir: keyfiyyət planı, ITP-lər və NCR/KPI sistemi. Hər hissə bir sistemin işləməsini göstərməlidir: nə yoxlanır, kim yoxlayır, nəticə necə qeyd olunur və nə edilir.", "Sənədlər bir-birinə bağlı olmalıdır: ITP-dəki Hold nöqtəsi keyfiyyət planında göstərilir, NCR isə ITP addımına istinad edir."],
        ["The capstone has three parts: a quality plan, ITPs and an NCR/KPI system. Each part must show how the system works: what is checked, who checks it, how the result is recorded and what is done.", "The documents must link: the Hold point in the ITP appears in the quality plan, and an NCR refers to the ITP step."]),
      points: bi(["Üç hissə: plan, ITP, NCR/KPI", "Sənədlər bir-birinə bağlıdır", "Hər nəticə qeyd olunur və izlənir"], ["Three parts: plan, ITP, NCR/KPI", "Documents link together", "Every result is recorded and tracked"]),
      video: bi("YouTube-da axtarın: \"construction quality management system example\"", "Search YouTube for: \"construction quality management system example\"") },
    { id: "cq-l2", title: bi("KPI-lar və keyfiyyət göstəriciləri", "KPIs and quality indicators"),
      body: bi(["Keyfiyyət KPI-ları sistemin sağlamlığını ölçür: NCR-lərin bağlanma faizi, orta bağlanma müddəti, kritik NCR sayı və ilk yoxlamada qəbul olunan işin faizi (First-time pass rate).", "KPI-lar rəqəm olaraq yox, trend kimi də izlənilməlidir: kritik NCR-lər azalırsa, sistem işləyir."],
        ["Quality KPIs measure the health of the system: NCR closure rate, average closure time, number of critical NCRs and the first-time pass rate of inspections.", "KPIs should be tracked as trends, not only as single numbers: falling critical NCRs show the system is working."]),
      points: bi(["Bağlanma faizi və müddəti", "Kritik NCR sayı", "First-time pass rate və trend"], ["Closure rate and time", "Number of critical NCRs", "First-time pass rate and trend"]),
      video: bi("YouTube-da axtarın: \"quality KPI construction NCR closure rate\"", "Search YouTube for: \"quality KPI construction NCR closure rate\"") },
    { id: "cq-l3", title: bi("Səbəb analizi və təkmilləşdirmə", "Root-cause analysis and improvement"),
      body: bi(["Təkrarlanan NCR-lər sistemdə boşluq olduğunu göstərir. 5 Why və ya Pareto (80/20) analizi ən çox səbəb verən problemləri seçməyə kömək edir.", "Təkmilləşdirmə tədbiri konkret olmalıdır: kim, nə, nə vaxt və necə yoxlanacaq. Tədbirdən sonra KPI-ın dəyişməsi yoxlanır və nəticə sənədləşdirilir."],
        ["Recurring NCRs show a gap in the system. 5 Whys or a Pareto (80/20) analysis helps pick the problems that cause the most trouble.", "An improvement action must be specific: who, what, when and how it will be verified. After the action, the KPI is checked and the outcome documented."]),
      points: bi(["Təkrarlanan NCR = sistem boşluğu", "Pareto 80/20", "Tədbir → KPI yoxlaması → sənəd"], ["Recurring NCRs = system gap", "Pareto 80/20", "Action → KPI check → record"]),
      video: bi("YouTube-da axtarın: \"Pareto 80 20 analysis quality improvement\"", "Search YouTube for: \"Pareto 80 20 analysis quality improvement\"") }
  ],
  quiz: [
    { q: bi("Yekun layihənin əsas hissələri hansılardır?", "What are the main parts of the capstone?"), options: bi(["Keyfiyyət planı, ITP, NCR/KPI", "Yalnız şəkillər", "Yalnız büdcə", "Yalnız CV"], ["Quality plan, ITP, NCR/KPI", "Only pictures", "Only the budget", "Only a CV"]), correct: 0, explain: bi("Üç hissə birlikdə sistemi göstərir.", "The three parts together show the system.") },
    { q: bi("6 NCR-dən 4-ü bağlanıbsa, bağlanma faizi neçədir?", "If 4 of 6 NCRs are closed, what is the closure rate?"), options: bi(["≈67%", "40%", "50%", "100%"], ["≈67%", "40%", "50%", "100%"]), correct: 0, explain: bi("4 / 6 ≈ 0.67.", "4 / 6 ≈ 0.67.") },
    { q: bi("Təkrarlanan NCR nə göstərir?", "What do recurring NCRs indicate?"), options: bi(["Sistemdə boşluq", "Yaxşı işləyən sistem", "Heç bir problem", "Sənədin rəngi"], ["A gap in the system", "A system working well", "No problem", "The colour of the document"]), correct: 0, explain: bi("Eyni problemin təkrarı əsas səbəbin aradan qaldırılmadığını göstərir.", "A repeated problem shows the root cause was not removed.") },
    { q: bi("ITP-də Hold nöqtəsi nə deməkdir?", "What does a Hold point mean in an ITP?"), options: bi(["Təsdiq olunana qədər iş dayanır", "İş sürətlənir", "Yoxlama yoxdur", "Yalnız sənəd"], ["Work stops until approved", "Work speeds up", "No inspection", "Only a document"]), correct: 0, explain: bi("Hold nöqtəsi keçilmədən iş davam etmir.", "Work does not continue past a Hold point.") },
    { q: bi("First-time pass rate nəyi ölçür?", "What does the first-time pass rate measure?"), options: bi(["İlk yoxlamada qəbul olunan işin faizi", "Maaş fonduna görə", "Yemək sayına görə", "Sənəd səhifəsinə görə"], ["The share of work accepted at the first inspection", "Salary fund", "Number of meals", "Pages in a document"]), correct: 0, explain: bi("Yüksək faiz işin ilk dəfədə düzgün görüldüyünü göstərir.", "A high rate means work is done right the first time.") }
  ],
  finalTest: [
    { q: bi("Keyfiyyət planının ən vacib məqsədi nədir?", "What is the most important purpose of a quality plan?"), options: bi(["Keyfiyyətin necə idarə olunacağını müəyyən etmək", "Layihənin rəngini seçmək", "Yalnız büdcə yazmaq", "Podratçını seçmək"], ["Define how quality will be managed", "Choose the project colour", "Write only the budget", "Select the contractor"]), correct: 0, explain: bi("Plan məsuliyyət, standart və yoxlamanı müəyyən edir.", "The plan defines responsibility, standards and inspection.") },
    { q: bi("ITP-də Witness nöqtəsi nə üçündür?", "What is a Witness point in an ITP for?"), options: bi(["Nəzarətçinin iştirakı üçün", "Sənədi silmək üçün", "Materialı satmaq üçün", "Heç nə"], ["For the inspector to attend", "To delete a document", "To sell material", "Nothing"]), correct: 0, explain: bi("Witness nöqtəsində nəzarətçi icranı müşahidə edir.", "At a Witness point the inspector observes the execution.") },
    { q: bi("Kritik NCR açıq qaldıqda layihə üçün ən böyük risk nədir?", "If a critical NCR stays open, what is the biggest risk for the project?"), options: bi(["Təhlükəsizlik və konstruksiya riski", "Heç bir", "Yalnız hava", "Yalnız rəng"], ["Safety and structural risk", "None", "Only weather", "Only colour"]), correct: 0, explain: bi("Kritik uyğunsuzluq təhlükəsizliyə və konstruksiyaya təsir edir.", "A critical non-conformance affects safety and structure.") },
    { q: bi("NCR-də əsas səbəb tapılmadan düzəliş görülürsə nə olur?", "If a fix is made without finding the root cause, what happens?"), options: bi(["Problem təkrarlana bilər", "Problem tamamilə bitir", "Heç nə olmur", "Sistem təkmilləşir"], ["The problem may recur", "The problem ends completely", "Nothing happens", "The system improves"]), correct: 0, explain: bi("Simptomu düzəltmək səbəbi aradan qaldırmır.", "Fixing the symptom does not remove the cause.") },
    { q: bi("Pareto (80/20) analizi nə üçün istifadə olunur?", "What is the Pareto (80/20) analysis used for?"), options: bi(["Ən çox təsir edən az sayda problemi seçmək", "Bütün problemləri eyni vaxtda həll etmək", "Maaş hesablamaq", "Rəng seçmək"], ["To pick the few problems causing most of the effect", "To solve all problems at once", "To calculate salaries", "To choose colours"]), correct: 0, explain: bi("Ən çox təsir edən kiçik sayda səbəbə diqqət yetirmək effektivdir.", "Focusing on the few causes with most effect is efficient.") },
    { q: bi("Keyfiyyət KPI-ları niyə trend kimi izlənməlidir?", "Why should quality KPIs be tracked as trends?"), options: bi(["Sistemin zaman üzrə inkişafını görmək üçün", "Yalnız gözəl görünmək üçün", "Maaş üçün", "Heç bir səbəb yoxdur"], ["To see how the system improves over time", "Just to look good", "For salaries", "No reason"]), correct: 0, explain: bi("Tək rəqəm təsvir edir, trend isə istiqaməti göstərir.", "A single number describes; a trend shows direction.") },
    { q: bi("Sənədlər arasındakı əlaqə nə üçün vacibdir?", "Why does linking documents matter?"), options: bi(["İzlənmə və tutarlılıq üçün", "Səhifə sayını artırmaq üçün", "Dizayn üçün", "Heç nə"], ["For traceability and consistency", "To increase page count", "For design", "Nothing"]), correct: 0, explain: bi("Bağlı sənədlər hər nəticənin mənbəyini göstərir.", "Linked documents show the source of every result.") },
    { q: bi("Düzəldici tədbirdən sonra nə yoxlanmalıdır?", "What must be checked after a corrective action?"), options: bi(["Əlaqəli KPI-ın dəyişməsi və sənədləşmə", "Yalnız tarix", "Yalnız rəng", "Heç nə"], ["The related KPI change and documentation", "Only the date", "Only the colour", "Nothing"]), correct: 0, explain: bi("Tədbirin effekti KPI ilə təsdiqlənir və sənəd edilir.", "The effect of the action is confirmed by the KPI and recorded.") },
    { q: bi("Yaxşı keyfiyyət sisteminin əsas göstəricisi nədir?", "What is the key sign of a good quality system?"), options: bi(["Təkrarlanan problemlərin azalması", "Çox NCR yazılması", "Hesabatların qalın olması", "Heç bir yoxlama olmaması"], ["Fewer recurring problems", "Writing many NCRs", "Thick reports", "No inspections at all"]), correct: 0, explain: bi("Sistem yaxşıdırsa eyni problemlər təkrarlanmır.", "If the system is good, the same problems do not recur.") }
  ]
});

// ---------- İxtisas yekun testləri (15 sual) ----------
DB.programs.find(p => p.id === "cpm").finalTest = [
  { q: bi("Layihə nizamnaməsi (charter) hansı mərhələdə hazırlanır?", "In which phase is the project charter prepared?"), options: bi(["Başlanğıc", "Təhvil-bağlanma", "Nəzarət", "Təmir"], ["Initiation", "Closeout", "Control", "Repair"]), correct: 0, explain: bi("Charter layihəni başlanğıcda rəsmiləşdirir.", "The charter formalises the project at initiation.") },
  { q: bi("Kritik yolda float neçədir?", "What is the float on the critical path?"), options: bi(["0", "1", "5", "Dəyişir"], ["0", "1", "5", "It varies"]), correct: 0, explain: bi("Kritik yolun fəaliyyətlərinin floatu 0-dır.", "Activities on the critical path have zero float.") },
  { q: bi("FIDIC Red Book 2017-də claim bildirişi müddəti?", "What is the claim notice period under FIDIC Red Book 2017?"), options: bi(["28 gün", "7 gün", "90 gün", "1 gün"], ["28 days", "7 days", "90 days", "1 day"]), correct: 0, explain: bi("Hadisədən xəbər tutduqdan sonra 28 gün.", "28 days after becoming aware of the event.") },
  { q: bi("SPI = 0.8 olduqda layihə necədir?", "If SPI = 0.8, how is the project doing?"), options: bi(["Planın gerisində", "Planın qabağında", "Tam planda", "Xərc yoxdur"], ["Behind plan", "Ahead of plan", "Exactly on plan", "No costs"]), correct: 0, explain: bi("SPI 1-dən kiçikdirsə, layihə gecikir.", "SPI below 1 means the project is behind.") },
  { q: bi("Beton həcmi: 10 m × 5 m × 0.2 m = ?", "Concrete volume: 10 m × 5 m × 0.2 m = ?"), options: bi(["10 m³", "1 m³", "100 m³", "2 m³"], ["10 m³", "1 m³", "100 m³", "2 m³"]), correct: 0, explain: bi("10 × 5 × 0.2 = 10 m³.", "10 × 5 × 0.2 = 10 m³.") },
  { q: bi("Yekun layihənin WBS-i hansı qaydaya uyğun olmalıdır?", "Which rule must the capstone WBS follow?"), options: bi(["100% qaydası", "Rəng qaydası", "Söz qaydası", "Heç biri"], ["The 100% rule", "A colour rule", "A word rule", "None"]), correct: 0, explain: bi("Hər səviyyə üst səviyyəni tam əhatə edir.", "Each level fully covers the level above.") },
  { q: bi("RACI-də hər sətirdə neçə A olmalıdır?", "How many A should each RACI row have?"), options: bi(["Bir", "İki", "Üç", "Sıfır"], ["One", "Two", "Three", "Zero"]), correct: 0, explain: bi("Məsuliyyət tək nəfərdədir.", "Accountability sits with one person.") },
  { q: bi("Əhatə bəyanatında nə olmalıdır?", "What must a scope statement contain?"), options: bi(["Daxil və istisna olunanlar", "Yalnız büdcə", "Yalnız ad", "Yalnız hava"], ["Inclusions and exclusions", "Only the budget", "Only a name", "Only the weather"]), correct: 0, explain: bi("Əhatə həm daxil, həm istisnanı göstərir.", "Scope shows both inclusions and exclusions.") },
  { q: bi("Excel-də dəyişməyən istinad necə yazılır?", "How is a fixed reference written in Excel?"), options: bi(["$A$1", "A1", "1A", "A$"], ["$A$1", "A1", "1A", "A$"]), correct: 0, explain: bi("Dollar sütun və sətri sabitləyir.", "Dollar signs lock column and row.") },
  { q: bi("Çəkili cəmi hansı funksiya hesablayır?", "Which function calculates a weighted total?"), options: bi(["SUMPRODUCT", "COUNTIF", "LEFT", "IF"], ["SUMPRODUCT", "COUNTIF", "LEFT", "IF"]), correct: 0, explain: bi("SUMPRODUCT müvafiq elementləri vurub toplayır.", "SUMPRODUCT multiplies matching elements and adds them.") },
  { q: bi("Çertyojda +3.20 səviyyəsi nəyi göstərir?", "On a drawing, what does a +3.20 level show?"), options: bi(["İstinaddan 3.20 m yuxarı", "3.20 sm aşağı", "Pəncərə ölçüsü", "Qiymət"], ["3.20 m above datum", "3.20 cm below", "A window size", "A price"]), correct: 0, explain: bi("Müsbət səviyyə istinaddan yuxarıdır.", "A positive level is above the datum.") },
  { q: bi("Tolerantlıq ±5 mm nəyi bildirir?", "What does a ±5 mm tolerance mean?"), options: bi(["5 mm sapma ilə qəbul", "Dəqiq 5 mm", "10 mm ölçü", "Ölçü yoxdur"], ["Accepted with 5 mm deviation", "Exactly 5 mm", "A 10 mm dimension", "No dimension"]), correct: 0, explain: bi("± icazə verilən sapmanı göstərir.", "± shows the permitted deviation.") },
  { q: bi("Betonun su/sement nisbəti artdıqda nə olur?", "When the water-cement ratio rises, what happens to concrete?"), options: bi(["Möhkəmlik azalır", "Möhkəmlik artır", "Heç nə", "Rəng dəyişir"], ["Strength falls", "Strength rises", "Nothing", "Colour changes"]), correct: 0, explain: bi("Artıq su boşluq yaradır.", "Extra water creates voids.") },
  { q: bi("Hold nöqtəsi keçilmədən iş davam edə bilərmi?", "Can work continue past a Hold point?"), options: bi(["Xeyr, təsdiq lazımdır", "Bəli, həmişə", "Yalnız gecə", "Yalnız yay"], ["No, approval is needed", "Yes, always", "Only at night", "Only in summer"]), correct: 0, explain: bi("Hold nöqtəsi təsdiq olmadan keçilmir.", "A Hold point is not passed without approval.") },
  { q: bi("Risk skoru necə hesablanır?", "How is a risk score calculated?"), options: bi(["Ehtimal × təsir", "Ehtimal + təsir", "Təsir − ehtimal", "Heç biri"], ["Probability × impact", "Probability + impact", "Impact − probability", "None"]), correct: 0, explain: bi("Skor = ehtimal × təsir.", "Score = probability × impact.") }
];

DB.programs.find(p => p.id === "qaqc").finalTest = [
  { q: bi("QA ilə QC arasındakı əsas fərq nədir?", "What is the main difference between QA and QC?"), options: bi(["QA proses, QC nəticə üzərində işləyir", "Heç bir fərq yoxdur", "QA yalnız təhlükəsizlikdir", "QC yalnız büdcədir"], ["QA works on the process, QC on the result", "There is no difference", "QA is only safety", "QC is only budget"]), correct: 0, explain: bi("QA sistem qurur, QC nəticəni yoxlayır.", "QA builds the system; QC checks the output.") },
  { q: bi("ITP-də Hold nöqtəsi nə deməkdir?", "What does a Hold point mean in an ITP?"), options: bi(["Təsdiq olunana qədər iş dayanır", "İş sürətlənir", "Yoxlama yoxdur", "Yalnız sənəd"], ["Work stops until approved", "Work speeds up", "No inspection", "Only a document"]), correct: 0, explain: bi("Hold keçilmədən iş davam etmir.", "Work does not continue past a Hold.") },
  { q: bi("NCR-də ən vacib məlumat hansıdır?", "What is the most important information in an NCR?"), options: bi(["Konkret uyğunsuzluq, yer və tarix", "Yalnız imza", "Yalnız şəkil", "Yalnız rəng"], ["Specific non-conformance, location and date", "Only a signature", "Only a photo", "Only a colour"]), correct: 0, explain: bi("İzlənmə üçün konkret məlumat lazımdır.", "Specific data is needed for traceability.") },
  { q: bi("5 Why üsulunun məqsədi nədir?", "What is the goal of the 5 Whys?"), options: bi(["Əsas səbəbi tapmaq", "Simptomu gizlətmək", "Günahkar tapmaq", "Sənədi dəyişmək"], ["Find the root cause", "Hide the symptom", "Find someone to blame", "Change a document"]), correct: 0, explain: bi("Məqsəd təkrarlanmanın qarşısını almaqdır.", "The aim is to prevent recurrence.") },
  { q: bi("Beton sınaq nəticələri 32, 34, 29 MPa olduqda orta?", "Concrete test results 32, 34, 29 MPa: what is the mean?"), options: bi(["≈31.7 MPa", "32 MPa", "34 MPa", "29 MPa"], ["≈31.7 MPa", "32 MPa", "34 MPa", "29 MPa"]), correct: 0, explain: bi("95 / 3 ≈ 31.7.", "95 / 3 ≈ 31.7.") },
  { q: bi("Armatur partiyası üçün hansı sənəd tələb olunur?", "Which document is required for a rebar batch?"), options: bi(["Mill Test Certificate (MTC)", "Ezamiyyət vərəqəsi", "Reklam", "Qonaq siyahısı"], ["Mill Test Certificate (MTC)", "Travel slip", "Advertisement", "Guest list"]), correct: 0, explain: bi("MTC partiyanın xassələrini təsdiqləyir.", "The MTC confirms the batch properties.") },
  { q: bi("Keyfiyyət planı nəyi müəyyən edir?", "What does a quality plan define?"), options: bi(["Meyarlar, məsuliyyət və yoxlama nöqtələri", "Yalnız büdcə", "Yalnız hava", "Yalnız işçi sayı"], ["Criteria, responsibilities and inspection points", "Only the budget", "Only the weather", "Only the headcount"]), correct: 0, explain: bi("Plan keyfiyyətin idarə olunma qaydasını göstərir.", "The plan describes how quality is managed.") },
  { q: bi("RFI nə üçün göndərilir?", "What is an RFI sent for?"), options: bi(["Aydınlıq tələb etmək üçün", "Maaş ödəmək", "Reklam", "Şəxsi məktub"], ["To request clarification", "To pay salaries", "Advertising", "A personal letter"]), correct: 0, explain: bi("RFI rəsmi məlumat sorğusudur.", "An RFI is a formal information request.") },
  { q: bi("Transmittal nəyi qeyd edir?", "What does a transmittal record?"), options: bi(["Sənədlərin göndərilməsini", "Hava şəraitini", "Yemək siyahısını", "İş saatlarını"], ["Sending of documents", "Weather", "A food list", "Working hours"]), correct: 0, explain: bi("Kimə, nə vaxt, hansı revizya ilə göndərildiyini qeyd edir.", "It records what was sent, to whom, when and in which revision.") },
  { q: bi("Köhnə revizya necə işarələnməlidir?", "How should an old revision be marked?"), options: bi(["Superseded", "Həmişə silinməlidir", "Rəngi dəyişilir", "Heç nə"], ["Superseded", "Always deleted", "Colour changed", "Nothing"]), correct: 0, explain: bi("Superseded köhnə versiyanın istifadə olunmamalı olduğunu göstərir.", "Superseded shows the old version must not be used.") },
  { q: bi("Risk skoru necə hesablanır?", "How is a risk score calculated?"), options: bi(["Ehtimal × təsir", "Ehtimal + təsir", "Təsir − ehtimal", "Heç biri"], ["Probability × impact", "Probability + impact", "Impact − probability", "None"]), correct: 0, explain: bi("Skor = ehtimal × təsir.", "Score = probability × impact.") },
  { q: bi("Riski tamamilə aradan qaldıran strategiya?", "Which strategy removes a risk completely?"), options: bi(["Qaçınma", "Qəbul", "Ötürmə", "Azaltma"], ["Avoid", "Accept", "Transfer", "Mitigate"]), correct: 0, explain: bi("Qaçınma riskin mənbəyini aradan qaldırır.", "Avoid removes the source of the risk.") },
  { q: bi("Yüksək ehtimal və təsirə malik risk üçün ilk addım?", "First step for a high probability and high impact risk?"), options: bi(["Dərhal cavab tədbiri", "Sonraya saxlamaq", "Gizlətmək", "Heç nə"], ["Immediate response action", "Postpone it", "Hide it", "Nothing"]), correct: 0, explain: bi("Yüksək skor dərhal tədbir tələb edir.", "A high score requires immediate action.") },
  { q: bi("Azaltma strategiyasının nümunəsi hansıdır?", "Which is an example of the mitigate strategy?"), options: bi(["Ehtiyat tədarükçü", "Riski sığortalamaq", "Layihəni dayandırmaq", "Riski görməməzliyə vurmaq"], ["A backup supplier", "Insuring the risk", "Stopping the project", "Ignoring the risk"]), correct: 0, explain: bi("Ehtiyat tədarükçü təsiri azaldır.", "A backup supplier reduces impact.") },
  { q: bi("Quality KPI-larının trend kimi izlənməsinin səbəbi?", "Why track quality KPIs as trends?"), options: bi(["Sistemin inkişafını görmək üçün", "Yalnız gözəl görünmək üçün", "Maaş üçün", "Heç bir səbəb yoxdur"], ["To see how the system develops", "Just to look good", "For salaries", "No reason"]), correct: 0, explain: bi("Trend istiqaməti göstərir.", "A trend shows direction.") }
];

// Nəşr olunmuş proqramlar (qalanlar saytda görünmür)
DB.programs.forEach(p => { p.published = (p.id === "cpm" || p.id === "qaqc"); });

/* ---------- Düzgün cavabların yerini qarışdırmaq (hamısı 1-ci variant olmasın) ----------
   Deterministik: hər sual üçün hədəf indeksi seçilir və variantlar eyni dərəcədə fırlanır. */
(function spreadCorrectAnswers() {
  const targets = [0, 2, 1, 3, 1, 0, 3, 2, 1, 3, 0, 2, 3, 1, 2, 0];
  const rotate = (q, target) => {
    const n = q.options.az.length;
    const c = q.correct;
    const d = (target - c + n) % n;
    if (d === 0) return;
    ["az", "en"].forEach(l => {
      const old = q.options[l].slice();
      q.options[l] = old.map((_, j) => old[(j - d + n) % n]);
    });
    q.correct = (c + d) % n;
  };
  const seedOf = str => [...str].reduce((a, ch) => a + ch.charCodeAt(0), 0);
  Object.values(DB.subjects).forEach(s => {
    const base = seedOf(s.code || "x");
    [s.quiz, s.finalTest].forEach(list => (list || []).forEach((q, i) => {
      rotate(q, targets[(i + base) % targets.length]);
    }));
  });
  DB.programs.forEach(p => {
    const base = seedOf(p.code || "x");
    (p.finalTest || []).forEach((q, i) => rotate(q, targets[(i + base) % targets.length]));
  });
})();
