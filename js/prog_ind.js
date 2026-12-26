/* ===== Proqram: Sənaye Mühəndisliyi (Lean və Keyfiyyət) ===== */
(function () {
  const { bi, register } = window.ICL;

  const subjects = [
    {
      id: "ind-101", code: "IND-101",
      title: bi("Lean Əsasları və İsraf", "Lean Foundations and Waste"),
      description: bi("Lean fəlsəfəsini, yeddi israf növünü və axın (flow) prinsipini öyrənirsiniz.", "Learn the Lean philosophy, the seven wastes and the principle of flow."),
      why: bi("Sənayedə pul və vaxt əsasən israfda itir. Lean bu israfı görünən və azaldılan etmək üçün ən çox istifadə olunan yanaşmadır.", "In industry money and time are lost mainly to waste. Lean is the most widely used approach for making waste visible and reducing it."),
      outcomes: { az: ["Lean prinsiplərini izah etmək", "Yeddi israf növünü tanımaq", "Dəyər axınını xəritələmək"], en: ["Explain Lean principles", "Recognise the seven wastes", "Map a value stream"] },
      prerequisites: bi("Yoxdur (başlanğıc fənn)", "None (starter subject)"),
      hours: 12, difficulty: "FOUNDATION",
      skills: { az: ["Lean terminologiyası", "İsraf təhlili", "Axın xəritələmə"], en: ["Lean terminology", "Waste analysis", "Flow mapping"] },
      applications: bi("İstehsal, tikinti və xidmət proseslərində israfı aşkar etmək və təkmilləşdirmə layihələri qurmaq üçün.", "Finding waste in production, construction and service processes and building improvement projects."),
      resources: [
        { title: "Lean Thinking", org: "James P. Womack, Daniel T. Jones — Free Press", type: bi("Kitab", "Book"), why: bi("Lean prinsiplərinin klassik izahıdır.", "The classic explanation of Lean principles.") },
        { title: "The Toyota Way", org: "Jeffrey K. Liker — McGraw-Hill", type: bi("Kitab", "Book"), why: bi("Lean-in praktiki və mədəni tərəflərini göstərir.", "Shows the practical and cultural sides of Lean.") }
      ],
      lessons: [
        { id: "ind1-l1", title: bi("Lean prinsipləri", "Lean principles"),
          body: bi([
            "Lean dəyəri müştərinin gözü ilə müəyyən edir: müştərinin ödəməyə hazır olduğu şey dəyərdir, qalanı israfdır. Məqsəd az resurs və vaxtla eyni dəyəri yaratmaqdır.",
            "Beş prinsip: dəyəri müəyyən etmək, dəyər axınını xəritələmək, axını təmin etmək, çəkmə (pull) sistemi və mükəmməlliyə davam etmək."
          ], [
            "Lean defines value from the customer's view: what the customer is willing to pay for is value; the rest is waste. The aim is to create the same value with less resource and time.",
            "Five principles: specify value, map the value stream, create flow, establish pull and pursue perfection."
          ]),
          points: bi(["Dəyər müştəri tərəfindən təyin olunur", "Beş prinsip", "Çəkmə (pull) sistemi"], ["Value is defined by the customer", "Five principles", "The pull system"]),
          video: bi("YouTube-da axtarın: \"Lean principles five principles explained\"", "Search YouTube for: \"Lean principles five principles explained\""), },
        { id: "ind1-l2", title: bi("Yeddi israf növü", "The seven wastes"),
          body: bi([
            "Yeddi israf (muda): həddindən artıq istehsal, gözləmə, lazımsız daşınma, artıq emal, ehtiyat çox, lazımsız hərəkət və qüsur. Bunlar bir-biri ilə bağlıdır və çox vaxt bir prosesdə birlikdə olur.",
            "Yeddinci israf çox vaxt unudulur: istifadə olunmayan insan potensialı. Komandanın fikirlərini dinləmək də israfın azaldılmasının bir hissəsidir."
          ], [
            "The seven wastes (muda): overproduction, waiting, unnecessary transport, over-processing, excess inventory, unnecessary motion and defects. They are linked and often occur together.",
            "An eighth waste is often forgotten: unused human potential. Listening to the team's ideas is part of reducing waste."
          ]),
          points: bi(["Yeddi israf növü", "İsrafların bağlılığı", "İnsan potensialı"], ["The seven wastes", "How wastes are linked", "Human potential"]),
          video: bi("YouTube-da axtarın: \"seven wastes of lean muda explained\"", "Search YouTube for: \"seven wastes of lean muda explained\"") }
      ],
      quiz: [
        { q: bi("Lean-də dəyəri kim təyin edir?", "In Lean, who defines value?"), options: bi(["Müştəri", "Yalnız istehsalçı", "Maliyyə şöbəsi", "Təsadüfi"], ["The customer", "Only the producer", "The finance team", "Chance"]), correct: 0, explain: bi("Dəyər müştərinin ödəməyə hazır olduğu şeydir.", "Value is what the customer is willing to pay for.") },
        { q: bi("Yeddi israfdan biri hansıdır?", "Which is one of the seven wastes?"), options: bi(["Gözləmə", "Gülüş", "Səs", "İşıq"], ["Waiting", "Laughter", "Sound", "Light"]), correct: 0, explain: bi("Gözləmə klassik israf növüdür.", "Waiting is a classic waste.") },
        { q: bi("Həddindən artıq istehsal hansı israfdır?", "Which waste is overproduction?"), options: bi(["İstehsalın tələbdən çox olması", "Az istehsal", "Düzgün istehsal", "Ölçü"], ["Producing more than demand", "Producing less", "Correct production", "Measurement"]), correct: 0, explain: bi("Tələbdən artıq istehsal ehtiyat və xərc yaradır.", "Overproduction creates inventory and cost.") },
        { q: bi("Lean-in beş prinsipindən biri?", "Which is one of the five Lean principles?"), options: bi(["Çəkmə (pull) sistemi", "Tək iş yeri", "Gizlilik", "Sürətli çap"], ["The pull system", "Working alone", "Secrecy", "Fast printing"]), correct: 0, explain: bi("Pull sistemi tələbə əsasən istehsal edir.", "Pull produces based on demand.") }
      ],
      finalTest: [
        { q: bi("Dəyər axını xəritəsi nə üçündür?", "What is a value stream map for?"), options: bi(["Prosesin bütün addımlarını və israfı görmək", "Rəngli şəkil çəkmək", "Qiymət siyahısı", "Sənəd arxivi"], ["Seeing all process steps and waste", "Drawing a colourful picture", "A price list", "A document archive"]), correct: 0, explain: bi("Xəritə israfı görünən edir.", "The map makes waste visible.") },
        { q: bi("Gözləmə israfı nəyi bildirir?", "What does waiting waste mean?"), options: bi(["İşin növbədə və ya gözləmədə durması", "Sürətli iş", "Tam istifadə", "Dəqiq vaxt"], ["Work sitting idle in queue or waiting", "Fast work", "Full utilisation", "Precise timing"]), correct: 0, explain: bi("Gözləmə axını dayandırır.", "Waiting stops flow.") },
        { q: bi("Axın (flow) nə deməkdir?", "What does flow mean?"), options: bi(["İşin fasiləsiz və maneəsiz keçməsi", "Maye nəqli", "Yalnız sürət", "Heç nə"], ["Work moving smoothly without interruption", "Moving liquids", "Only speed", "Nothing"]), correct: 0, explain: bi("Lean axını hamarlaşdırmağa çalışır.", "Lean tries to smooth flow.") },
        { q: bi("Lean-də 'mükəmməlliyə davam' nə deməkdir?", "What does 'pursue perfection' mean in Lean?"), options: bi(["Davamlı kiçik təkmilləşdirmələr", "Bir dəfə işi bitirmək", "Heç bir dəyişiklik etməmək", "Təkmilləşdirməni dayandırmaq"], ["Continuous small improvements", "Finishing once and stopping", "Making no changes", "Stopping improvement"]), correct: 0, explain: bi("Kaizen davamlı təkmilləşdirmədir.", "Kaizen is continuous improvement.") },
        { q: bi("İnsan potensialının israfı nə ilə bağlıdır?", "Unused human potential relates to what?"), options: bi(["Komanda fikirlərinin dinlənilməməsi", "Avtomatlaşdırma", "Ölçü vahidi", "Ödəniş"], ["Team ideas not being heard", "Automation", "Units", "Payment"]), correct: 0, explain: bi("Fikirləri dinləmək israfı azaldır.", "Listening reduces waste.") }
      ],
      tasks: [
        { id: "ind1-t1", title: bi("Tapşırıq 1 — İsraf auditi", "Task 1 — Waste audit"),
          role: bi("Siz sifariş emalı prosesini təhlil edirsiniz.", "You analyse an order-processing process."),
          scenario: bi("Sifarişlər emal şöbəsində 2 gün növbədə qalır, sonra eyni məlumat 3 dəfə yenidən daxil edilir. Bu proseslə bağlı israf növlərini adlandırın.", "Orders wait 2 days in a queue in processing, then the same data is entered 3 times. Name the waste types in this process."),
          instructions: bi("İsraf növlərini və hər birinin dəlilini yazın.", "Name the waste types and the evidence for each."),
          criteria: bi(["Gözləmə israfı adlandırılıb", "Artıq emal / təkrar məlumat israfı adlandırılıb", "Hər biri üçün dəlil göstərilib"], ["Waiting waste is named", "Over-processing / duplicate entry waste is named", "Evidence is given for each"]),
          format: bi("Cədvəl", "Table"), time: bi("25 dəqiqə", "25 minutes") },
        { id: "ind1-t2", title: bi("Tapşırıq 2 — Dəyər axını xəritəsi", "Task 2 — Value stream map"),
          role: bi("Siz istehsal xəttinin xəritəsini çəkirsiniz.", "You map a production line."),
          scenario: bi("Xətt 5 mərhələdən ibarətdir: kəsim (2 dəq), qaynaq (5 dəq), boyama (8 dəq), yoxlama (1 dəq), qablaşdırma (2 dəq). Hər mərhələdə növbə 10 dəq-dir. Ümumi axın vaxtını və ən böyük israfı göstərin.", "A line has 5 stages: cutting (2 min), welding (5 min), painting (8 min), inspection (1 min), packing (2 min). Each stage has a 10-min queue. State the total flow time and the largest waste."),
          instructions: bi("Ümumi vaxtı və növbələri hesablayın, ən böyük israfı göstərin.", "Compute total time including queues and point out the largest waste."),
          criteria: bi(["Emal vaxtı 18 dəq hesablanıb", "Növbələr 50 dəq hesablanıb, cəmi 68 dəq", "Ən böyük israf (növbə / gözləmə) göstərilib"], ["Processing time 18 min is computed", "Queues 50 min are computed, total 68 min", "The largest waste (queueing / waiting) is identified"]),
          format: bi("Hesablama + qısa xəritə", "Calculation + short map"), time: bi("25 dəqiqə", "25 minutes") }
      ],
      stub: false
    },
    {
      id: "ind-102", code: "IND-102",
      title: bi("5S və Vizual İdarəetmə", "5S and Visual Management"),
      description: bi("İş yerinin təşkili üçün 5S metodunu və vizual idarəetmə alətlərini öyrənirsiniz.", "Learn the 5S method for workplace organisation and visual management tools."),
      why: bi("Təmiz və təşkil olunmuş iş yeri səhvləri və axtarış vaxtını azaldır. 5S Lean-in əsas gündəlik alətidir.", "A clean, organised workplace reduces errors and search time. 5S is Lean's core daily tool."),
      outcomes: { az: ["5S mərhələlərini izah etmək", "İş yerini 5S üzrə təşkil etmək", "Vizual idarəetmə lövhəsi qurmaq"], en: ["Explain the 5S stages", "Organise a workplace with 5S", "Build a visual management board"] },
      prerequisites: bi("Lean Əsasları və İsraf", "Lean Foundations and Waste"),
      hours: 12, difficulty: "INTERMEDIATE",
      skills: { az: ["5S", "Vizual idarəetmə", "Standartlaşdırma"], en: ["5S", "Visual management", "Standardisation"] },
      applications: bi("İstehsal, anbar və ofis sahələrində nizam və standartı qorumaq üçün.", "Maintaining order and standards in production, warehouse and office areas."),
      resources: [
        { title: "5S for the Workplace", org: "Hiroyuki Hirano — Productivity Press", type: bi("Kitab", "Book"), why: bi("5S-in praktiki tətbiqini izah edir.", "Explains the practical application of 5S.") },
        { title: "Visual Management", org: "Gwendolyn Galsworth — Productivity Press", type: bi("Kitab", "Book"), why: bi("Vizual idarəetmənin prinsiplərini verir.", "Gives the principles of visual management.") }
      ],
      lessons: [
        { id: "ind2-l1", title: bi("5S mərhələləri", "The 5S stages"),
          body: bi([
            "5S beş mərhələdən ibarətdir: Seiri (ayırmaq — lazımsızı çıxarmaq), Seiton (yerləşdirmək — hər şeyin yeri olsun), Seiso (təmizləmək), Seiketsu (standartlaşdırmaq) və Shitsuke (davamlılıq — adətə çevirmək).",
            "Ən çox ləğv olunan mərhələ Shitsuke-dir: ilk dörd addım tez həyata keçir, lakin hər gün qorunmazsa, nəticə itir."
          ], [
            "5S has five stages: Seiri (sort — remove what is not needed), Seiton (set in order — a place for everything), Seiso (shine — clean), Seiketsu (standardise) and Shitsuke (sustain — make it a habit).",
            "The stage most often neglected is Shitsuke: the first four happen quickly, but without daily discipline the gains are lost."
          ]),
          points: bi(["Beş mərhələnin adı", "Lazımsızı çıxarmaq", "Davamlılıq (Shitsuke)"], ["The names of the five stages", "Removing what is not needed", "Sustaining (Shitsuke)"]),
          video: bi("YouTube-da axtarın: \"5S lean workplace organization explained\"", "Search YouTube for: \"5S lean workplace organization explained\"") },
        { id: "ind2-l2", title: bi("Vizual idarəetmə", "Visual management"),
          body: bi([
            "Vizual idarəetmə vəziyyəti bir baxışda göstərir: rəngli zonalar, etiketlər, göstərici lövhələri. Normal və anormal vəziyyət dərhal fərqlənir.",
            "Lövhə məlumatının yeniləndiyini və sahibinin olduğunu görmək vacibdir. Köhnə məlumat olan lövhə səhvdən də pis təsir edir."
          ], [
            "Visual management shows status at a glance: coloured zones, labels and indicator boards. Normal and abnormal states are instantly distinguishable.",
            "It is essential to see that the board is updated and has an owner. An outdated board can do more harm than having none."
          ]),
          points: bi(["Rəngli zonalar və etiketlər", "Normal və anormal vəziyyət", "Lövhənin yenilənməsi"], ["Coloured zones and labels", "Normal vs. abnormal", "Keeping boards updated"]),
          video: bi("YouTube-da axtarın: \"visual management board lean example\"", "Search YouTube for: \"visual management board lean example\"") }
      ],
      quiz: [
        { q: bi("5S-in birinci mərhələsi hansıdır?", "What is the first stage of 5S?"), options: bi(["Seiri (ayırmaq)", "Seiketsu (standartlaşdırmaq)", "Shitsuke (davamlılıq)", "Seiso (təmizləmək)"], ["Seiri (sort)", "Seiketsu (standardise)", "Shitsuke (sustain)", "Seiso (shine)"]), correct: 0, explain: bi("Seiri lazımsız əşyaları çıxarmaqdır.", "Seiri removes unneeded items.") },
        { q: bi("Seiton nəyi bildirir?", "What does Seiton mean?"), options: bi(["Hər şeyin yerinin müəyyən olunması", "Təmizlik", "Ayırma", "Davamlılıq"], ["Setting a fixed place for each item", "Cleaning", "Sorting", "Sustaining"]), correct: 0, explain: bi("Seiton yerləşdirmə mərhələsidir.", "Seiton is the set-in-order stage.") },
        { q: bi("Ən çox unudulan mərhələ?", "Which stage is most often neglected?"), options: bi(["Shitsuke (davamlılıq)", "Seiri", "Seiso", "Seiton"], ["Shitsuke (sustain)", "Seiri", "Seiso", "Seiton"]), correct: 0, explain: bi("Davamlılıq olmadan nəticə itir.", "Without sustaining, gains are lost.") },
        { q: bi("Vizual idarəetmənin məqsədi?", "What is the purpose of visual management?"), options: bi(["Vəziyyəti bir baxışda göstərmək", "Rəngi dəyişmək", "Sənəd yazmaq", "Ödəniş etmək"], ["Showing status at a glance", "Changing colour", "Writing documents", "Making payments"]), correct: 0, explain: bi("Vizual idarəetmə dərhal anlaşılma verir.", "Visual management gives immediate understanding.") }
      ],
      finalTest: [
        { q: bi("Standartlaşdırma (Seiketsu) nə deməkdir?", "What does standardise (Seiketsu) mean?"), options: bi(["Təmizlik və nizamın qaydalara çevrilməsi", "Heç bir qayda", "Tək adamın işi", "Sürətli iş"], ["Turning cleanliness and order into rules", "No rules", "One person's job", "Fast work"]), correct: 0, explain: bi("Seiketsu qaydaları yazılı və görünən edir.", "Seiketsu makes the rules written and visible.") },
        { q: bi("Vizual lövhədə köhnə məlumat olsa nə olar?", "What if a visual board has outdated data?"), options: bi(["Yanlış qərarlar verilə bilər", "Heç bir təsiri yoxdur", "Hər şey daha yaxşı olur", "Lövhə avtomatik dəyişir"], ["Wrong decisions can be made", "No effect", "Everything improves", "The board changes itself"]), correct: 0, explain: bi("Köhnə məlumat zərərlidir.", "Outdated information is harmful.") },
        { q: bi("Lazımsız əşyalar iş yerində niyə problemdir?", "Why are unneeded items a problem on the floor?"), options: bi(["Axtarış vaxtı və təhlükə yaradır", "Görünüşü yaxşılaşdırır", "Heç bir təsiri yoxdur", "Məhsulu artırır"], ["They cost search time and create hazards", "They improve looks", "No effect", "They increase output"]), correct: 0, explain: bi("Lazımsız əşya axını və təhlükəsizliyi pozur.", "Unneeded items disrupt flow and safety.") },
        { q: bi("5S-in ümumi nəticəsi?", "What is the overall result of 5S?"), options: bi(["Təhlükəsiz, təşkilli və səmərəli iş yeri", "Heç bir nəticə", "Yalnız təmiz divar", "Daha çox ödəniş"], ["A safe, organised and efficient workplace", "No result", "Only clean walls", "Higher payments"]), correct: 0, explain: bi("5S iş yerinin səmərəliliyini artırır.", "5S improves workplace efficiency.") },
        { q: bi("Shitsuke olmadan 5S-in nəticəsi?", "Without Shitsuke, what happens to 5S?"), options: bi(["Zamanla köhnəlir və itir", "Daha da güclənir", "Dəyişmir", "Avtomatik qorunur"], ["It decays and is lost over time", "It gets stronger", "It stays the same", "It maintains itself"]), correct: 0, explain: bi("Davamlılıq olmadan qazanc itir.", "Without sustaining, gains fade.") }
      ],
      tasks: [
        { id: "ind2-t1", title: bi("Tapşırıq 1 — 5S yoxlama siyahısı", "Task 1 — 5S checklist"),
          role: bi("Siz anbarın 5S auditini aparırsınız.", "You audit a warehouse for 5S."),
          scenario: bi("Anbarda köhnə palet, etiketsiz qutular və təmizlənməmiş zona var. Hər mərhələ üçün bir yoxlama sualı yazın.", "The warehouse has old pallets, unlabelled boxes and an uncleaned zone. Write one audit question for each stage."),
          instructions: bi("Beş mərhələ üçün beş sual yazın.", "Write five questions, one per stage."),
          criteria: bi(["Hər beş mərhələ üçün sual var", "Suallar müşahidə edilə bilən cavablıdır", "Anbarın vəziyyəti ilə əlaqələndirilib"], ["There is a question for each of the five stages", "Questions have observable answers", "They relate to the warehouse conditions"]),
          format: bi("Yoxlama siyahısı", "Checklist"), time: bi("20 dəqiqə", "20 minutes") },
        { id: "ind2-t2", title: bi("Tapşırıq 2 — Vizual lövhə", "Task 2 — Visual board"),
          role: bi("Siz istehsal xətti üçün vizual lövhə qurursunuz.", "You build a visual board for a production line."),
          scenario: bi("Lövhədə gündəlik istehsal, dayanma səbəbləri və keyfiyyət defektləri göstərilməlidir. Lövhənin sahəsini və yenilənmə qaydasını təklif edin.", "The board must show daily output, stoppage causes and quality defects. Propose the board's layout and update rule."),
          instructions: bi("Lövhənin strukturu və yenilənmə qaydasını yazın.", "Describe the board structure and update rule."),
          criteria: bi(["Üç göstərici var (istehsal, dayanma, defekt)", "Yenilənmə tezliyi və məsul şəxs qeyd olunub", "Normal/anormal rəng qaydası var"], ["Three indicators are present (output, stoppage, defects)", "Update frequency and owner are stated", "There is a normal/abnormal colour rule"]),
          format: bi("Lövhə planı", "Board plan"), time: bi("25 dəqiqə", "25 minutes") }
      ],
      stub: false
    },
    {
      id: "ind-103", code: "IND-103",
      title: bi("Six Sigma və DMAIC", "Six Sigma and DMAIC"),
      description: bi("Prosesin dəyişkənliyini ölçmək və DMAIC metodu ilə problemləri həll etməyi öyrənirsiniz.", "Measure process variation and solve problems with the DMAIC method."),
      why: bi("Keyfiyyət problemləri təxminlə yox, məlumatla həll olunmalıdır. Six Sigma bu yanaşmanın ən məşhur metodudur.", "Quality problems should be solved with data, not guesses. Six Sigma is the best-known method of this kind."),
      outcomes: { az: ["DMAIC mərhələlərini izah etmək", "Defekt dərəcəsini hesablamaq", "Nəzarət diaqramını oxumaq"], en: ["Explain the DMAIC stages", "Calculate a defect rate", "Read a control chart"] },
      prerequisites: bi("Lean Əsasları və İsraf", "Lean Foundations and Waste"),
      hours: 12, difficulty: "INTERMEDIATE",
      skills: { az: ["DMAIC", "Keyfiyyət statistikası", "Nəzarət diaqramı"], en: ["DMAIC", "Quality statistics", "Control charts"] },
      applications: bi("Keyfiyyət problemlərinin kökünü tapmaq, istehsal dəyişkənliyini azaltmaq və nəticəni qorumaq üçün.", "Finding the root of quality problems, reducing production variation and sustaining the result."),
      resources: [
        { title: "The Six Sigma Handbook", org: "Thomas Pyzdek, Paul Keller — McGraw-Hill", type: bi("Kitab", "Book"), why: bi("Six Sigma-nın hərtərəfli dərsliyidir.", "A comprehensive Six Sigma handbook.") },
        { title: "NIST/SEMATECH e-Handbook of Statistical Methods", org: "NIST (açıq onlayn)", type: bi("Onlayn sənəd", "Online handbook"), why: bi("Nəzarət diaqramları və statistik metodların rəsmi izahı.", "Official explanation of control charts and statistical methods.") }
      ],
      lessons: [
        { id: "ind3-l1", title: bi("DMAIC metodu", "The DMAIC method"),
          body: bi([
            "DMAIC beş mərhələdən ibarətdir: Define (təyin etmək), Measure (ölçmək), Analyze (təhlil etmək), Improve (təkmilləşdirmək), Control (nəzarət etmək). Hər mərhələnin çıxışı növbəti mərhələyə verilir.",
            "Define mərhələsində problem və məqsəd yazılır; Measure mərhələsində mövcud vəziyyət rəqəmlə göstərilir. Təxmin yox, məlumat əsas olmalıdır."
          ], [
            "DMAIC has five stages: Define, Measure, Analyse, Improve, Control. Each stage's output feeds the next.",
            "In Define you write the problem and goal; in Measure you quantify the current state. Data, not guesses, must be the basis."
          ]),
          points: bi(["Beş mərhələnin ardıcıllığı", "Problem və məqsədin yazılması", "Məlumatla ölçmə"], ["The order of the five stages", "Writing the problem and goal", "Measuring with data"]),
          video: bi("YouTube-da axtarın: \"DMAIC Six Sigma explained\"", "Search YouTube for: \"DMAIC Six Sigma explained\"") },
        { id: "ind3-l2", title: bi("Defekt dərəcəsi və nəzarət diaqramı", "Defect rate and control charts"),
          body: bi([
            "Defekt dərəcəsi = defektli vahidlərin sayı ÷ ümumi vahid sayı. Məsələn, 300 vahiddən 6 defektlidirsə, dərəcə 2%-dir.",
            "Nəzarət diaqramı prosesin zamanla dəyişkənliyini göstərir. Nöqtələr yuxarı və ya aşağı həddin (kontrol limitinin) xaricinə çıxırsa, proses nəzarətdən çıxıb və səbəb araşdırılmalıdır."
          ], [
            "Defect rate = number of defective units ÷ total units. For example 6 defective out of 300 gives 2%.",
            "A control chart shows process variation over time. If points fall outside the control limits, the process is out of control and the cause must be investigated."
          ]),
          points: bi(["Defekt dərəcəsinin düsturu", "Kontrol limitləri", "Nəzarətdən çıxmış proses"], ["The defect-rate formula", "Control limits", "An out-of-control process"]),
          video: bi("YouTube-da axtarın: \"control chart explained control limits\"", "Search YouTube for: \"control chart explained control limits\"") }
      ],
      quiz: [
        { q: bi("DMAIC-in ilk mərhələsi?", "What is the first DMAIC stage?"), options: bi(["Define (təyin etmək)", "Control", "Improve", "Analyze"], ["Define", "Control", "Improve", "Analyse"]), correct: 0, explain: bi("Problem əvvəl təyin olunur.", "The problem is defined first.") },
        { q: bi("300 vahiddən 6 defektli olarsa, defekt dərəcəsi?", "6 defective out of 300 units: defect rate?"), options: bi(["2%", "5%", "0.2%", "6%"], ["2%", "5%", "0.2%", "6%"]), correct: 0, explain: bi("6 ÷ 300 = 0.02 = 2%.", "6 ÷ 300 = 0.02 = 2%.") },
        { q: bi("Nəzarət diaqramında nöqtə limitdən çıxarsa?", "If a control-chart point falls outside the limits?"), options: bi(["Proses nəzarətdən çıxıb, səbəb araşdırılmalıdır", "Heç nə etmək lazım deyil", "Məlumat silinir", "Rəng dəyişir"], ["The process is out of control; investigate the cause", "Nothing to do", "Data is deleted", "Colour changes"]), correct: 0, explain: bi("Limit xaricində nöqtə xüsusi səbəb göstərir.", "A point outside limits signals a special cause.") },
        { q: bi("Ölçmə mərhələsinin əsas prinsipi?", "The key principle of the Measure stage?"), options: bi(["Mövcud vəziyyəti rəqəmlə göstərmək", "Təxminlə qərar vermək", "Ölçməni atlamaq", "Yalnız rəng seçmək"], ["Quantify the current state with data", "Decide by guessing", "Skip measurement", "Only choose colour"]), correct: 0, explain: bi("Ölçmə təxmini əvəz edir.", "Measurement replaces guessing.") }
      ],
      finalTest: [
        { q: bi("DMAIC-də 'Control' nə üçündür?", "What is 'Control' in DMAIC for?"), options: bi(["Təkmilləşdirmənin qorunması", "Yeni layihə başlamaq", "Məlumatı silmək", "Şəkil çəkmək"], ["Sustaining the improvement", "Starting a new project", "Deleting data", "Drawing a picture"]), correct: 0, explain: bi("Control nəticəni qoruyur.", "Control sustains the result.") },
        { q: bi("1000 vahiddən 25 defektli olarsa, dərəcə?", "25 defective out of 1000: rate?"), options: bi(["2.5%", "25%", "0.25%", "4%"], ["2.5%", "25%", "0.25%", "4%"]), correct: 0, explain: bi("25 ÷ 1000 = 0.025 = 2.5%.", "25 ÷ 1000 = 0.025 = 2.5%.") },
        { q: bi("Analyze mərhələsində nə edilir?", "What is done in the Analyse stage?"), options: bi(["Kök səbəbin tapılması", "Yalnız qiymət artırılması", "Layihənin bağlanması", "Rəngin seçilməsi"], ["Finding the root cause", "Only raising prices", "Closing the project", "Choosing colour"]), correct: 0, explain: bi("Təhlil səbəbi tapır.", "Analysis finds the cause.") },
        { q: bi("Nəzarət diaqramının əsas faydası?", "The main benefit of a control chart?"), options: bi(["Prosesin dəyişkənliyini zamanla izləmək", "Rəngli şəkil", "Məlumatı gizlətmək", "Ödənişi hesablamaq"], ["Tracking process variation over time", "A coloured picture", "Hiding data", "Calculating payment"]), correct: 0, explain: bi("Diaqram prosesin sağlamlığını göstərir.", "The chart shows process health.") },
        { q: bi("Təxmin əsasında qərarın riski?", "Risk of deciding by guesswork?"), options: bi(["Yanlış problemin həll olunması", "Heç bir risk yoxdur", "Daha sürətli nəticə həmişə", "Xərcin azalması"], ["Solving the wrong problem", "No risk", "Always faster results", "Cost reduction"]), correct: 0, explain: bi("Məlumatsız həll səhv nöqtəyə yönəlir.", "Without data you target the wrong spot.") }
      ],
      tasks: [
        { id: "ind3-t1", title: bi("Tapşırıq 1 — Defekt hesabı", "Task 1 — Defect calculation"),
          role: bi("Siz istehsal keyfiyyət mühəndisisiniz.", "You are a production quality engineer."),
          scenario: bi("Bir həftədə 4 gündə istehsal: 500, 480, 520, 510 vahid; defektli: 10, 12, 8, 15. Həftəlik defekt dərəcəsini hesablayın.", "Four days of production: 500, 480, 520, 510 units; defective: 10, 12, 8, 15. Compute the weekly defect rate."),
          instructions: bi("Ümumi vahid və ümumi defektlə dərəcəni hesablayın.", "Compute the rate from total units and total defects."),
          criteria: bi(["Ümumi vahid 2010 hesablanıb", "Ümumi defekt 45 hesablanıb", "Dərəcə ≈ 2.24% hesablanıb"], ["Total units 2,010 computed", "Total defects 45 computed", "Rate ≈ 2.24% computed"]),
          format: bi("Hesablama", "Calculation"), time: bi("20 dəqiqə", "20 minutes") },
        { id: "ind3-t2", title: bi("Tapşırıq 2 — DMAIC planı", "Task 2 — DMAIC plan"),
          role: bi("Siz defekt probleminin DMAIC layihəsini planlaşdırırsınız.", "You plan a DMAIC project for a defect problem."),
          scenario: bi("Bir xətdə defekt dərəcəsi 2%-dən 6%-ə qalxıb. Hər DMAIC mərhələsi üçün bir konkret fəaliyyət yazın.", "On a line the defect rate rose from 2% to 6%. Write one concrete action for each DMAIC stage."),
          instructions: bi("Beş mərhələ üçün beş fəaliyyət yazın.", "Write five actions, one per stage."),
          criteria: bi(["Beş mərhələ də əhatə olunub", "Fəaliyyətlər konkret və ölçülə bilən", "Control mərhələsində nəzarət diaqramı qeyd olunub"], ["All five stages are covered", "Actions are concrete and measurable", "A control chart is named in the Control stage"]),
          format: bi("Layihə planı", "Project plan"), time: bi("30 dəqiqə", "30 minutes") }
      ],
      stub: false
    },
    {
      id: "ind-104", code: "IND-104",
      title: bi("Keyfiyyət Nəzarəti və OEE", "Quality Control and OEE"),
      description: bi("Avadanlığın səmərəliliyini (OEE) hesablamağı və keyfiyyət yoxlama planları qurmağı öyrənirsiniz.", "Calculate equipment effectiveness (OEE) and build quality inspection plans."),
      why: bi("İstehsalın həqiqi gücünü avadanlığın vaxtı, sürəti və keyfiyyəti birlikdə göstərir. OEE bu üçünü bir göstəricidə birləşdirir.", "A line's real capacity is shown by its availability, speed and quality together. OEE combines all three in one number."),
      outcomes: { az: ["OEE-ni üç komponentə bölmək və hesablamaq", "Keyfiyyət yoxlama planı qurmaq", "OEE üzrə itki növlərini təhlil etmək"], en: ["Break OEE into three components and calculate it", "Build a quality inspection plan", "Analyse OEE losses"] },
      prerequisites: bi("Six Sigma və DMAIC", "Six Sigma and DMAIC"),
      hours: 12, difficulty: "INTERMEDIATE",
      skills: { az: ["OEE", "Keyfiyyət yoxlaması", "İtki analizi"], en: ["OEE", "Quality inspection", "Loss analysis"] },
      applications: bi("İstehsal xəttinin göstəricilərini izləmək, dayanma səbəblərini təhlil etmək və təkmilləşdirmə prioritetləri müəyyən etmək üçün.", "Tracking line performance, analysing stoppages and setting improvement priorities."),
      resources: [
        { title: "OEE Explained", org: "Nakajima, Total Productive Maintenance (TPM)", type: bi("Elmi-praktiki mənbə", "Scientific and practical source"), why: bi("OEE-nin mənşəyi və üç komponenti haqqında əsas izahdır.", "The origin and three components of OEE.") },
        { title: "Total Productive Maintenance", org: "Seiichi Nakajima — Productivity Press", type: bi("Kitab", "Book"), why: bi("OEE-nin əsas kitabıdır.", "The foundational book on OEE.") }
      ],
      lessons: [
        { id: "ind4-l1", title: bi("OEE və üç komponent", "OEE and its three components"),
          body: bi([
            "OEE = Əlçatanlıq × Performans × Keyfiyyət. Əlçatanlıq avadanlığın planlaşdırılmış vaxtda işləməsini, performans nəzəri sürətə nisbətən real sürəti, keyfiyyət isə yaxşı vahidlərin payını göstərir.",
            "OEE 85% və daha yüksək dünya səviyyəsi sayılır. Lakin hər komponent ayrıca izlənməlidir, çünki eyni OEE fərqli problemlərdən yarana bilər."
          ], [
            "OEE = Availability × Performance × Quality. Availability is the share of planned time the machine runs; performance is actual speed against ideal speed; quality is the share of good units.",
            "An OEE of 85% or more is considered world-class. Each component should still be tracked, since the same OEE can come from different problems."
          ]),
          points: bi(["OEE = A × P × Q", "Hər komponentin mənası", "85%-lik hədəf"], ["OEE = A × P × Q", "The meaning of each component", "The 85% benchmark"]),
          video: bi("YouTube-da axtarın: \"OEE overall equipment effectiveness calculation\"", "Search YouTube for: \"OEE overall equipment effectiveness calculation\"") },
        { id: "ind4-l2", title: bi("Keyfiyyət yoxlama planı", "Quality inspection plan"),
          body: bi([
            "Yoxlama planı nə, nə vaxt, necə və kim tərəfindən yoxlanılacağını göstərir. Kritik ölçülər üçün tezlik artırılır, sabit proseslərdə isə azaldıla bilər.",
            "Yoxlama nəticəsi hər zaman yazılmalı və limitlərlə müqayisə edilməlidir. Yazılmayan yoxlama faktiki yoxlama sayılmır."
          ], [
            "An inspection plan states what, when, how and by whom is inspected. Critical dimensions are checked more often; stable processes can be checked less.",
            "Every inspection result must be recorded and compared with the limits. An inspection that is not recorded did not really happen."
          ]),
          points: bi(["Yoxlama planının elementləri", "Tezliyin əsaslandırılması", "Yazılı qeyd"], ["Elements of an inspection plan", "Justifying the frequency", "Written records"]),
          video: bi("YouTube-da axtarın: \"quality inspection plan control plan explained\"", "Search YouTube for: \"quality inspection plan control plan explained\"") }
      ],
      quiz: [
        { q: bi("OEE-nin üç komponenti hansılardır?", "What are the three components of OEE?"), options: bi(["Əlçatanlıq, performans, keyfiyyət", "Qiymət, vaxt, rəng", "Sürət, səs, işıq", "Ölçü, çəki, həcm"], ["Availability, performance, quality", "Price, time, colour", "Speed, sound, light", "Size, weight, volume"]), correct: 0, explain: bi("OEE üç komponentin hasilidir.", "OEE is the product of three components.") },
        { q: bi("Dünya səviyyəsi üçün təxmini OEE hədəfi?", "Roughly what OEE is considered world-class?"), options: bi(["85% və yuxarı", "20%", "50%", "5%"], ["85% and above", "20%", "50%", "5%"]), correct: 0, explain: bi("85%-dən yuxarı güclü göstəricidir.", "Above 85% is strong.") },
        { q: bi("Keyfiyyət komponenti nəyi göstərir?", "What does the quality component show?"), options: bi(["Yaxşı vahidlərin payını", "Maşının sürətini", "Gündəlik saatı", "İşçi sayını"], ["The share of good units", "Machine speed", "Daily hours", "Staff count"]), correct: 0, explain: bi("Keyfiyyət yaxşı vahidlərin nisbətidir.", "Quality is the good-unit ratio.") },
        { q: bi("Yazılmayan yoxlama nə sayılır?", "What does an unrecorded inspection count as?"), options: bi(["Faktiki yoxlama sayılmır", "Tam yoxlama", "Yeni standart", "Təkmilləşdirmə"], ["It does not really count", "A full inspection", "A new standard", "An improvement"]), correct: 0, explain: bi("Qeyd olmadan yoxlama sübut deyil.", "Without a record there is no evidence.") }
      ],
      finalTest: [
        { q: bi("Əlçatanlıq 90%, performans 95%, keyfiyyət 98% olarsa, OEE?", "Availability 90%, performance 95%, quality 98%: OEE?"), options: bi(["≈ 83.8%", "≈ 93%", "≈ 60%", "≈ 98%"], ["≈ 83.8%", "≈ 93%", "≈ 60%", "≈ 98%"]), correct: 0, explain: bi("0.90 × 0.95 × 0.98 ≈ 0.838.", "0.90 × 0.95 × 0.98 ≈ 0.838.") },
        { q: bi("Eyni OEE fərqli problemlərdən gələ bilərmi?", "Can the same OEE come from different problems?"), options: bi(["Bəli, buna görə komponentlər ayrıca izlənir", "Xeyr, həmişə eynidir", "Yalnız sürətdə", "Heç vaxt"], ["Yes, so components are tracked separately", "No, always the same", "Only in speed", "Never"]), correct: 0, explain: bi("Komponentləri ayrı görmək düzgün qərar verir.", "Seeing components separately leads to right decisions.") },
        { q: bi("Kritik ölçülər üçün yoxlama tezliyi?", "Inspection frequency for critical dimensions?"), options: bi(["Daha tez-tez", "Heç vaxt", "İldə bir dəfə", "Yalnız sonda"], ["More frequent", "Never", "Once a year", "Only at the end"]), correct: 0, explain: bi("Kritik ölçülər sıx izlənməlidir.", "Critical dimensions need tight monitoring.") },
        { q: bi("Əlçatanlıq aşağıdırsa, ehtimal olunan səbəb?", "If availability is low, a likely cause?"), options: bi(["Tez-tez dayanmalar və ya gözləyən təmir", "Çox yaxşı keyfiyyət", "Sürətin artması", "Yeni rəng"], ["Frequent stoppages or waiting repairs", "Very high quality", "Speed rising", "A new colour"]), correct: 0, explain: bi("Əlçatanlıq dayanma vaxtı ilə bağlıdır.", "Availability depends on downtime.") },
        { q: bi("Yoxlama planında nə olmalıdır?", "What must an inspection plan include?"), options: bi(["Nə, nə vaxt, necə, kim", "Yalnız şəkil", "Heç nə", "Yalnız qiymət"], ["What, when, how and who", "Only a picture", "Nothing", "Only price"]), correct: 0, explain: bi("Plan bu dörd sualı cavablandırır.", "The plan answers these four questions.") }
      ],
      tasks: [
        { id: "ind4-t1", title: bi("Tapşırıq 1 — OEE hesabı", "Task 1 — OEE calculation"),
          role: bi("Siz xəttin gündəlik göstəricisini hesablayırsınız.", "You calculate a line's daily indicator."),
          scenario: bi("Planlaşdırılmış vaxt 480 dəq, dayanma 60 dəq. Nəzəri sürət 100 vahid/saat, real istehsal 340 vahid. Defektli 17 vahid. OEE-ni hesablayın.", "Planned time 480 min, downtime 60 min. Ideal rate 100 units/hour, actual output 340 units. Defective 17 units. Calculate OEE."),
          instructions: bi("Əlçatanlıq, performans və keyfiyyəti ayrıca hesablayın, sonra hasilini tapın.", "Compute availability, performance and quality separately, then their product."),
          criteria: bi(["Əlçatanlıq = 420/480 = 87.5%", "Performans və keyfiyyət düzgün hesablanıb (≈ 85%, 95%)", "OEE ≈ 70.7% hesablanıb"], ["Availability = 420/480 = 87.5%", "Performance and quality computed correctly (≈ 85%, 95%)", "OEE ≈ 70.7% is computed"]),
          format: bi("Hesablama", "Calculation"), time: bi("25 dəqiqə", "25 minutes") },
        { id: "ind4-t2", title: bi("Tapşırıq 2 — Yoxlama planı", "Task 2 — Inspection plan"),
          role: bi("Siz yeni məhsulun yoxlama planını yazırsınız.", "You write the inspection plan for a new product."),
          scenario: bi("Məhsulun kritik ölçüsü ±0.05 mm tolerantlıqlıdır. Yoxlama planında nə, nə vaxt, necə və kim olduğunu yazın.", "A product's critical dimension has ±0.05 mm tolerance. Write the inspection plan: what, when, how and who."),
          instructions: bi("Plan cədvəli yazın.", "Write the plan as a table."),
          criteria: bi(["Kritik ölçü və tolerantlıq göstərilib", "Tezlik və metod var", "Qeydetmə və məsul şəxs var"], ["The critical dimension and tolerance are stated", "Frequency and method are included", "Recording and owner are included"]),
          format: bi("Cədvəl", "Table"), time: bi("25 dəqiqə", "25 minutes") }
      ],
      stub: false
    }
  ];

  const programFinal = [
    { q: bi("Lean-də dəyəri kim təyin edir?", "In Lean, who defines value?"), options: bi(["Müştəri", "Təsadüfi", "Yalnız istehsalçı", "Maliyyə"], ["The customer", "Chance", "Only the producer", "Finance"]), correct: 0, explain: bi("Dəyər müştəridən gəlir.", "Value comes from the customer.") },
    { q: bi("Yeddi israfdan biri?", "Which is one of the seven wastes?"), options: bi(["Gözləmə", "Gülüş", "İşıq", "Səs"], ["Waiting", "Laughter", "Light", "Sound"]), correct: 0, explain: bi("Gözləmə klassik israfdır.", "Waiting is a classic waste.") },
    { q: bi("5S-in son mərhələsi?", "The last stage of 5S?"), options: bi(["Shitsuke (davamlılıq)", "Seiri", "Seiso", "Seiton"], ["Shitsuke (sustain)", "Seiri", "Seiso", "Seiton"]), correct: 0, explain: bi("Shitsuke adətə çevirir.", "Shitsuke makes it habit.") },
    { q: bi("DMAIC-in ilk mərhələsi?", "The first DMAIC stage?"), options: bi(["Define", "Control", "Improve", "Analyze"], ["Define", "Control", "Improve", "Analyse"]), correct: 0, explain: bi("Problem əvvəl təyin olunur.", "The problem is defined first.") },
    { q: bi("6 defekt / 300 vahid, defekt dərəcəsi?", "6 defects out of 300 units: defect rate?"), options: bi(["2%", "5%", "0.2%", "6%"], ["2%", "5%", "0.2%", "6%"]), correct: 0, explain: bi("6/300 = 2%.", "6/300 = 2%.") },
    { q: bi("OEE-nin üç komponenti?", "The three components of OEE?"), options: bi(["Əlçatanlıq, performans, keyfiyyət", "Qiymət, rəng, vaxt", "Sürət, səs, işıq", "Ölçü, çəki, həcm"], ["Availability, performance, quality", "Price, colour, time", "Speed, sound, light", "Size, weight, volume"]), correct: 0, explain: bi("OEE = A × P × Q.", "OEE = A × P × Q.") },
    { q: bi("OEE: 90% × 95% × 98%?", "OEE for 90% × 95% × 98%?"), options: bi(["≈ 83.8%", "≈ 93%", "≈ 60%", "≈ 98%"], ["≈ 83.8%", "≈ 93%", "≈ 60%", "≈ 98%"]), correct: 0, explain: bi("0.90 × 0.95 × 0.98 ≈ 0.838.", "0.90 × 0.95 × 0.98 ≈ 0.838.") },
    { q: bi("Nəzarət diaqramında limitdən kənar nöqtə?", "A point outside the control limits?"), options: bi(["Proses nəzarətdən çıxıb, səbəb araşdırılır", "Heç nə", "Məlumat silinir", "Rəng dəyişir"], ["Process out of control; investigate", "Nothing", "Data deleted", "Colour changes"]), correct: 0, explain: bi("Xüsusi səbəb göstərir.", "It signals a special cause.") },
    { q: bi("Visual lövhədə köhnə məlumat nəyə səbəb olur?", "Outdated data on a visual board causes?"), options: bi(["Yanlış qərarlar", "Heç nə", "Daha yaxşı nəticə", "Avtomatik düzəliş"], ["Wrong decisions", "Nothing", "Better results", "Automatic correction"]), correct: 0, explain: bi("Köhnə məlumat zərərlidir.", "Old data is harmful.") },
    { q: bi("Dəyər axını xəritəsinin məqsədi?", "The purpose of a value stream map?"), options: bi(["Proseslərdə israfı görünən etmək", "Rəngli şəkil", "Qiymət siyahısı", "Sənəd arxivi"], ["Making waste visible in processes", "A coloured picture", "A price list", "A document archive"]), correct: 0, explain: bi("Xəritə israfı göstərir.", "The map shows waste.") }
  ];

  register({ id: "ind", code: "IC-LH-IND", level: "PROFESSIONAL", published: true,
    title: bi("Sənaye Mühəndisliyi — Lean və Keyfiyyət", "Industrial Engineering — Lean and Quality"),
    tagline: bi("İsrafı azaltmaq, keyfiyyəti ölçmək, səmərəliliyi artırmaq", "Reduce waste, measure quality, raise efficiency"),
    description: bi("Lean, 5S, Six Sigma/DMAIC və OEE üzrə praktiki proqram. İstehsal və xidmət proseslərinin təkmilləşdirilməsi üçün.", "A practical programme on Lean, 5S, Six Sigma/DMAIC and OEE for improving production and service processes."),
    hours: 48, roles: ["Sənaye mühəndisi", "Lean koordinatoru", "Keyfiyyət mütəxəssisi"] },
    subjects, programFinal);
})();
