/* ===== Proqram: BIM və Rəqəmsal İnşaat ===== */
(function () {
  const { bi, register } = window.ICL;

  const subjects = [
    {
      id: "bim-101", code: "BIM-101",
      title: bi("BIM-ə Giriş", "Introduction to BIM"),
      description: bi("Building Information Modeling anlayışını, LOD səviyyələrini və açıq IFC formatını öyrənirsiniz.", "Learn the concept of Building Information Modeling, LOD levels and the open IFC format."),
      why: bi("Müasir layihələrdə məlumat modeldə yaşayır. BIM-in əsas dilini bilmək hər tikinti peşəkarı üçün vacibdir.", "On modern projects information lives in the model. Knowing the core BIM language matters for every construction professional."),
      outcomes: { az: ["BIM anlayışını və üstünlüklərini izah etmək", "LOD səviyyələrini fərqləndirmək", "IFC formatının rolunu izah etmək"], en: ["Explain BIM and its benefits", "Distinguish LOD levels", "Explain the role of the IFC format"] },
      prerequisites: bi("Yoxdur (başlanğıc fənn)", "None (starter subject)"),
      hours: 12, difficulty: "FOUNDATION",
      skills: { az: ["BIM terminologiyası", "LOD", "IFC"], en: ["BIM terminology", "LOD", "IFC"] },
      applications: bi("Layihə sənədlərini oxumaq, model təhvilini qiymətləndirmək və komanda ilə məlumat mübadiləsi üçün.", "Reading project documents, assessing model deliverables and exchanging information with teams."),
      resources: [
        { title: "ISO 19650 — Organization and digitization of information about buildings", org: "ISO", type: bi("Beynəlxalq standart", "International standard"), why: bi("Məlumatın idarə olunması üzrə əsas standartdır.", "The core standard for information management.") },
        { title: "BIM Handbook", org: "Chuck Eastman və həmmüəllifləri — Wiley", type: bi("Kitab", "Book"), why: bi("BIM-in texnologiya və proses tərəflərini əhatə edir.", "Covers the technology and process sides of BIM.") }
      ],
      lessons: [
        { id: "bim1-l1", title: bi("BIM nədir və niyə lazımdır?", "What BIM is and why it matters"),
          body: bi([
            "BIM (Building Information Modeling) binanın həndəsəsini və məlumatını (material, xərc, zaman) vahid rəqəmsal modeldə birləşdirən yanaşmadır. Məlumat bir dəfə daxil edilir və bütün komanda onu istifadə edir.",
            "Faydası: səhvlər tikintidən əvvəl tapılır, dəyişikliklər daha sürətli idarə olunur, sənədlər və miqdarlar avtomatik çıxarılır."
          ], [
            "BIM (Building Information Modeling) is an approach that combines a building's geometry and information (materials, cost, schedule) in one digital model. Data is entered once and the whole team uses it.",
            "Benefits: errors are found before construction, changes are managed faster, and drawings and quantities can be extracted automatically."
          ]),
          points: bi(["Vahid model və məlumat", "Tikintidən əvvəl səhvlərin tapılması", "Avtomatik miqdar çıxarışı"], ["One model with shared data", "Finding errors before construction", "Automatic quantity take-off"]),
          video: bi("YouTube-da axtarın: \"what is BIM building information modeling explained\"", "Search YouTube for: \"what is BIM building information modeling explained\"") },
        { id: "bim1-l2", title: bi("LOD və IFC", "LOD and IFC"),
          body: bi([
            "LOD (Level of Development) modelin nə qədər təfərrüatlı və etibarlı olduğunu göstərir. LOD 100 konseptual kütlə, LOD 300 ölçülü və yerləşdirilmiş element, LOD 500 isə tikilmiş vəziyyətə yaxın model deməkdir.",
            "IFC açıq (vendor-neutral) formatdır. Müxtəlif BIM proqramları arasında məlumatı ötürməyə imkan verir, buna görə layihənin müstəqilliyini qoruyur."
          ], [
            "LOD (Level of Development) shows how detailed and reliable a model is. LOD 100 is a conceptual mass, LOD 300 a sized and positioned element, LOD 500 a near as-built model.",
            "IFC is an open, vendor-neutral format. It lets data move between different BIM tools and keeps the project independent of one vendor."
          ]),
          points: bi(["LOD 100 → 500", "Açıq IFC formatı", "Vendor-neutral üstünlüyü"], ["LOD 100 → 500", "The open IFC format", "The vendor-neutral advantage"]),
          video: bi("YouTube-da axtarın: \"LOD level of development BIM explained\"", "Search YouTube for: \"LOD level of development BIM explained\"") }
      ],
      quiz: [
        { q: bi("BIM-də 'I' nəyi bildirir?", "What does the 'I' in BIM stand for?"), options: bi(["Information (məlumat)", "Innovation (innovasiya)", "Industry (sənaye)", "Instrument (alət)"], ["Information", "Innovation", "Industry", "Instrument"]), correct: 0, explain: bi("BIM = Building Information Modeling.", "BIM = Building Information Modeling.") },
        { q: bi("LOD 100 hansı mərhələni göstərir?", "What does LOD 100 represent?"), options: bi(["Konseptual kütlə", "Tikilmiş bina", "Son təmir", "Sənəd arxivi"], ["A conceptual mass", "A built building", "Final finishing", "A document archive"]), correct: 0, explain: bi("LOD 100 ən erkən konseptual mərhələdir.", "LOD 100 is the earliest conceptual stage.") },
        { q: bi("IFC nədir?", "What is IFC?"), options: bi(["Açıq, satıcıdan asılı olmayan BIM formatı", "Bir proqramın adı", "Fiziki material", "Ölçü vahidi"], ["An open, vendor-neutral BIM format", "A software name", "A physical material", "A unit of measure"]), correct: 0, explain: bi("IFC məlumatı proqramlar arası ötürür.", "IFC moves data between programmes.") },
        { q: bi("BIM-in əsas üstünlüyü?", "The main advantage of BIM?"), options: bi(["Səhvləri tikintidən əvvəl tapmaq", "Layihəni sənədsiz aparmaq", "Məlumatı gizlətmək", "Yalnız rəng seçmək"], ["Finding errors before construction", "Running a project without documents", "Hiding data", "Only choosing colours"]), correct: 0, explain: bi("Erkən aşkarlama xərci azaldır.", "Early detection reduces cost.") }
      ],
      finalTest: [
        { q: bi("LOD 500 nəyə yaxındır?", "LOD 500 is closest to what?"), options: bi(["Tikilmiş (as-built) vəziyyət", "Konseptual eskiz", "Boş sahə", "Yalnız planın şəkli"], ["The as-built condition", "A conceptual sketch", "An empty site", "Only a plan picture"]), correct: 0, explain: bi("LOD 500 tikilmişə yaxın modeldir.", "LOD 500 is close to as-built.") },
        { q: bi("IFC-nin üstünlüyü?", "The advantage of IFC?"), options: bi(["Proqramlar arasında məlumatın müstəqil ötürülməsi", "Modeli pulsuz edir", "Fayl ölçüsünü sıfırlayır", "Ölçü vahidini dəyişir"], ["Independent data exchange between programmes", "Makes the model free", "Sets file size to zero", "Changes units"]), correct: 0, explain: bi("Açıq format satıcıdan asılılığı azaldır.", "An open format reduces vendor lock-in.") },
        { q: bi("ISO 19650 nəyi tənzimləyir?", "What does ISO 19650 govern?"), options: bi(["Binaya aid məlumatın idarə olunması", "Beton markası", "Kranın təhlükəsizliyi", "Elektrik kabeli"], ["Information management for buildings", "Concrete grades", "Crane safety", "Electrical cable"]), correct: 0, explain: bi("ISO 19650 BIM məlumat idarəetməsi standartıdır.", "ISO 19650 is the BIM information-management standard.") },
        { q: bi("Model təhvilini qiymətləndirərkən ilk sual?", "When assessing a model deliverable, what is the first question?"), options: bi(["Hansı LOD və məlumat tələb olunur?", "Modelin rəngi necədir?", "Faylın adı neçə simvoldur?", "Kim daha gözəl çəkib?"], ["Which LOD and information are required?", "What colour is the model?", "How long is the file name?", "Who drew it prettier?"]), correct: 0, explain: bi("Tələb olunan LOD müqavilə ilə razılaşdırılır.", "The required LOD is agreed in the contract.") },
        { q: bi("LOD 300 nəyi bildirir?", "What does LOD 300 mean?"), options: bi(["Ölçülü və yerləşdirilmiş element", "Yalnız kütlə", "Heç bir element yoxdur", "Yalnız xərc"], ["A sized and positioned element", "Only a mass", "No elements", "Only cost"]), correct: 0, explain: bi("LOD 300 həndəsi cəhətdən dəqiq elementdir.", "LOD 300 is a geometrically accurate element.") }
      ],
      tasks: [
        { id: "bim1-t1", title: bi("Tapşırıq 1 — LOD seçimi", "Task 1 — Choose the LOD"),
          role: bi("Siz layihənin BIM koordinatorusunuz.", "You are the project's BIM coordinator."),
          scenario: bi("Layihənin üç mərhələsi: konsepsiya, tender sənədləri və tikinti. Hər mərhələ üçün uyğun LOD səviyyəsini seçin və səbəbini yazın.", "A project has three stages: concept, tender documents and construction. Choose the suitable LOD for each and justify it."),
          instructions: bi("Hər mərhələ üçün LOD və səbəb yazın.", "State the LOD and reason for each stage."),
          criteria: bi(["Konsepsiya üçün LOD 100 uyğun seçilib", "Tender üçün LOD 300 uyğun seçilib", "Tikinti üçün yüksək LOD (400–500) izah olunub"], ["LOD 100 is correctly chosen for concept", "LOD 300 is correctly chosen for tender", "A higher LOD (400–500) is justified for construction"]),
          format: bi("Cədvəl + səbəb", "Table + reasons"), time: bi("25 dəqiqə", "25 minutes") },
        { id: "bim1-t2", title: bi("Tapşırıq 2 — Format seçimi", "Task 2 — Choose a format"),
          role: bi("Siz müxtəlif proqramlar arasında model mübadiləsini planlaşdırırsınız.", "You plan model exchange between different programmes."),
          scenario: bi("Memarlıq, konstruksiya və MEP komandaları fərqli proqramlardan istifadə edir. Məlumatı necə mübadilə edəcəyinizi planlaşdırın.", "Architecture, structure and MEP teams use different programmes. Plan how you will exchange the information."),
          instructions: bi("IFC-nin rolunu və mübadilə addımlarını yazın.", "Describe IFC's role and the exchange steps."),
          criteria: bi(["IFC açıq format kimi qeyd olunub", "Mübadilə addımları var", "Məlumat keyfiyyəti yoxlaması planlaşdırılıb"], ["IFC is named as the open format", "Exchange steps are described", "A data-quality check is planned"]),
          format: bi("Plan", "Plan"), time: bi("25 dəqiqə", "25 minutes") }
      ],
      stub: false
    },
    {
      id: "bim-102", code: "BIM-102",
      title: bi("Modelləşdirmə və Koordinasiya", "Modelling and Coordination"),
      description: bi("Model komponentlərini necə qurmaq, ziddiyyətləri (clash) necə aşkar etmək və komandanı necə koordinasiya etmək öyrənirsiniz.", "Learn how to structure model components, detect clashes and coordinate the team."),
      why: bi("Ən çox xərc və gecikmə fərqli sistemlərin (struktur, santexnika, elektrik) bir-birinə toqquşmasından yaranır. Koordinasiya bunun qarşısını alır.", "Most cost and delay come from systems (structure, plumbing, electrical) colliding. Coordination prevents this."),
      outcomes: { az: ["Model strukturunu təşkil etmək", "Clash detection aparmaq", "Koordinasiya hesabatı hazırlamaq"], en: ["Organise model structure", "Run clash detection", "Prepare a coordination report"] },
      prerequisites: bi("BIM-ə Giriş", "Introduction to BIM"),
      hours: 12, difficulty: "INTERMEDIATE",
      skills: { az: ["Model strukturu", "Clash detection", "Koordinasiya"], en: ["Model structure", "Clash detection", "Coordination"] },
      applications: bi("Layihənin tikintidən əvvəl təmiz modelini hazırlamaq və komandalar arası ziddiyyətləri həll etmək üçün.", "Preparing a clean model before construction and resolving clashes between teams."),
      resources: [
        { title: "Navisworks Clash Detection", org: "Autodesk Knowledge Network", type: bi("Rəsmi bələdçi", "Official guide"), why: bi("Clash detection prosesinin praktiki izahı.", "A practical explanation of the clash detection process.") },
        { title: "ISO 19650-2 — Delivery phase", org: "ISO", type: bi("Beynəlxalq standart", "International standard"), why: bi("Tikinti mərhələsində məlumat təhvilinin tələblərini verir.", "Information delivery requirements in the construction phase.") }
      ],
      lessons: [
        { id: "bim2-l1", title: bi("Model strukturu və adlandırma", "Model structure and naming"),
          body: bi([
            "Model fayllar və elementlər məntiqi strukturda təşkil olunmalıdır: fənn (struktur, MEP), mərtəbə və zona üzrə. Vahid adlandırma qaydası (məsələn, ISO 19650 üzrə) axtarışı və birləşdirməni asanlaşdırır.",
            "Hər fayl üçün məsuliyyətli şəxs və versiya nömrəsi qeyd olunmalıdır, əks halda köhnə model yeni kimi istifadə oluna bilər."
          ], [
            "Model files and elements should follow a logical structure: discipline (structure, MEP), level and zone. A consistent naming convention (for example under ISO 19650) makes search and federation easier.",
            "Each file should state its owner and revision, otherwise an old model may be used as if it were current."
          ]),
          points: bi(["Fənn, mərtəbə, zona", "Vahid adlandırma", "Versiya və məsuliyyət"], ["Discipline, level, zone", "A consistent naming convention", "Revision and ownership"]),
          video: bi("YouTube-da axtarın: \"BIM model structure naming convention\"", "Search YouTube for: \"BIM model structure naming convention\"") },
        { id: "bim2-l2", title: bi("Clash detection", "Clash detection"),
          body: bi([
            "Clash detection modellər birləşdirilərək elementlərin fiziki toqquşmasını avtomatik tapır, məsələn, boru və kirişin kəsişməsi. Ziddiyyətlər hard (fiziki toqquşma) və soft (təmir/xidmət məsafəsi pozulması) olaraq təsnif olunur.",
            "Tapılmış hər ziddiyyət üçün məsul şəxs, həll tarixi və status qeyd olunmalıdır. Koordinasiya iclası bu siyahını birlikdə həll edir."
          ], [
            "Clash detection federates the models and automatically finds physical intersections, for example a pipe through a beam. Clashes are classed as hard (physical collision) or soft (broken clearance for maintenance).",
            "Each clash needs an owner, a due date and a status. Coordination meetings resolve this list together."
          ]),
          points: bi(["Hard və soft ziddiyyət", "Federasiya modeli", "Ziddiyyət siyahısı və statusu"], ["Hard vs. soft clashes", "Federated model", "Clash list and status"]),
          video: bi("YouTube-da axtarın: \"clash detection navisworks hard soft clash\"", "Search YouTube for: \"clash detection navisworks hard soft clash\"") }
      ],
      quiz: [
        { q: bi("Clash detection nə edir?", "What does clash detection do?"), options: bi(["Elementlərin toqquşmasını avtomatik tapır", "Modeli rəngləyir", "Beton tökür", "Sənəd imzalayır"], ["Automatically finds element collisions", "Colours the model", "Pours concrete", "Signs documents"]), correct: 0, explain: bi("Clash detection toqquşmaları tapır.", "Clash detection finds collisions.") },
        { q: bi("Soft clash nədir?", "What is a soft clash?"), options: bi(["Təmir və xidmət məsafəsinin pozulması", "Fiziki toqquşma", "Rəng fərqi", "Fayl xətası"], ["Broken maintenance clearance", "A physical collision", "A colour difference", "A file error"]), correct: 0, explain: bi("Soft clash məsafə pozuntusudur.", "A soft clash is a clearance breach.") },
        { q: bi("Federasiya modeli nədir?", "What is a federated model?"), options: bi(["Fənn modellərinin birləşdirilmiş görünüşü", "Tək bir element", "Sənədin arxivi", "Kran modeli"], ["A combined view of discipline models", "A single element", "A document archive", "A crane model"]), correct: 0, explain: bi("Federasiya bütün fənnləri birləşdirir.", "Federation combines all disciplines.") },
        { q: bi("Hər ziddiyyət üçün nə qeyd olunmalıdır?", "What should each clash record?"), options: bi(["Məsul şəxs, tarix və status", "Yalnız şəkil", "Heç nə", "Modelin rəngi"], ["Owner, due date and status", "Only an image", "Nothing", "The model colour"]), correct: 0, explain: bi("İzləmə olmadan ziddiyyət həll olunmur.", "Without tracking, clashes are not resolved.") }
      ],
      finalTest: [
        { q: bi("Modelin köhnə versiyası yeni kimi istifadə olunsa nə olar?", "What if an old model version is used as current?"), options: bi(["Səhv qərarlar və yenidən iş", "Heç bir təsiri yoxdur", "Model daha yaxşı olur", "Xərc azalır"], ["Wrong decisions and rework", "No effect", "The model improves", "Cost falls"]), correct: 0, explain: bi("Versiya nəzarəti vacibdir.", "Version control matters.") },
        { q: bi("Hard clash-ın nümunəsi?", "An example of a hard clash?"), options: bi(["Boru ilə kirişin fiziki kəsişməsi", "Rəngli divar", "Şriftin dəyişməsi", "Sənədin tarixi"], ["A pipe physically passing through a beam", "A coloured wall", "A font change", "A document date"]), correct: 0, explain: bi("Hard clash fiziki toqquşmadır.", "A hard clash is a physical collision.") },
        { q: bi("Adlandırma qaydasının əsas faydası?", "Main benefit of a naming convention?"), options: bi(["Axtarış və birləşdirmə asanlaşır", "Fayl ölçüsü böyüyür", "Modelin rəngi dəyişir", "Heç bir fayda yoxdur"], ["Search and federation become easier", "Files grow bigger", "The model changes colour", "No benefit"]), correct: 0, explain: bi("Vahid ad və struktur idarəetməni asanlaşdırır.", "Consistent names and structure simplify management.") },
        { q: bi("Koordinasiya iclasının əsas nəticəsi?", "The main output of a coordination meeting?"), options: bi(["Ziddiyyət siyahısının məsul şəxslərlə həlli", "Yeni layihə başlamaq", "Modeli silmək", "Sənədi çap etmək"], ["Resolving the clash list with owners", "Starting a new project", "Deleting the model", "Printing a document"]), correct: 0, explain: bi("Hər ziddiyyət məsul şəxslə həll olunur.", "Each clash is resolved with its owner.") },
        { q: bi("Tikintidən əvvəl clash detection-un əsas faydası?", "Main benefit of clash detection before construction?"), options: bi(["Xərc və gecikmənin qarşısını almaq", "Modeli böyütmək", "Məlumatı gizlətmək", "Heç bir fayda"], ["Preventing cost and delay", "Making the model bigger", "Hiding data", "No benefit"]), correct: 0, explain: bi("Səhvi tikintidə düzəltmək daha bahalıdır.", "Fixing on site costs far more.") }
      ],
      tasks: [
        { id: "bim2-t1", title: bi("Tapşırıq 1 — Ziddiyyət hesabatı", "Task 1 — Clash report"),
          role: bi("Siz koordinasiya hesabatını hazırlayırsınız.", "You prepare the coordination report."),
          scenario: bi("Clash detection 40 ziddiyyət tapdı: 25 hard, 15 soft. Hesabatda hansı məlumatların olması lazım olduğunu və prioritetləşdirmə qaydasını yazın.", "Clash detection found 40 clashes: 25 hard, 15 soft. Write what the report must include and how to prioritise."),
          instructions: bi("Hesabat sahələrini və prioritet qaydasını yazın.", "List the report fields and the priority rule."),
          criteria: bi(["Məsul, tarix, status sahələri var", "Hard ziddiyyətlər prioritet kimi qeyd olunub", "Hesabatın yenilənmə qaydası var"], ["Owner, date and status fields are included", "Hard clashes are prioritised", "There is an update rule"]),
          format: bi("Hesabat strukturu", "Report structure"), time: bi("25 dəqiqə", "25 minutes") },
        { id: "bim2-t2", title: bi("Tapşırıq 2 — Struktur planı", "Task 2 — Structure plan"),
          role: bi("Siz yeni layihənin model strukturunu təşkil edirsiniz.", "You organise the model structure of a new project."),
          scenario: bi("5 mərtəbəli bina üçün fənn, mərtəbə və zona əsasında model strukturu və adlandırma qaydası hazırlayın.", "Prepare a model structure and naming rule for a 5-storey building by discipline, level and zone."),
          instructions: bi("Nümunə fayl adı göstərin.", "Give an example file name."),
          criteria: bi(["Fənn, mərtəbə, zona ayrılıb", "Vahid ad nümunəsi var", "Versiya və məsul şəxs qeyd olunub"], ["Discipline, level and zone are separated", "A consistent name example is given", "Revision and owner are stated"]),
          format: bi("Struktur + nümunə", "Structure + example"), time: bi("25 dəqiqə", "25 minutes") }
      ],
      stub: false
    },
    {
      id: "bim-103", code: "BIM-103",
      title: bi("5D Miqdar və Xərc", "5D Quantities and Cost"),
      description: bi("Modeldən miqdar çıxarmağı, vahid qiymətlərlə xərc hesablamağı və dəyişikliyin xərcə təsirini öyrənirsiniz.", "Extract quantities from the model, calculate cost with unit rates and assess how changes affect cost."),
      why: bi("Modelə əlavə olunmuş xərc (5D) büdcəni daha dəqiq edir və dəyişikliyin pul təsirini anında göstərir.", "Cost linked to the model (5D) makes budgets more accurate and shows the money impact of a change instantly."),
      outcomes: { az: ["Modeldən miqdar çıxarmaq", "Vahid qiymətlə xərc hesablamaq", "Dəyişikliyin xərc təsirini qiymətləndirmək"], en: ["Extract quantities from a model", "Calculate cost with unit rates", "Assess the cost impact of a change"] },
      prerequisites: bi("Modelləşdirmə və Koordinasiya", "Modelling and Coordination"),
      hours: 12, difficulty: "INTERMEDIATE",
      skills: { az: ["Miqdar çıxarışı", "Xərc hesablaması", "Dəyişiklik təhlili"], en: ["Quantity take-off", "Cost estimation", "Change analysis"] },
      applications: bi("Büdcə hazırlamaq, tender qiymətləri yoxlamaq və dizayn dəyişikliklərinin maliyyə təsirini qiymətləndirmək üçün.", "Preparing budgets, checking tender prices and assessing the financial effect of design changes."),
      resources: [
        { title: "RICS New Rules of Measurement (NRM)", org: "RICS", type: bi("Ölçmə qaydaları", "Measurement rules"), why: bi("Tikinti miqdarlarının ölçülməsi üçün tanınmış qaydalardır.", "Recognised rules for measuring construction quantities.") },
        { title: "Cost Estimating and Cost Planning", org: "Stephen Ashworth və həmmüəllifləri — Routledge", type: bi("Kitab", "Book"), why: bi("Xərc hesablamasının praktiki metodlarını verir.", "Practical methods for cost estimation.") }
      ],
      lessons: [
        { id: "bim3-l1", title: bi("Miqdar çıxarışı (quantity take-off)", "Quantity take-off"),
          body: bi([
            "Modeldən miqdar çıxarmaq elementləri filtrləyib uzunluq, sahə və həcm kimi göstəriciləri toplamaq deməkdir. Məsələn, bütün divar elementlərinin ümumi sahəsi.",
            "Miqdarın dəqiqliyi modelin LOD-una və elementlərin düzgün təsnifatına bağlıdır. Yanlış təsnifat xərci dəyişdirir, buna görə yoxlama mütləqdir."
          ], [
            "Quantity take-off means filtering elements and summing measures such as length, area and volume, for example the total area of all walls.",
            "Accuracy depends on the model's LOD and correct element classification. Wrong classification changes the cost, so checks are essential."
          ]),
          points: bi(["Filtr və toplama", "Uzunluq, sahə, həcm", "Təsnifatın yoxlanması"], ["Filtering and summing", "Length, area, volume", "Checking classification"]),
          video: bi("YouTube-da axtarın: \"BIM quantity take-off explained\"", "Search YouTube for: \"BIM quantity take-off explained\"") },
        { id: "bim3-l2", title: bi("Vahid qiymət və dəyişiklik təsiri", "Unit rates and the impact of change"),
          body: bi([
            "Xərc = miqdar × vahid qiymət. Məsələn, 120 m² divar × 45 AZN/m² = 5400 AZN. Bütün elementlər üçün bu hesablama cəmlənir.",
            "Dizayn dəyişdikdə model yenilənir və miqdarlar avtomatik dəyişir. Bu, dəyişikliyin xərc təsirini dərhal görməyə imkan verir, lakin qiymətlərin yenilənməsi də unudulmamalıdır."
          ], [
            "Cost = quantity × unit rate. For example 120 m² of wall × 45 AZN/m² = 5400 AZN. The totals are summed across all elements.",
            "When the design changes the model updates and quantities change automatically. This shows the cost impact at once, but unit rates must also be kept current."
          ]),
          points: bi(["Xərc = miqdar × vahid qiymət", "Avtomatik yenilənmə", "Qiymətlərin aktuallığı"], ["Cost = quantity × unit rate", "Automatic updates", "Keeping rates current"]),
          video: bi("YouTube-da axtarın: \"BIM 5D cost estimation unit rate example\"", "Search YouTube for: \"BIM 5D cost estimation unit rate example\"") }
      ],
      quiz: [
        { q: bi("Xərc necə hesablanır?", "How is cost calculated?"), options: bi(["Miqdar × vahid qiymət", "Miqdar + vahid qiymət", "Vahid qiymət − miqdar", "Miqdar ÷ 2"], ["Quantity × unit rate", "Quantity + unit rate", "Unit rate − quantity", "Quantity ÷ 2"]), correct: 0, explain: bi("Xərc miqdar və vahid qiymətin hasilidir.", "Cost is quantity times unit rate.") },
        { q: bi("120 m² × 45 AZN/m² neçə AZN edir?", "What is 120 m² × 45 AZN/m²?"), options: bi(["5400 AZN", "5040 AZN", "4500 AZN", "6000 AZN"], ["5400 AZN", "5040 AZN", "4500 AZN", "6000 AZN"]), correct: 0, explain: bi("120 × 45 = 5400.", "120 × 45 = 5400.") },
        { q: bi("Miqdar çıxarışının dəqiqliyi nədən asılıdır?", "Accuracy of quantity take-off depends on?"), options: bi(["Modelin LOD-u və təsnifat", "Modelin rəngi", "Faylın adı", "Serverin yeri"], ["Model LOD and classification", "Model colour", "File name", "Server location"]), correct: 0, explain: bi("LOD və təsnifat miqdarı müəyyən edir.", "LOD and classification determine quantities.") },
        { q: bi("Dizayn dəyişəndə miqdarlar necə dəyişir?", "What happens to quantities when the design changes?"), options: bi(["Model yenilənəndə avtomatik dəyişir", "Heç vaxt dəyişmir", "Yalnız əl ilə", "Yalnız rəngi"], ["They update automatically when the model updates", "They never change", "Only by hand", "Only colour"]), correct: 0, explain: bi("Model miqdarları yenidən hesablayır.", "The model recalculates quantities.") }
      ],
      finalTest: [
        { q: bi("5D nəyi əlavə edir?", "What does 5D add?"), options: bi(["Xərc (maliyyə) məlumatı", "Rəng", "Səs", "Hava"], ["Cost information", "Colour", "Sound", "Weather"]), correct: 0, explain: bi("5D modelə xərci əlavə edir.", "5D adds cost to the model.") },
        { q: bi("Vahid qiymətlər nə vaxt yenilənməlidir?", "When should unit rates be updated?"), options: bi(["Bazar dəyişdikcə və müqavilə öncəsi", "Heç vaxt", "Yalnız ilin sonunda", "Yalnız rəng dəyişəndə"], ["When the market changes and before contracts", "Never", "Only at year end", "Only when colour changes"]), correct: 0, explain: bi("Köhnə qiymət büdcəni səhv göstərir.", "Old rates give a wrong budget.") },
        { q: bi("Yanlış təsnifat nəyə səbəb olur?", "What does wrong classification cause?"), options: bi(["Miqdar və xərcin səhv hesablanması", "Modelin yoxa çıxması", "Heç bir təsir", "Daha yaxşı xərc"], ["Wrong quantities and costs", "The model disappearing", "No effect", "Better cost"]), correct: 0, explain: bi("Təsnifat miqdarı və xərci dəyişir.", "Classification changes quantities and cost.") },
        { q: bi("Dəyişikliyin xərc təsirini qiymətləndirmək üçün nə lazımdır?", "What is needed to assess a change's cost impact?"), options: bi(["Əvvəlki və yeni miqdarların müqayisəsi", "Yalnız şəkil", "Heç nə", "Modelin adı"], ["Comparing old and new quantities", "Only a picture", "Nothing", "The model name"]), correct: 0, explain: bi("Müqayisə fərqi göstərir.", "A comparison shows the difference.") },
        { q: bi("Miqdar çıxarışı nəyi ölçür?", "What does quantity take-off measure?"), options: bi(["Uzunluq, sahə və ya həcm kimi göstəriciləri", "Modelin yaşını", "Serverin sürətini", "Şriftin ölçüsünü"], ["Measures such as length, area or volume", "The model's age", "Server speed", "Font size"]), correct: 0, explain: bi("Miqdar fiziki göstəricilərdir.", "Quantities are physical measures.") }
      ],
      tasks: [
        { id: "bim3-t1", title: bi("Tapşırıq 1 — Xərc hesabı", "Task 1 — Cost calculation"),
          role: bi("Siz tender büdcəsini hazırlayırsınız.", "You prepare a tender budget."),
          scenario: bi("Modeldən: 300 m² döşəmə (vahid 60 AZN/m²), 80 m divar (vahid 45 AZN/m). Ümumi xərci hesablayın.", "From the model: 300 m² floor (60 AZN/m²), 80 m wall (45 AZN/m). Calculate the total cost."),
          instructions: bi("Hər element üçün xərci və cəmi yazın.", "Give each element's cost and the total."),
          criteria: bi(["Döşəmə xərci 18000 AZN", "Divar xərci 3600 AZN", "Cəm 21600 AZN"], ["Floor cost is 18,000 AZN", "Wall cost is 3,600 AZN", "Total is 21,600 AZN"]),
          format: bi("Hesablama", "Calculation"), time: bi("20 dəqiqə", "20 minutes") },
        { id: "bim3-t2", title: bi("Tapşırıq 2 — Dəyişiklik təsiri", "Task 2 — Change impact"),
          role: bi("Memar dizaynı dəyişdi.", "The architect changed the design."),
          scenario: bi("Pəncərə sayı 20-dən 26-ya artdı (hər biri 350 AZN). Xərcin artımını hesablayın və layihə rəhbərinə qısa bildiriş yazın.", "Window count rose from 20 to 26 (350 AZN each). Calculate the cost increase and write a short note to the project manager."),
          instructions: bi("Artımı və bildirişi yazın.", "State the increase and the note."),
          criteria: bi(["Artım 6 × 350 = 2100 AZN", "Bildiriş qısa və aydındır", "Büdcə üzrə qərar üçün tövsiyə var"], ["The increase is 6 × 350 = 2,100 AZN", "The note is short and clear", "There is a recommendation for the budget decision"]),
          format: bi("Hesablama + bildiriş", "Calculation + note"), time: bi("20 dəqiqə", "20 minutes") }
      ],
      stub: false
    },
    {
      id: "bim-104", code: "BIM-104",
      title: bi("Rəqəmsal Təhvil və Tikinti Sahəsində İstifadə", "Digital Handover and On-Site Use"),
      description: bi("Model təhvili, tikinti sahəsində rəqəmsal istifadə və layihənin tamamlanmasında məlumat təhvilini öyrənirsiniz.", "Learn model handover, digital use on site and information delivery at project completion."),
      why: bi("Layihə bitdikdə binanın istismarı üçün məlumat lazımdır. Təhvil zamanı məlumatın itməsi illərlə problem yaradır.", "When a project finishes, the building needs information to operate. Losing data at handover causes problems for years."),
      outcomes: { az: ["Təhvil modelinin tələblərini izah etmək", "Sahədə rəqəmsal istifadəni planlaşdırmaq", "İstismar üçün məlumat təhvilini qiymətləndirmək"], en: ["Explain handover model requirements", "Plan digital use on site", "Assess information handover for operation"] },
      prerequisites: bi("5D Miqdar və Xərc", "5D Quantities and Cost"),
      hours: 12, difficulty: "INTERMEDIATE",
      skills: { az: ["Təhvil", "Sahə üzrə rəqəmsal alətlər", "İstismar məlumatı"], en: ["Handover", "On-site digital tools", "Operational information"] },
      applications: bi("Layihənin sonunda binanın texniki pasportunu və istismar modelini hazırlamaq üçün.", "Preparing the building's technical record and operational model at project end."),
      resources: [
        { title: "ISO 19650-3 — Operational phase", org: "ISO", type: bi("Beynəlxalq standart", "International standard"), why: bi("İstismar mərhələsində məlumatın idarə olunmasını təsvir edir.", "Describes information management in the operational phase.") },
        { title: "Digital Built Britain — Level 3 BIM", org: "UK Government (açıq sənəd)", type: bi("Dövlət sənədi", "Government document"), why: bi("Tikintidə rəqəmsal təhvilin praktiki modelini göstərir.", "Shows a practical model of digital handover in construction.") }
      ],
      lessons: [
        { id: "bim4-l1", title: bi("Təhvil modeli", "The handover model"),
          body: bi([
            "Təhvil modeli (as-built) tikilmiş vəziyyəti əks etdirir: dəyişikliklər, avadanlıq, sistem məlumatları və sənədlər. Tikinti bitəndən sonra model həqiqətə uyğun olmalıdır.",
            "Təhvil zamanı məlumat strukturu (məsələn, aktivlərin siyahısı və texniki sənədlər) əvvəlcədən müəyyən olunmalıdır, əks halda bina istismar zamanı məlumatsız qalır."
          ], [
            "The handover (as-built) model reflects the built condition: changes, equipment, system data and documents. After construction the model must match reality.",
            "The information structure at handover (such as the asset list and technical documents) should be agreed in advance, or the building is left without data in operation."
          ]),
          points: bi(["As-built model", "Aktivlərin siyahısı", "Əvvəlcədən razılaşdırma"], ["The as-built model", "The asset list", "Agreeing in advance"]),
          video: bi("YouTube-da axtarın: \"BIM as-built handover model facility management\"", "Search YouTube for: \"BIM as-built handover model facility management\"") },
        { id: "bim4-l2", title: bi("Sahədə rəqəmsal istifadə", "Digital use on site"),
          body: bi([
            "Sahədə modelə planşetdən baxmaq, QR kodla elementi tapmaq, fotoşəkilləri elementə bağlamaq və dəyişiklikləri dərhal qeyd etmək mümkündür. Bu, məlumatın kağızda itməsinin qarşısını alır.",
            "Sahə məlumatı mərkəzi modelə və ya CDE-yə (ümumi məlumat mühiti) qayıtmalıdır ki, bütün komanda eyni versiyada işləsin."
          ], [
            "On site you can view the model on a tablet, find an element by QR code, attach photos to an element and log changes immediately. This prevents information being lost on paper.",
            "Site data should flow back to the central model or to a Common Data Environment (CDE) so the whole team works on the same version."
          ]),
          points: bi(["Planşet və QR ilə tapma", "Fotoşəkil və element əlaqəsi", "CDE və versiya"], ["Tablet and QR search", "Photos linked to elements", "CDE and versions"]),
          video: bi("YouTube-da axtarın: \"BIM on site tablet QR code construction\"", "Search YouTube for: \"BIM on site tablet QR code construction\"") }
      ],
      quiz: [
        { q: bi("As-built model nəyi göstərir?", "What does an as-built model show?"), options: bi(["Tikilmiş həqiqi vəziyyəti", "Yalnız ilkin konsepsiyanı", "Heç nəyi", "Yalnız rəngi"], ["The real built condition", "Only the initial concept", "Nothing", "Only colour"]), correct: 0, explain: bi("As-built model tikintidən sonrakı vəziyyətdir.", "As-built is the post-construction state.") },
        { q: bi("CDE nədir?", "What is a CDE?"), options: bi(["Ümumi məlumat mühiti", "Bir tikinti maşını", "Beton markası", "Ölçü vahidi"], ["A Common Data Environment", "A construction machine", "A concrete grade", "A unit"]), correct: 0, explain: bi("CDE komanda üçün vahid məlumat mənbəyidir.", "A CDE is the team's single information source.") },
        { q: bi("Sahədə fotoşəkili elementə bağlamağın faydası?", "Benefit of linking site photos to elements?"), options: bi(["Dəyişiklik və məlumat itmir", "Modeli böyüdür", "Rəngi dəyişir", "Heç bir fayda"], ["Changes and information are not lost", "Makes the model bigger", "Changes colour", "No benefit"]), correct: 0, explain: bi("Əlaqə sübut və kontekst verir.", "The link provides evidence and context.") },
        { q: bi("Təhvil strukturu nə vaxt razılaşdırılmalıdır?", "When should the handover structure be agreed?"), options: bi(["Əvvəlcədən", "Bina istismara verildikdən sonra", "Heç vaxt", "Yalnız rəng seçilərkən"], ["In advance", "After the building is in use", "Never", "Only when choosing colours"]), correct: 0, explain: bi("Sonradan məlumat toplamaq çətindir.", "Collecting data later is hard.") }
      ],
      finalTest: [
        { q: bi("İstismar üçün ən vacib məlumat?", "The most important data for operation?"), options: bi(["Aktivlərin və texniki sənədlərin siyahısı", "Binanın rəngi", "Hava proqnozu", "İşçilərin adları"], ["Asset list and technical documents", "The building's colour", "Weather forecast", "Staff names"]), correct: 0, explain: bi("İstismar aktivlərə və sənədlərə əsaslanır.", "Operation relies on assets and documents.") },
        { q: bi("Təhvil zamanı məlumat itsə nə olur?", "If data is lost at handover, what happens?"), options: bi(["İstismarda uzunmüddətli problem", "Heç bir təsiri yoxdur", "Bina daha yaxşı işləyir", "Xərc sıfır olur"], ["Long-term operational problems", "No effect", "The building works better", "Cost drops to zero"]), correct: 0, explain: bi("Məlumatsız bina idarə olunmur.", "A building without data is hard to run.") },
        { q: bi("Sahə məlumatının mərkəzə qayıtması niyə vacibdir?", "Why must site data flow back to the centre?"), options: bi(["Komanda eyni versiyada işləsin", "Serveri yavaşlatmaq", "Modeli gizlətmək", "Rəngi dəyişmək"], ["So the team works on the same version", "To slow the server", "To hide the model", "To change colour"]), correct: 0, explain: bi("Vahid versiya səhvləri azaldır.", "A single version reduces errors.") },
        { q: bi("As-built model ilə dizayn modelinin fərqi?", "Difference between an as-built and a design model?"), options: bi(["As-built real tikintini, dizayn isə planı göstərir", "Eyni şeydir", "Dizayn daha dəqiqdir həmişə", "As-built yalnız rəngdir"], ["As-built shows the real build, design shows the plan", "They are the same", "Design is always more accurate", "As-built is only colour"]), correct: 0, explain: bi("Tikintidən sonra model real vəziyyətə uyğunlaşdırılır.", "After construction the model is aligned with reality.") },
        { q: bi("Rəqəmsal təhvilin əsas məqsədi?", "The main goal of digital handover?"), options: bi(["Binanın istismarını məlumatla dəstəkləmək", "Kağızı tamamilə aradan qaldırmaq", "Heç bir məqsəd yoxdur", "Layihəni gecikdirmək"], ["Supporting operation with information", "Removing paper entirely", "No goal", "Delaying the project"]), correct: 0, explain: bi("Təhvil məlumatı istismar üçün hazırlayır.", "Handover prepares information for operation.") }
      ],
      tasks: [
        { id: "bim4-t1", title: bi("Tapşırıq 1 — Təhvil planı", "Task 1 — Handover plan"),
          role: bi("Siz layihənin təhvil planını hazırlayırsınız.", "You prepare the project's handover plan."),
          scenario: bi("Bina 2027-də istismara veriləcək. Təhvil modelinin və istismar məlumatının hansı elementləri olmalıdır?", "The building opens for use in 2027. What elements must the handover model and operational information include?"),
          instructions: bi("Minimum üç element və hər birinin məqsədini yazın.", "List at least three elements and their purpose."),
          criteria: bi(["As-built model qeyd olunub", "Aktivlərin siyahısı qeyd olunub", "Texniki sənədlərin siyahısı və məsul şəxs qeyd olunub"], ["The as-built model is included", "The asset list is included", "The technical documents list and owner are included"]),
          format: bi("Siyahı + məqsəd", "List + purpose"), time: bi("25 dəqiqə", "25 minutes") },
        { id: "bim4-t2", title: bi("Tapşırıq 2 — Sahə prosesi", "Task 2 — Site process"),
          role: bi("Siz sahədə rəqəmsal qeydiyyat prosesini təşkil edirsiniz.", "You organise digital logging on site."),
          scenario: bi("Sahə işçisi dəyişikliyi gördü və fotoşəkil çəkdi. Dəyişikliyin modelə və CDE-yə necə çatacağını addım-addım yazın.", "A site worker spotted a change and took a photo. Describe step by step how the change reaches the model and the CDE."),
          instructions: bi("Addımları ardıcıl yazın.", "Write the steps in order."),
          criteria: bi(["Elementə bağlama addımı var", "CDE-yə yükləmə addımı var", "Komanda üçün bildiriş addımı var"], ["There is a step to link to the element", "There is a step to upload to the CDE", "There is a notification step for the team"]),
          format: bi("Addım siyahısı", "Step list"), time: bi("20 dəqiqə", "20 minutes") }
      ],
      stub: false
    }
  ];

  const programFinal = [
    { q: bi("BIM-də 'M' nəyi bildirir?", "What does the 'M' in BIM stand for?"), options: bi(["Modeling (modelləşdirmə)", "Money", "Machine", "Material"], ["Modeling", "Money", "Machine", "Material"]), correct: 0, explain: bi("BIM = Building Information Modeling.", "BIM = Building Information Modeling.") },
    { q: bi("LOD 500 nəyə yaxındır?", "LOD 500 is closest to what?"), options: bi(["Tikilmiş (as-built) vəziyyət", "Konseptual kütlə", "Boş sahə", "Yalnız sxem"], ["The as-built condition", "A conceptual mass", "An empty site", "A schematic only"]), correct: 0, explain: bi("LOD 500 tikilmişə yaxındır.", "LOD 500 is close to as-built.") },
    { q: bi("IFC nədir?", "What is IFC?"), options: bi(["Açıq BIM formatı", "Bir proqram", "Beton", "Ölçü vahidi"], ["An open BIM format", "A programme", "Concrete", "A unit"]), correct: 0, explain: bi("IFC məlumatı proqramlar arası ötürür.", "IFC moves data between programmes.") },
    { q: bi("Clash detection nə tapır?", "What does clash detection find?"), options: bi(["Elementlərin toqquşmasını", "Rəngləri", "Ödənişləri", "Şriftləri"], ["Element collisions", "Colours", "Payments", "Fonts"]), correct: 0, explain: bi("Toqquşmalar avtomatik tapılır.", "Collisions are found automatically.") },
    { q: bi("Soft clash nədir?", "What is a soft clash?"), options: bi(["Təmir məsafəsinin pozulması", "Fiziki toqquşma", "Rəng fərqi", "Fayl xətası"], ["Broken maintenance clearance", "Physical collision", "Colour difference", "File error"]), correct: 0, explain: bi("Soft clash məsafə pozuntusudur.", "A soft clash is a clearance breach.") },
    { q: bi("Xərc necə hesablanır?", "How is cost calculated?"), options: bi(["Miqdar × vahid qiymət", "Miqdar + vahid qiymət", "Vahid qiymət − miqdar", "Miqdar ÷ 2"], ["Quantity × unit rate", "Quantity + unit rate", "Unit rate − quantity", "Quantity ÷ 2"]), correct: 0, explain: bi("Xərc hasildir.", "Cost is a product.") },
    { q: bi("ISO 19650 nəyi tənzimləyir?", "What does ISO 19650 govern?"), options: bi(["Binaya aid məlumatın idarə olunması", "Beton markası", "Kran təhlükəsizliyi", "Elektrik"], ["Information management for buildings", "Concrete grades", "Crane safety", "Electrics"]), correct: 0, explain: bi("ISO 19650 məlumat idarəetməsidir.", "ISO 19650 is information management.") },
    { q: bi("CDE nədir?", "What is a CDE?"), options: bi(["Ümumi məlumat mühiti", "Tikinti maşını", "Ölçü vahidi", "Rəng"], ["A Common Data Environment", "A construction machine", "A unit", "A colour"]), correct: 0, explain: bi("CDE vahid məlumat mənbəyidir.", "A CDE is a single information source.") },
    { q: bi("As-built model nəyi göstərir?", "What does an as-built model show?"), options: bi(["Tikilmiş həqiqi vəziyyəti", "Yalnız ideyanı", "Heç nəyi", "Yalnız rəngi"], ["The real built condition", "Only an idea", "Nothing", "Only colour"]), correct: 0, explain: bi("Tikintidən sonra model real vəziyyətə uyğundur.", "After construction the model matches reality.") },
    { q: bi("Dəyişikliyin xərc təsirini necə görmək olar?", "How can you see a change's cost impact?"), options: bi(["Əvvəlki və yeni miqdarları müqayisə etməklə", "Rəngə baxmaqla", "Adını dəyişməklə", "Heç cür"], ["By comparing old and new quantities", "By looking at colour", "By renaming the file", "It cannot be seen"]), correct: 0, explain: bi("Müqayisə fərqi göstərir.", "Comparison shows the difference.") },
    { q: bi("Model təhvilinin əsas məqsədi?", "The main goal of model handover?"), options: bi(["İstismarı məlumatla dəstəkləmək", "Kağızı silmək", "Heç bir məqsəd", "Layihəni gecikdirmək"], ["Supporting operation with information", "Deleting paper", "No goal", "Delaying the project"]), correct: 0, explain: bi("Təhvil istismar üçün məlumat verir.", "Handover provides information for operation.") }
  ];

  register({ id: "bim", code: "IC-LH-BIM", level: "PROFESSIONAL", published: true,
    title: bi("BIM və Rəqəmsal İnşaat", "BIM and Digital Construction"),
    tagline: bi("Modeldən layihəyə, xərcdən istismara", "From model to project, from cost to operation"),
    description: bi("BIM-ə giriş, koordinasiya, 5D xərc və rəqəmsal təhvil üzrə praktiki proqram. Tikinti və layihə idarəetməsi üçün.", "A practical programme on BIM basics, coordination, 5D cost and digital handover for construction and project management."),
    hours: 48, roles: ["BIM koordinatoru", "BIM modelçisi", "Rəqəmsal layihə üzrə mütəxəssis"] },
    subjects, programFinal);
})();
