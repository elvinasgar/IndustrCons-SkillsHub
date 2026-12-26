/* ===== Proqram: AI Engineering (Süni İntellekt Mühəndisliyi) ===== */
(function () {
  const { bi, register } = window.ICL;

  const subjects = [
    {
      id: "aie-101", code: "AIE-101",
      title: bi("Süni İntellektə Giriş", "Introduction to Artificial Intelligence"),
      description: bi("AI-ın tarixini, əsas anlayışlarını və müasir tətbiqlərini öyrənirsiniz.", "Learn the history, core concepts and modern applications of AI."),
      why: bi("AI mühəndisi olmaq üçün əvvəlcə sistemin nəyi və necə öyrəndiyini başa düşmək lazımdır.", "Before engineering AI systems you must understand what they learn and how."),
      outcomes: { az: ["AI, ML və dərin öyrənmə arasındakı fərqi izah etmək", "Qaydaya əsaslanan və öyrənən sistemləri fərqləndirmək", "Real tətbiqləri AI növü ilə əlaqələndirmək"], en: ["Explain the difference between AI, ML and deep learning", "Distinguish rule-based and learning systems", "Match real applications to AI types"] },
      prerequisites: bi("Yoxdur (başlanğıc fənn)", "None (starter subject)"),
      hours: 12, difficulty: "FOUNDATION",
      skills: { az: ["AI terminologiyası", "Sistem növlərinin təhlili"], en: ["AI terminology", "System-type analysis"] },
      applications: bi("Layihə müzakirələrində AI imkanlarını qiymətləndirmək və texniki sənədləri başa düşmək üçün.", "Assessing AI opportunities in project discussions and reading technical documents."),
      resources: [
        { title: "Artificial Intelligence: A Modern Approach", org: "Stuart Russell, Peter Norvig — Pearson", type: bi("Kitab", "Book"), why: bi("AI sahəsinin ən geniş istifadə olunan dərsliyidir.", "The most widely used AI textbook.") },
        { title: "Elements of AI", org: "University of Helsinki", type: bi("Pulsuz onlayn kurs", "Free online course"), why: bi("Texniki biliyi olmayanlar üçün sadə və pulsuz girişdir.", "A simple, free introduction for non-specialists.") }
      ],
      lessons: [
        { id: "aie1-l1", title: bi("AI, ML və dərin öyrənmə", "AI, ML and deep learning"),
          body: bi([
            "Süni intellekt insan kimi düşünməyi tələb edən tapşırıqları yerinə yetirən sistemlərin ümumi adıdır. Machine learning (ML) isə sistemin qaydaları əllə yazılmadan məlumatdan öyrənməsidir. Dərin öyrənmə (deep learning) çoxqatlı neyron şəbəkələrdən istifadə edən ML-in bir sahəsidir.",
            "Qaydaya əsaslanan sistemdə hər addım proqramçı tərəfindən yazılır. Öyrənən sistemdə isə model nümunələrdən qaydaları özü çıxarır. Hansı yanaşmanın seçilməsi məsələnin təbiətindən və məlumatın mövcudluğundan asılıdır."
          ], [
            "Artificial intelligence is the umbrella term for systems that perform tasks requiring human-like reasoning. Machine learning (ML) is when a system learns patterns from data instead of following hand-written rules. Deep learning is a branch of ML that uses multi-layer neural networks.",
            "In a rule-based system a programmer writes every step. In a learning system the model extracts the patterns itself from examples. Which approach fits depends on the problem and on the data you have."
          ]),
          points: bi(["AI ⊃ ML ⊃ Deep Learning", "Qaydaya əsaslanan və öyrənən sistemlər", "Məlumatın rolu"], ["AI ⊃ ML ⊃ Deep Learning", "Rule-based vs. learning systems", "The role of data"]),
          video: bi("YouTube-da axtarın: \"AI vs machine learning vs deep learning explained\"", "Search YouTube for: \"AI vs machine learning vs deep learning explained\"") },
        { id: "aie1-l2", title: bi("AI tarixi və tətbiqləri", "History and applications of AI"),
          body: bi([
            "AI sahəsi 1950-ci illərdə formalaşdı. Uzun 'qış' dövrləri olsa da, son illərdə hesablama gücünün və məlumatın artması ilə sürətli inkişaf baş verdi. Bu inkişaf tibb, logistika, tərcümə və tikinti kimi sahələrə yayılıb.",
            "Tətbiqləri tanımaq üçün sual verin: sistem nəyi proqnozlaşdırır, təsnif edir, yoxsa yaradır? Bu üç kateqoriya əksər real layihələrin əsasını təşkil edir."
          ], [
            "The field formed in the 1950s. After long 'winters' it progressed rapidly as computing power and data grew. Today it reaches medicine, logistics, translation and construction.",
            "To recognise an application ask: does the system predict, classify or generate? These three categories cover most real projects."
          ]),
          points: bi(["AI tarixinin əsas mərhələləri", "Proqnoz, təsnif, yaratma", "Sahələrə tətbiq"], ["Key stages of AI history", "Predict, classify, generate", "Applications across industries"]),
          video: bi("YouTube-da axtarın: \"history of artificial intelligence timeline\"", "Search YouTube for: \"history of artificial intelligence timeline\"") }
      ],
      quiz: [
        { q: bi("Machine learning-in əsas fərqli cəhəti nədir?", "What is the key distinction of machine learning?"), options: bi(["Qaydalar əllə yazılmır, model məlumatdan öyrənir", "Yalnız robotlarda işləyir", "Heç bir məlumat tələb etmir", "Yalnız mətnlə işləyir"], ["Rules are not hand-written; the model learns from data", "It only runs in robots", "It needs no data", "It only works with text"]), correct: 0, explain: bi("ML məlumatdan qaydaları özü çıxarır.", "ML extracts the rules from data itself.") },
        { q: bi("Dərin öyrənmə nəyə əsaslanır?", "What is deep learning based on?"), options: bi(["Çoxqatlı neyron şəbəkələri", "Təsadüfi seçimlər", "Yalnız if-else qaydaları", "Kağız arxivləri"], ["Multi-layer neural networks", "Random choices", "Only if-else rules", "Paper archives"]), correct: 0, explain: bi("Deep learning çoxqatlı neyron şəbəkələrdən istifadə edir.", "Deep learning uses multi-layer neural networks.") },
        { q: bi("Hansı tapşırıq 'proqnoz' kateqoriyasına aiddir?", "Which task belongs to the 'predict' category?"), options: bi(["Gələcək satış həcminin təxmini", "Mətnin yazılması", "Şəkilin yaradılması", "Səsin çalınması"], ["Estimating future sales volume", "Writing a text", "Creating an image", "Playing a sound"]), correct: 0, explain: bi("Proqnoz gələcək dəyərin təxminidir.", "A prediction is an estimate of a future value.") },
        { q: bi("Qaydaya əsaslanan sistemin tipik nümunəsi?", "A typical example of a rule-based system?"), options: bi(["Sabit şərtli çek-siyahı yoxlaması", "Şəkil tanıyan dərin model", "Öyrənən tövsiyə sistemi", "Generativ dil modeli"], ["A fixed-condition checklist validator", "A deep image-recognition model", "A learning recommender", "A generative language model"]), correct: 0, explain: bi("Bütün şərtlər əllə yazılıbsa, bu qaydaya əsaslanan sistemdir.", "If every condition is written by hand, it is rule-based.") }
      ],
      finalTest: [
        { q: bi("AI, ML və dərin öyrənmə arasında düzgün ardıcıllıq hansıdır?", "Which is the correct nesting of AI, ML and deep learning?"), options: bi(["AI ⊃ ML ⊃ Deep Learning", "ML ⊃ AI ⊃ Deep Learning", "Deep Learning ⊃ AI ⊃ ML", "Hamısı bərabərdir"], ["AI ⊃ ML ⊃ Deep Learning", "ML ⊃ AI ⊃ Deep Learning", "Deep Learning ⊃ AI ⊃ ML", "They are all equal"]), correct: 0, explain: bi("AI ən geniş, deep learning isə ML-in daralmış sahəsidir.", "AI is the broadest; deep learning is a narrow branch of ML.") },
        { q: bi("Öyrənən sistemin əsas girişi nədir?", "What is the main input of a learning system?"), options: bi(["Nümunə məlumatlar", "Yalnız əllə yazılmış qaydalar", "Təsadüfi rəqəmlər", "Yalnız istifadəçi adı"], ["Example data", "Only hand-written rules", "Random numbers", "Only a username"]), correct: 0, explain: bi("Öyrənmə nümunələrə əsaslanır.", "Learning is based on examples.") },
        { q: bi("Generativ AI əsasən nə edir?", "What does generative AI mainly do?"), options: bi(["Yeni məzmun (mətn, şəkil) yaradır", "Yalnız cədvəl sıralayır", "Elektrik enerjisi istehsal edir", "Yalnız əllə kodlaşdırılmış cavab verir"], ["Creates new content such as text or images", "Only sorts tables", "Produces electricity", "Only returns hand-coded answers"]), correct: 0, explain: bi("Generativ modellər yeni nümunələr yaradır.", "Generative models create new examples.") },
        { q: bi("Hansı sahə AI tətbiqinə ən uyğundur?", "Which field suits AI applications well?"), options: bi(["Böyük miqdarda məlumat olan təkrarlanan qərarlar", "Heç bir məlumatı olmayan sahə", "Yalnız fiziki sınaq", "Tamamilə təsadüfi proseslər"], ["Repeated decisions with large data volumes", "A field with no data at all", "Physical testing only", "Purely random processes"]), correct: 0, explain: bi("Məlumat çoxluğu öyrənmə üçün əsasdır.", "Data volume is the foundation for learning.") },
        { q: bi("AI sistemi səhv edə bilər. Bu nəyi bildirir?", "An AI system can make mistakes. What does this imply?"), options: bi(["Nəticələrin yoxlanılması və insan nəzarəti lazımdır", "Sistem həmişə düzgündür", "Səhvlər əhəmiyyətsizdir", "Yoxlama lazım deyil"], ["Results must be checked and human oversight is needed", "The system is always right", "Errors are unimportant", "No checking is needed"]), correct: 0, explain: bi("Modellər ehtimal əsasında işləyir və səhv edə bilər.", "Models work on probabilities and can be wrong.") }
      ],
      tasks: [
        { id: "aie1-t1", title: bi("Tapşırıq 1 — Sistem növünü seç", "Task 1 — Choose the system type"),
          role: bi("Siz tikinti şirkətində texniki analitiksiniz.", "You are a technical analyst at a construction company."),
          scenario: bi("Şirkət iki problem təklif edir: (a) faktura nömrələrinin sabit qaydalarla yoxlanması; (b) keçmiş layihələrə görə gecikmə riskinin proqnozu. Hər biri üçün sistem növünü seçin.", "The company proposes two problems: (a) validating invoice numbers against fixed rules; (b) forecasting delay risk from past projects. Pick the system type for each."),
          instructions: bi("Hər problem üçün qaydaya əsaslanan və ya öyrənən yanaşmanı seçin və səbəbini yazın.", "For each problem choose rule-based or learning and justify it."),
          criteria: bi(["(a) qaydaya əsaslanan olaraq düzgün seçilib", "(b) öyrənən (ML) olaraq düzgün seçilib", "Hər seçimin səbəbi məlumat baxımından izah olunub"], ["(a) correctly chosen as rule-based", "(b) correctly chosen as learning (ML)", "Each choice is justified in terms of data"]),
          format: bi("Mətn cavabı", "Written answer"), time: bi("25 dəqiqə", "25 minutes") },
        { id: "aie1-t2", title: bi("Tapşırıq 2 — Tətbiq təsnifatı", "Task 2 — Classify the application"),
          role: bi("Siz AI layihə təklifləri üzrə koordinatorsunuz.", "You coordinate AI project proposals."),
          scenario: bi("Üç təklif: şəkildə təhlükəsizlik dubulqasının tanınması, müştəri üçün e-poçt cavabının yaradılması, satış həcminin proqnozu. Hər birini proqnoz, təsnif və ya yaratma kateqoriyasına aid edin.", "Three proposals: recognising hard hats in images, generating a customer email reply, forecasting sales volume. Assign each to predict, classify or generate."),
          instructions: bi("Hər təklif üçün kateqoriya və bir cümlə izah yazın.", "Give the category and one sentence of explanation for each."),
          criteria: bi(["Üç kateqoriya düzgün seçilib", "Hər biri üçün qısa izah var", "Layihə üçün bir risk qeyd olunub"], ["All three categories are correct", "Each has a short explanation", "One risk per project is noted"]),
          format: bi("Cədvəl + qısa izah", "Table + short explanation"), time: bi("20 dəqiqə", "20 minutes") }
      ],
      stub: false
    },
    {
      id: "aie-102", code: "AIE-102",
      title: bi("Python və Məlumat Strukturları", "Python and Data Structures"),
      description: bi("AI layihələri üçün Python-un əsas sintaksisini, siyahı, lüğət və funksiyalarla işləməyi öyrənirsiniz.", "Learn the core Python syntax and work with lists, dictionaries and functions for AI projects."),
      why: bi("Python AI-da ən çox istifadə olunan dildir. Məlumatı oxumaq və təmizləmək üçün əsas bacarıqdır.", "Python is the most used language in AI. It is the core skill for reading and cleaning data."),
      outcomes: { az: ["Siyahı və lüğətlə məlumat idarə etmək", "Funksiya yazmaq", "Sadə bir məlumat faylını oxumaq və təmizləmək"], en: ["Manage data with lists and dictionaries", "Write functions", "Read and clean a simple data file"] },
      prerequisites: bi("Süni İntellektə Giriş", "Introduction to Artificial Intelligence"),
      hours: 12, difficulty: "FOUNDATION",
      skills: { az: ["Python sintaksisi", "Məlumat strukturları", "Funksiyalar"], en: ["Python syntax", "Data structures", "Functions"] },
      applications: bi("Məlumat təhlili, model təlimi və avtomatlaşdırma skriptləri yazmaq üçün.", "Writing data analysis, model training and automation scripts."),
      resources: [
        { title: "Python Crash Course", org: "Eric Matthes — No Starch Press", type: bi("Kitab", "Book"), why: bi("Sıfırdan Python üçün praktiki dərslikdir.", "A practical Python book from scratch.") },
        { title: "Python Official Tutorial", org: "python.org", type: bi("Rəsmi sənədlər", "Official documentation"), why: bi("Dilin rəsmi və etibarlı izahıdır.", "The official, reliable language reference.") }
      ],
      lessons: [
        { id: "aie2-l1", title: bi("Siyahı və lüğət", "Lists and dictionaries"),
          body: bi([
            "Siyahı (list) sıralı elementlər toplusudur: values = [3, 7, 9]. Elementə indeksi ilə çatırsınız, values[0] birincini verir. Dəyişdirilə bilən olduğu üçün əlavə və silmə mümkündür.",
            "Lüğət (dict) açar–dəyər cütlərini saxlayır: {'ad': 'Əli', 'yaş': 30}. Məlumat sətirlərini strukturlaşdırmaq üçün çox faydalıdır."
          ], [
            "A list is an ordered collection: values = [3, 7, 9]. You access items by index, so values[0] is the first. Lists are mutable, so you can append and remove items.",
            "A dictionary (dict) stores key–value pairs: {'name': 'Ali', 'age': 30}. It is very useful for structuring data rows."
          ]),
          points: bi(["Siyahı və indeks", "Lüğət: açar–dəyər", "Mutable və immutable fərqi"], ["Lists and indexing", "Dictionaries: key–value", "Mutable vs. immutable"]),
          video: bi("YouTube-da axtarın: \"Python lists and dictionaries tutorial\"", "Search YouTube for: \"Python lists and dictionaries tutorial\"") },
        { id: "aie2-l2", title: bi("Funksiyalar və təmiz kod", "Functions and clean code"),
          body: bi([
            "Funksiya təkrarlanan məntiqi bir dəfə yazıb adla çağırmağa imkan verir: def area(a, b): return a * b. Hər funksiya bir iş görməlidir.",
            "Təmiz kod üçün dəyişən adları mənalı olmalı, təkrardan qaçılmalı və nəticələr test edilməlidir. AI layihələrində bu, səhvləri erkən tapmağa kömək edir."
          ], [
            "A function lets you write repeated logic once and call it by name: def area(a, b): return a * b. Each function should do one job.",
            "For clean code, use meaningful names, avoid repetition and test your results. In AI projects this helps catch errors early."
          ]),
          points: bi(["def və return", "Bir funksiya — bir iş", "Sadə testlər"], ["def and return", "One function, one job", "Simple tests"]),
          video: bi("YouTube-da axtarın: \"Python functions beginner tutorial\"", "Search YouTube for: \"Python functions beginner tutorial\"") }
      ],
      quiz: [
        { q: bi("values[0] nəyi qaytarır (values = [3, 7, 9])?", "What does values[0] return (values = [3, 7, 9])?"), options: bi(["3", "7", "9", "0"], ["3", "7", "9", "0"]), correct: 0, explain: bi("Python indeksləmə 0-dan başlayır.", "Python indexing starts at 0.") },
        { q: bi("Lüğətdə açar nəyə deyilir?", "What is a key in a dictionary?"), options: bi(["Dəyəri tapmaq üçün istifadə olunan ad", "Siyahının uzunluğu", "Funksiyanın nəticəsi", "Faylın adı"], ["The name used to look up a value", "The list length", "The function result", "The file name"]), correct: 0, explain: bi("Açar lüğətdə dəyəri tapmağa imkan verir.", "A key lets you look up a value.") },
        { q: bi("return ifadəsi nə edir?", "What does the return statement do?"), options: bi(["Funksiyadan nəticə qaytarır", "Proqramı dayandırır", "Dəyişəni silir", "Faylı açır"], ["Sends a result back from the function", "Stops the program", "Deletes a variable", "Opens a file"]), correct: 0, explain: bi("return funksiyanın çıxış dəyərini verir.", "return gives the function's output value.") },
        { q: bi("Siyahıya yeni element əlavə etmək üçün hansı metod?", "Which method adds a new item to a list?"), options: bi(["append()", "remove()", "sort()", "len()"], ["append()", "remove()", "sort()", "len()"]), correct: 0, explain: bi("append() sona element əlavə edir.", "append() adds an item at the end.") }
      ],
      finalTest: [
        { q: bi("Lüğət necə yazılır?", "How is a dictionary written?"), options: bi(["{'a': 1}", "['a', 1]", "('a', 1)", "<a:1>"], ["{'a': 1}", "['a', 1]", "('a', 1)", "<a:1>"]), correct: 0, explain: bi("Lüğət fiqurlu mötərizə ilə yazılır.", "Dictionaries use curly braces.") },
        { q: bi("def area(a, b): return a * b çağırışı area(2, 5) nəyə bərabərdir?", "What does area(2, 5) return for def area(a, b): return a * b?"), options: bi(["10", "7", "25", "3"], ["10", "7", "25", "3"]), correct: 0, explain: bi("2 × 5 = 10.", "2 × 5 = 10.") },
        { q: bi("Siyahının uzunluğunu hansı funksiya verir?", "Which function gives the length of a list?"), options: bi(["len()", "size()", "count_all()", "length()"], ["len()", "size()", "count_all()", "length()"]), correct: 0, explain: bi("Python-da len() uzunluğu verir.", "In Python, len() returns the length.") },
        { q: bi("Təmiz kodun əsas prinsipi hansıdır?", "What is a core principle of clean code?"), options: bi(["Mənalı adlar və təkrardan qaçmaq", "Hər şeyi bir sətirə yazmaq", "Test etməmək", "Qısa adlar"], ["Meaningful names and avoiding repetition", "Writing everything on one line", "Skipping tests", "Very short names"]), correct: 0, explain: bi("Oxunaqlı kod səhvləri azaldır.", "Readable code reduces errors.") },
        { q: bi("values = [1, 2, 3] üçün sum(values) nəyə bərabərdir?", "For values = [1, 2, 3], what is sum(values)?"), options: bi(["6", "3", "5", "123"], ["6", "3", "5", "123"]), correct: 0, explain: bi("1 + 2 + 3 = 6.", "1 + 2 + 3 = 6.") }
      ],
      tasks: [
        { id: "aie2-t1", title: bi("Tapşırıq 1 — Sıcaqlıq siyahısı", "Task 1 — Temperature list"),
          role: bi("Siz tikinti sahəsində məlumat toplayırsınız.", "You collect data on a construction site."),
          scenario: bi("Bir həftəlik gündəlik maksimum temperatur siyahısı verilib: [18, 21, 25, 19, 30, 27, 22]. Ortalamanı və ən isti günün indeksini tapan kodu yazın.", "A list of daily maximum temperatures is given: [18, 21, 25, 19, 30, 27, 22]. Write code that finds the average and the index of the hottest day."),
          instructions: bi("sum, len və max/index funksiyalarından istifadə edin. Kodu və nəticəni yazın.", "Use sum, len and max/index. Write the code and the result."),
          criteria: bi(["Ortalama düzgün hesablanıb (≈23.14)", "Ən isti günün indeksi düzgündür (4)", "Kod oxunaqlıdır"], ["The average is correct (≈23.14)", "The hottest-day index is correct (4)", "The code is readable"]),
          format: bi("Kod + nəticə", "Code + result"), time: bi("30 dəqiqə", "30 minutes") },
        { id: "aie2-t2", title: bi("Tapşırıq 2 — Funksiya yaz", "Task 2 — Write a function"),
          role: bi("Siz məlumat təmizləyən skript yazırsınız.", "You are writing a data-cleaning script."),
          scenario: bi("Sənəd nömrələrinin siyahısında boşluqlar və kiçik hərflər var. Bütün nömrələri təmizləyib böyük hərflə qaytaran funksiya yazın.", "A list of document numbers has spaces and lowercase letters. Write a function that cleans every number and returns it in uppercase."),
          instructions: bi("Funksiya adı və parametri aydın olsun; strip() və upper() istifadə edin.", "Use a clear function name and parameter; use strip() and upper()."),
          criteria: bi(["Funksiya def ilə yazılıb", "strip() və upper() düzgün işlənib", "Nəticə return ilə qaytarılır"], ["The function is defined with def", "strip() and upper() are used correctly", "The result is returned with return"]),
          format: bi("Funksiya kodu", "Function code"), time: bi("30 dəqiqə", "30 minutes") }
      ],
      stub: false
    },
    {
      id: "aie-103", code: "AIE-103",
      title: bi("LLM və Prompt Mühəndisliyi", "LLMs and Prompt Engineering"),
      description: bi("Böyük dil modellərinin işləmə prinsipini, prompt dizaynını və RAG yanaşmasını öyrənirsiniz.", "Learn how large language models work, how to design prompts and the RAG approach."),
      why: bi("Bugünkü AI məhsullarının əksəriyyəti LLM üzərində qurulur. Onlardan düzgün və təhlükəsiz istifadə etmək əsas bacarıqdır.", "Most AI products today are built on LLMs. Using them correctly and safely is a core skill."),
      outcomes: { az: ["LLM-in tokenlə işləmə prinsipini izah etmək", "Strukturlu prompt yazmaq", "RAG yanaşmasını izah etmək"], en: ["Explain how an LLM works with tokens", "Write structured prompts", "Explain the RAG approach"] },
      prerequisites: bi("Python və Məlumat Strukturları", "Python and Data Structures"),
      hours: 12, difficulty: "INTERMEDIATE",
      skills: { az: ["Prompt dizaynı", "RAG", "Modelin məhdudiyyətlərinin qiymətləndirilməsi"], en: ["Prompt design", "RAG", "Assessing model limits"] },
      applications: bi("Daxili sənəd axtarışı, müştəri dəstəyi botları və məzmun köməkçiləri qurmaq üçün.", "Building internal document search, support bots and content assistants."),
      resources: [
        { title: "Prompt Engineering Guide", org: "DAIR.AI (açıq mənbə)", type: bi("Onlayn bələdçi", "Online guide"), why: bi("Prompt texnikalarını nümunələrlə izah edir.", "Explains prompt techniques with examples.") },
        { title: "Retrieval-Augmented Generation (RAG) — Lewis et al., 2020", org: "Facebook AI Research (arXiv)", type: bi("Elmi məqalə", "Research paper"), why: bi("RAG yanaşmasının əsas elmi mənbəyidir.", "The foundational research paper on RAG.") }
      ],
      lessons: [
        { id: "aie3-l1", title: bi("Tokenlər və model necə yazır", "Tokens and how a model writes"),
          body: bi([
            "LLM mətni tokenlərə bölür (söz, hissə-söz və ya işarə) və hər növbədə növbəti tokenin ehtimalını hesablayır. Cavab bu ehtimalların ardıcıl seçilməsindən yaranır, buna görə eyni sual fərqli cavab verə bilər.",
            "Modelin 'bilik' həddi və kontekst pəncərəsi var. Kontekstə yalnız müəyyən miqdar mətn sığır, buna görə uzun sənədlər üçün ayrıca strategiya lazımdır."
          ], [
            "An LLM splits text into tokens (words, sub-words or symbols) and predicts the next token's probability at each step. The answer emerges from sampling these probabilities, so the same question can get different answers.",
            "A model has a knowledge cutoff and a context window. Only a limited amount of text fits, so long documents need a separate strategy."
          ]),
          points: bi(["Token nədir", "Ehtimal əsaslı generasiya", "Kontekst pəncərəsi"], ["What a token is", "Probability-based generation", "The context window"]),
          video: bi("YouTube-da axtarın: \"how large language models work tokens\"", "Search YouTube for: \"how large language models work tokens\"") },
        { id: "aie3-l2", title: bi("Prompt dizaynı və RAG", "Prompt design and RAG"),
          body: bi([
            "Yaxşı prompt rol, kontekst, tapşırıq, format və məhdudiyyətlərdən ibarət olur. Nümunə (few-shot) vermək çox vaxt nəticəni əhəmiyyətli dərəcədə yaxşılaşdırır.",
            "RAG (Retrieval-Augmented Generation) modelə cavab verməzdən əvvəl sənəd bazasından uyğun parçaları əlavə edir. Bu, cavabların mənbəyə bağlanmasını və yenilənməsini asanlaşdırır."
          ], [
            "A good prompt includes role, context, task, format and constraints. Giving a few examples (few-shot) often improves results considerably.",
            "RAG (Retrieval-Augmented Generation) adds relevant passages from a document store before the model answers. This ties answers to sources and makes them easier to update."
          ]),
          points: bi(["Prompt-un 5 elementi", "Few-shot nümunələr", "RAG: axtarış + generasiya"], ["Five parts of a prompt", "Few-shot examples", "RAG: retrieval + generation"]),
          video: bi("YouTube-da axtarın: \"RAG retrieval augmented generation explained\"", "Search YouTube for: \"RAG retrieval augmented generation explained\"") }
      ],
      quiz: [
        { q: bi("LLM mətni nə ilə işləyir?", "What does an LLM process text as?"), options: bi(["Tokenlər", "Yalnız sözlər", "Şəkillər", "Səs dalğaları"], ["Tokens", "Only whole words", "Images", "Sound waves"]), correct: 0, explain: bi("Mətn tokenlərə bölünür.", "Text is split into tokens.") },
        { q: bi("Eyni suala fərqli cavab verilməsinin səbəbi?", "Why can the same question get different answers?"), options: bi(["Cavab ehtimal əsasında seçilir", "Model hər dəfə yenidən öyrənir", "Sual səhv yazılıb", "Server dəyişir"], ["Answers are sampled from probabilities", "The model retrains every time", "The question was mistyped", "The server changed"]), correct: 0, explain: bi("Generasiya ehtimallara əsaslanır.", "Generation is based on probabilities.") },
        { q: bi("Strukturlu prompt-a hansı element daxil deyil?", "Which element is NOT typically part of a structured prompt?"), options: bi(["Modelin şəxsi parolu", "Rol", "Format", "Məhdudiyyət"], ["The model's private password", "Role", "Format", "Constraints"]), correct: 0, explain: bi("Prompt-a məxfi məlumat yazmaq olmaz.", "Secrets should never go into a prompt.") },
        { q: bi("RAG nəyi əlavə edir?", "What does RAG add?"), options: bi(["Sənəd bazasından uyğun parçalar", "Yeni fiziki server", "Modelin rəngi", "Avtomatik ödəniş"], ["Relevant passages from a document store", "A new physical server", "A colour theme", "Automatic payments"]), correct: 0, explain: bi("RAG cavaba mənbə parçalarını əlavə edir.", "RAG adds source passages to the answer.") }
      ],
      finalTest: [
        { q: bi("Kontekst pəncərəsi nəyi bildirir?", "What does the context window mean?"), options: bi(["Modelin bir sorğuda qəbul edə biləcəyi mətnin həddi", "Ekranın ölçüsü", "Modelin yaşı", "Serverin RAM-ı"], ["The amount of text the model can take in one request", "Screen size", "The model's age", "Server RAM"]), correct: 0, explain: bi("Kontekst pəncərəsi sorğunun tutumudur.", "The context window is the request capacity.") },
        { q: bi("Few-shot prompting nədir?", "What is few-shot prompting?"), options: bi(["Prompt-a bir neçə nümunə əlavə etmək", "Modeli yenidən öyrətmək", "Sorğunu qısaltmaq", "Cavabı silmək"], ["Adding a few examples to the prompt", "Retraining the model", "Shortening the request", "Deleting the answer"]), correct: 0, explain: bi("Nümunələr modelə formatı göstərir.", "Examples show the model the expected format.") },
        { q: bi("RAG-ın əsas üstünlüyü nədir?", "What is the main advantage of RAG?"), options: bi(["Cavabları mənbəyə bağlayır və məlumatı asan yeniləyir", "Modeli tamamilə pulsuz edir", "Səhvləri tamamilə aradan qaldırır", "Fayl ölçüsünü azaldır"], ["Ties answers to sources and makes updates easy", "Makes the model free", "Eliminates all errors", "Shrinks file size"]), correct: 0, explain: bi("RAG səhvləri azaltmağa kömək edir, lakin tamamilə aradan qaldırmır.", "RAG reduces errors but does not eliminate them.") },
        { q: bi("LLM cavabına nə vaxt inanmamaq lazımdır?", "When should you be sceptical of an LLM answer?"), options: bi(["Mənbə yoxdursa və ya rəqəm/fakt yoxlanmırsa", "Cavab qısa olduqda", "Cavab Azərbaycan dilində olduqda", "Hər zaman"], ["When there is no source and facts or figures are unchecked", "When the answer is short", "When it is in Azerbaijani", "Always"]), correct: 0, explain: bi("Faktlar mənbə ilə yoxlanmalıdır.", "Facts must be verified against sources.") },
        { q: bi("Prompt-da məxfi məlumat göndərmək necədir?", "What about sending confidential data in a prompt?"), options: bi(["Təhlükəlidir; siyasət və məxfilik qaydalarına baxmaq lazımdır", "Tamamilə təhlükəsizdir", "Məcburidir", "Heç bir təsiri yoxdur"], ["Risky; check policy and privacy rules first", "Completely safe", "Mandatory", "No effect at all"]), correct: 0, explain: bi("Məxfi məlumat üçün təşkilat siyasəti əsasdır.", "Organisational policy governs confidential data.") }
      ],
      tasks: [
        { id: "aie3-t1", title: bi("Tapşırıq 1 — Prompt dizaynı", "Task 1 — Prompt design"),
          role: bi("Siz tikinti layihəsi üçün sənəd xülasəsi hazırlayırsınız.", "You prepare document summaries for a construction project."),
          scenario: bi("Model 20 səhifəlik təhlükəsizlik hesabatının qısa xülasəsini çıxarmalıdır. Rol, kontekst, format və məhdudiyyətləri daxil edən bir prompt yazın.", "A model must summarise a 20-page safety report. Write a prompt including role, context, format and constraints."),
          instructions: bi("Prompt-u yazın və hər elementi qeyd edin.", "Write the prompt and label each element."),
          criteria: bi(["Rol və kontekst var", "Çıxış formatı təyin olunub", "Məhdudiyyət (məsələn, rəqəmləri mənbə ilə göstərmək) var"], ["A role and context are present", "The output format is defined", "A constraint (e.g. cite figures with page numbers) is present"]),
          format: bi("Prompt mətni", "Prompt text"), time: bi("25 dəqiqə", "25 minutes") },
        { id: "aie3-t2", title: bi("Tapşırıq 2 — RAG planı", "Task 2 — RAG plan"),
          role: bi("Siz şirkətin daxili sənəd axtarışı üçün RAG planı hazırlayırsınız.", "You plan a RAG system for internal document search."),
          scenario: bi("Şirkətdə 5000 texniki sənəd var. Onlardan cavab verən bir köməkçi istənilir. Sənəd bazasından necə istifadə edəcəyinizi və cavabların mənbəsini necə göstərəcəyinizi planlaşdırın.", "A company has 5000 technical documents. It wants an assistant that answers from them. Plan how to use the document store and how answers will cite sources."),
          instructions: bi("Sənədlərin hissələrə bölünməsi, axtarış və cavab formatı addımlarını yazın.", "Describe chunking, retrieval and the answer format."),
          criteria: bi(["Sənəd bölgüsü (chunking) izah olunub", "Axtarış addımı var", "Mənbə göstərilməsi planlaşdırılıb"], ["Document chunking is explained", "A retrieval step is included", "Source citation is planned"]),
          format: bi("Plan (addım-addım)", "Plan (step by step)"), time: bi("30 dəqiqə", "30 minutes") }
      ],
      stub: false
    },
    {
      id: "aie-104", code: "AIE-104",
      title: bi("AI Sistemlərinin Yerləşdirilməsi və Etika", "Deploying AI Systems and Ethics"),
      description: bi("Modelin istifadəyə verilməsi, monitorinq, qərəzlilik və məsuliyyətli AI prinsiplərini öyrənirsiniz.", "Learn how to deploy models, monitor them, handle bias and apply responsible AI principles."),
      why: bi("Modelin laboratoriyada işləməsi kifayət deyil; real istifadəçilərə xidmət etməsi, izlənməsi və ədalətli olması vacibdir.", "A model that works in a lab is not enough; it must serve real users, be monitored and be fair."),
      outcomes: { az: ["Modelin deployment mərhələlərini izah etmək", "Model driftini aşkar etmək", "Qərəzlilik riskini qiymətləndirmək"], en: ["Describe model deployment stages", "Detect model drift", "Assess bias risk"] },
      prerequisites: bi("LLM və Prompt Mühəndisliyi", "LLMs and Prompt Engineering"),
      hours: 12, difficulty: "INTERMEDIATE",
      skills: { az: ["Deployment", "Monitorinq", "Məsuliyyətli AI"], en: ["Deployment", "Monitoring", "Responsible AI"] },
      applications: bi("AI xidmətini istifadəyə vermək, onun keyfiyyətini izləmək və etik risklərə qarşı tədbir görmək üçün.", "Releasing an AI service, tracking its quality and mitigating ethical risks."),
      resources: [
        { title: "Machine Learning Operations (MLOps) — Google Cloud Architecture", org: "Google Cloud", type: bi("Onlayn sənəd", "Online documentation"), why: bi("Modelin istehsalda idarə olunması prinsiplərini izah edir.", "Explains principles of running models in production.") },
        { title: "Ethics Guidelines for Trustworthy AI", org: "European Commission — High-Level Expert Group", type: bi("Rəsmi təlimat", "Official guidelines"), why: bi("Etibarlı AI üçün əsas prinsipləri sadalayır.", "Lists core principles for trustworthy AI.") }
      ],
      lessons: [
        { id: "aie4-l1", title: bi("Deployment və monitorinq", "Deployment and monitoring"),
          body: bi([
            "Model istifadəyə verilməzdən əvvəl test mühitində yoxlanır, sonra kiçik bir istifadəçi qrupuna açılır (canary). Versiyalar saxlanılır ki, lazım gələrsə geri qaytarmaq mümkün olsun.",
            "İstehsalda model driftini izləmək vacibdir: məlumatın paylanması dəyişdikdə model köhnəlir. Dəqiqlik, gecikmə və xətalar üzrə göstəricilər müntəzəm yoxlanmalıdır."
          ], [
            "Before release a model is tested in a staging environment, then opened to a small group of users (canary release). Versions are kept so you can roll back if needed.",
            "In production it is essential to watch for model drift: when the data distribution changes, the model gets stale. Accuracy, latency and errors should be checked regularly."
          ]),
          points: bi(["Test, canary, rollback", "Model driftini aşkar etmək", "Dəqiqlik və gecikmə göstəriciləri"], ["Test, canary, rollback", "Detecting model drift", "Accuracy and latency metrics"]),
          video: bi("YouTube-da axtarın: \"model deployment monitoring drift explained\"", "Search YouTube for: \"model deployment monitoring drift explained\"") },
        { id: "aie4-l2", title: bi("Qərəzlilik və məsuliyyətli AI", "Bias and responsible AI"),
          body: bi([
            "Model təlim məlumatındakı qərəzləri öyrənə və gücləndirə bilər. Məsələn, bir qrup üçün az nümunə varsa, model o qrup üçün daha pis işləyə bilər. Risk qiymətləndirməsi bu halları əvvəlcədən axtarmalıdır.",
            "Məsuliyyətli AI şəffaflıq, insan nəzarəti, məxfilik və hesabatlılıq prinsiplərinə əsaslanır. Qərar təsir edən sistemlərdə insan son sözü saxlamalıdır."
          ], [
            "A model can learn and amplify biases in its training data. For example, if one group has few examples the model may perform worse for that group. Risk assessment should search for such cases in advance.",
            "Responsible AI rests on transparency, human oversight, privacy and accountability. In decision-affecting systems a human should keep the final say."
          ]),
          points: bi(["Təlim məlumatında qərəzlilik", "Alt-qrup performansı", "İnsan nəzarəti"], ["Bias in training data", "Subgroup performance", "Human oversight"]),
          video: bi("YouTube-da axtarın: \"AI bias explained examples\"", "Search YouTube for: \"AI bias explained examples\"") }
      ],
      quiz: [
        { q: bi("Canary release nədir?", "What is a canary release?"), options: bi(["Yeni versiyanı kiçik istifadəçi qrupuna açmaq", "Modeli silmək", "Serveri söndürmək", "Məlumatı şifrələmək"], ["Opening a new version to a small group of users", "Deleting the model", "Shutting down the server", "Encrypting data"]), correct: 0, explain: bi("Riski azaltmaq üçün yeni versiya əvvəl kiçik qrupa verilir.", "A new version goes to a small group first to limit risk.") },
        { q: bi("Model driftı nədir?", "What is model drift?"), options: bi(["Məlumatın paylanmasının dəyişməsi ilə modelin köhnəlməsi", "Modelin rənginin dəyişməsi", "Serverin yavaşlaması", "Fayl adının dəyişməsi"], ["Model getting stale as the data distribution changes", "The model's colour changing", "Server slowdown", "A file being renamed"]), correct: 0, explain: bi("Driftı aşkar etmək üçün göstəricilər izlənir.", "Metrics are tracked to detect drift.") },
        { q: bi("Qərəzlilik hardan yarana bilər?", "Where can bias come from?"), options: bi(["Təlim məlumatının balanssız olmasından", "Yalnız kodun uzunluğundan", "Serverin yerindən", "Modelin adından"], ["Unbalanced training data", "Only the code length", "The server location", "The model's name"]), correct: 0, explain: bi("Balanssız məlumat modelin qərəzli olmasına səbəb olur.", "Unbalanced data makes a model biased.") },
        { q: bi("Məsuliyyətli AI-da hansı prinsip vacibdir?", "Which principle is essential in responsible AI?"), options: bi(["İnsan nəzarəti və şəffaflıq", "Qərarları tamamilə avtomatlaşdırmaq", "Məxfiliyi nəzərə almamaq", "Hesabatlılığı silmək"], ["Human oversight and transparency", "Fully automating decisions", "Ignoring privacy", "Dropping accountability"]), correct: 0, explain: bi("İnsan nəzarəti və şəffaflıq etik AI-ın əsasıdır.", "Human oversight and transparency are the basis of ethical AI.") }
      ],
      finalTest: [
        { q: bi("Deployment-dan əvvəl hansı mərhələ ən vacibdir?", "Which stage is most important before deployment?"), options: bi(["Test mühitində yoxlama", "Modelin adını dəyişmək", "Serveri boyamaq", "Sənədi çap etmək"], ["Testing in a staging environment", "Renaming the model", "Painting the server", "Printing the document"]), correct: 0, explain: bi("Test mühiti istehsaldakı riskləri azaldır.", "A staging environment reduces production risk.") },
        { q: bi("Versiyaların saxlanılmasının səbəbi?", "Why keep model versions?"), options: bi(["Lazım gələrsə əvvəlki versiyaya qayıtmaq", "Yer tutmaq üçün", "Vergi üçün", "Səhvləri gizlətmək üçün"], ["To roll back to a previous version if needed", "To take up space", "For tax reasons", "To hide mistakes"]), correct: 0, explain: bi("Geri qaytarma imkanı xidməti qoruyur.", "Rollback protects the service.") },
        { q: bi("Alt-qrup performansı nəyi yoxlayır?", "What does subgroup performance testing check?"), options: bi(["Modelin müxtəlif qruplar üçün bərabər işləməsini", "Serverin sürətini", "Şriftin ölçüsünü", "Faylın ölçüsünü"], ["Whether the model works equally for different groups", "Server speed", "Font size", "File size"]), correct: 0, explain: bi("Ümumi dəqiqlik bəzi qrupları gizlədə bilər.", "Overall accuracy can hide weak groups.") },
        { q: bi("Məxfilik baxımından hansı təcrübə düzgündür?", "Which practice is correct for privacy?"), options: bi(["Şəxsi məlumatı minimuma endirmək", "Hər şeyi saxlamaq", "Parolları açıq yazmaq", "Məlumatı paylaşmaq"], ["Minimising personal data", "Storing everything", "Writing passwords in plain text", "Sharing data freely"]), correct: 0, explain: bi("Yalnız lazım olan məlumat toplanmalıdır.", "Collect only the data you need.") },
        { q: bi("Model 95% dəqiq işləyirsə, bu həmişə yetərlidirmi?", "If a model is 95% accurate, is that always sufficient?"), options: bi(["Xeyr, alt-qrupları və riskləri də yoxlamaq lazımdır", "Bəli, həmişə", "Dəqiqlik əhəmiyyətsizdir", "Yalnız sürət vacibdir"], ["No, subgroups and risks must also be checked", "Yes, always", "Accuracy is irrelevant", "Only speed matters"]), correct: 0, explain: bi("Ümumi dəqiqlik təhlükəli ola bilər.", "Overall accuracy alone can be misleading.") }
      ],
      tasks: [
        { id: "aie4-t1", title: bi("Tapşırıq 1 — Deployment planı", "Task 1 — Deployment plan"),
          role: bi("Siz AI xidmətinin istifadəyə verilməsini planlaşdırırsınız.", "You plan the release of an AI service."),
          scenario: bi("Model sənəd təsnifatı edir. Test, canary buraxılışı, monitorinq və geri qaytarma addımlarını olan planı yazın.", "A model classifies documents. Write a plan covering testing, canary release, monitoring and rollback."),
          instructions: bi("Hər mərhələ üçün nə edəcəyinizi və hansı göstəricini izləyəcəyinizi yazın.", "For each stage state what you do and which metric you watch."),
          criteria: bi(["Test mərhələsi var", "Canary buraxılışı var", "Monitorinq göstəriciləri və geri qaytarma planı var"], ["A testing stage is present", "A canary release is present", "Monitoring metrics and a rollback plan are present"]),
          format: bi("Plan (mərhələlər üzrə)", "Plan (by stage)"), time: bi("30 dəqiqə", "30 minutes") },
        { id: "aie4-t2", title: bi("Tapşırıq 2 — Qərəzlilik yoxlaması", "Task 2 — Bias check"),
          role: bi("Siz AI modelinin etik yoxlamasını aparırsınız.", "You perform the ethical review of an AI model."),
          scenario: bi("İşə qəbul üçün model namizədləri sıralayır. Təlim məlumatında bir qrupun nümunələri çox azdır. Riskləri və yoxlama planını yazın.", "A model ranks job candidates. One group has very few examples in the training data. Describe the risks and a review plan."),
          instructions: bi("Riskləri sadalayın, alt-qrup yoxlamasını və insan nəzarətini daxil edin.", "List the risks and include a subgroup check and human oversight."),
          criteria: bi(["Qərəzlilik riski izah olunub", "Alt-qrup yoxlaması planlaşdırılıb", "İnsan nəzarəti təklif olunub"], ["The bias risk is explained", "A subgroup check is planned", "Human oversight is proposed"]),
          format: bi("Risk analizi", "Risk analysis"), time: bi("30 dəqiqə", "30 minutes") }
      ],
      stub: false
    }
  ];

  const programFinal = [
    { q: bi("AI, ML və dərin öyrənmənin düzgün əlaqəsi?", "Which correctly relates AI, ML and deep learning?"), options: bi(["AI ⊃ ML ⊃ Deep Learning", "ML ⊃ AI", "Deep Learning ⊃ AI", "Hamısı eynidir"], ["AI ⊃ ML ⊃ Deep Learning", "ML ⊃ AI", "Deep Learning ⊃ AI", "All are the same"]), correct: 0, explain: bi("AI ən geniş anlayışdır.", "AI is the broadest concept.") },
    { q: bi("Python-da siyahının elementinə indeksləmə necə başlayır?", "Where does list indexing start in Python?"), options: bi(["0", "1", "-1", "10"], ["0", "1", "-1", "10"]), correct: 0, explain: bi("Python indeksləri 0-dan başlayır.", "Python indices start at 0.") },
    { q: bi("RAG nəyə xidmət edir?", "What does RAG serve?"), options: bi(["Cavabı sənəd parçaları ilə əsaslandırmaq", "Modelin ölçüsünü artırmaq", "Rəngli interfeys", "Serveri söndürmək"], ["Grounding answers in document passages", "Enlarging the model", "A colourful interface", "Shutting down servers"]), correct: 0, explain: bi("RAG cavabı mənbəyə bağlayır.", "RAG grounds answers in sources.") },
    { q: bi("Model driftı nə zaman baş verir?", "When does model drift happen?"), options: bi(["Məlumatın paylanması dəyişdikdə", "Heç vaxt", "Yalnız test zamanı", "Modelin adı dəyişəndə"], ["When the data distribution changes", "Never", "Only during testing", "When the model is renamed"]), correct: 0, explain: bi("Dəyişən məlumat modelin dəqiqliyini azaldır.", "Changing data lowers accuracy.") },
    { q: bi("Canary release hansı riski azaldır?", "Which risk does a canary release reduce?"), options: bi(["Yeni versiyanın hamıya birdən təsir etməsi", "Elektrik kəsintisi", "Şifrənin unudulması", "Sənədin çap xətası"], ["A new version affecting everyone at once", "Power cuts", "Forgotten passwords", "Printing errors"]), correct: 0, explain: bi("Kiçik qrup əvvəl yoxlayır.", "A small group tests first.") },
    { q: bi("Few-shot prompting nədir?", "What is few-shot prompting?"), options: bi(["Prompt-a nümunələr əlavə etmək", "Modeli yenidən öyrətmək", "Cavabı silmək", "Sorğunu dayandırmaq"], ["Adding examples to the prompt", "Retraining the model", "Deleting the answer", "Stopping the request"]), correct: 0, explain: bi("Nümunələr formatı göstərir.", "Examples show the format.") },
    { q: bi("Qərəzlilik riskinin əsas səbəbi?", "The main cause of bias risk?"), options: bi(["Balanssız təlim məlumatı", "Qısa kod", "Böyük ekran", "Yavaş internet"], ["Unbalanced training data", "Short code", "A large screen", "Slow internet"]), correct: 0, explain: bi("Məlumat qərəzi modelə keçir.", "Data bias carries into the model.") },
    { q: bi("Əsas AI məhsulu üçün ən düzgün yanaşma?", "The most correct approach for an AI product?"), options: bi(["Test, monitorinq və insan nəzarəti", "Yalnız sürətli buraxılış", "Məxfiliyi nəzərə almamaq", "Nəticəni yoxlamamaq"], ["Testing, monitoring and human oversight", "Only fast release", "Ignoring privacy", "Never checking results"]), correct: 0, explain: bi("Üçü birlikdə etibarlılığı təmin edir.", "Together they ensure reliability.") },
    { q: bi("Token nədir?", "What is a token?"), options: bi(["Mətnin modelin işlədiyi hissəsi", "Bank kartı", "Server adı", "Şəkil formatı"], ["A piece of text the model processes", "A bank card", "A server name", "An image format"]), correct: 0, explain: bi("Token LLM-in emal vahidi.", "A token is the LLM's unit of processing.") },
    { q: bi("Kontekst pəncərəsinin məhdudiyyəti nəyi göstərir?", "What does the context-window limit imply?"), options: bi(["Uzun sənədlər üçün strategiya lazımdır", "Model heç nə oxuya bilməz", "Sənədlər həmişə qısa olmalıdır", "Məhdudiyyət yoxdur"], ["Long documents need a strategy", "The model cannot read anything", "Documents must always be short", "No limit exists"]), correct: 0, explain: bi("Uzun mətn parçalanmalı və ya RAG ilə verilməlidir.", "Long text must be chunked or passed via RAG.") },
    { q: bi("Məsuliyyətli AI-da son qərar kimdə olmalıdır (yüksək riskli hallarda)?", "In high-risk cases, who should keep the final decision in responsible AI?"), options: bi(["İnsan", "Yalnız model", "Təsadüfi seçim", "Ən sürətli server"], ["A human", "The model alone", "A random choice", "The fastest server"]), correct: 0, explain: bi("Yüksək riskli qərarlarda insan nəzarəti vacibdir.", "Human oversight matters in high-risk decisions.") }
  ];

  register({ id: "aie", code: "IC-LH-AIE", level: "PROFESSIONAL", published: true,
    title: bi("AI Engineering — Süni İntellekt Mühəndisliyi", "AI Engineering"),
    tagline: bi("AI sistemləri qurmaq: Python, LLM-lər və istehsala hazır həllər", "Build AI systems: Python, LLMs and production-ready solutions"),
    description: bi("Python-dan başlayaraq LLM-lər, RAG və AI sistemlərinin istifadəyə verilməsi və etikası üzrə praktiki proqram.", "A practical programme from Python through LLMs and RAG to deploying AI systems and AI ethics."),
    hours: 48, roles: ["AI mühəndisi", "AI həllərinin təhlilçisi", "Prompt və RAG dizaynerı"] },
    subjects, programFinal);
})();
