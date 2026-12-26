/* ===== Proqram: Data Analitika ===== */
(function () {
  const { bi, register } = window.ICL;

  const subjects = [
    {
      id: "da-101", code: "DA-101",
      title: bi("Excel və Məlumat Təmizləmə", "Excel and Data Cleaning"),
      description: bi("Real məlumatı təmizləmək, cədvəlləri strukturlaşdırmaq və əsas formulalarla işləməyi öyrənirsiniz.", "Clean real data, structure tables and work with core formulas."),
      why: bi("Analitikin vaxtının çox hissəsi məlumatı təmizləməyə gedir. Təmiz məlumat olmadan hər təhlil səhv nəticə verir.", "Analysts spend most of their time cleaning data. Without clean data every analysis gives wrong answers."),
      outcomes: { az: ["Təkrarlanan və boş sətirləri təmizləmək", "SUMIF, COUNTIF və VLOOKUP istifadə etmək", "Cədvəli məntiqi strukturda qurmaq"], en: ["Remove duplicates and blank rows", "Use SUMIF, COUNTIF and VLOOKUP", "Structure a table logically"] },
      prerequisites: bi("Yoxdur (başlanğıc fənn)", "None (starter subject)"),
      hours: 12, difficulty: "FOUNDATION",
      skills: { az: ["Məlumat təmizləmə", "Excel formulaları", "Cədvəl strukturu"], en: ["Data cleaning", "Excel formulas", "Table structure"] },
      applications: bi("Satış, layihə və maliyyə hesabatlarını hazırlamaq və təmiz məlumatla qərar dəstəyi vermək üçün.", "Preparing sales, project and finance reports and supporting decisions with clean data."),
      resources: [
        { title: "Excel Data Cleaning", org: "Microsoft Learn", type: bi("Onlayn təlim", "Online training"), why: bi("Excel-də məlumat təmizləməsinin rəsmi bələdçisi.", "The official Excel guide to data cleaning.") },
        { title: "Storytelling with Data", org: "Cole Nussbaumer Knaflic — Wiley", type: bi("Kitab", "Book"), why: bi("Məlumatı aydın və təsirli təqdim etməyi öyrədir.", "Teaches clear, persuasive data presentation.") }
      ],
      lessons: [
        { id: "da1-l1", title: bi("Məlumatın təmizlənməsi", "Cleaning data"),
          body: bi([
            "Real məlumatda təkrarlanan sətirlər, boşluqlar, fərqli yazılış (məsələn, 'Bakı' və 'bakı') və səhv tiplər olur. Təhlildən əvvəl bunların hamısını aşkar etmək və düzəltmək lazımdır.",
            "Təmizləmə prosesini qeyd etmək vacibdir: hansı sətir silindi, hansı dəyər dəyişdirildi. Bu, nəticənin təkrarlana bilməsini təmin edir."
          ], [
            "Real data contains duplicate rows, blanks, inconsistent spellings (e.g. 'Baku' and 'baku') and wrong types. Detect and fix them all before analysis.",
            "Log what you changed: which rows were removed and which values were corrected. This makes results reproducible."
          ]),
          points: bi(["Təkrarlar və boş xanalar", "Yazılış fərqləri", "Dəyişikliklərin qeydi"], ["Duplicates and blanks", "Inconsistent spellings", "Logging changes"]),
          video: bi("YouTube-da axtarın: \"Excel data cleaning tutorial duplicates\"", "Search YouTube for: \"Excel data cleaning tutorial duplicates\"") },
        { id: "da1-l2", title: bi("SUMIF, COUNTIF və VLOOKUP", "SUMIF, COUNTIF and VLOOKUP"),
          body: bi([
            "SUMIF şərtə uyğun dəyərləri toplayır: =SUMIF(A:A; \"Bakı\"; B:B). COUNTIF eyni şərtlə sayır. Bunlar kateqoriyalar üzrə xülasə üçün ən çox istifadə olunur.",
            "VLOOKUP açar dəyərə görə başqa cədvəldən məlumat gətirir. Dəqiq uyğunluq üçün dördüncü arqument FALSE (və ya 0) olmalıdır, əks halda yanlış sətir tapıla bilər."
          ], [
            "SUMIF adds values that meet a condition: =SUMIF(A:A; \"Baku\"; B:B). COUNTIF counts with the same kind of condition. Both are used for category summaries.",
            "VLOOKUP fetches data from another table by a key. For an exact match the fourth argument must be FALSE (or 0), otherwise the wrong row may be returned."
          ]),
          points: bi(["SUMIF və COUNTIF", "VLOOKUP və dəqiq uyğunluq", "Tipik xətalar (#N/A)"], ["SUMIF and COUNTIF", "VLOOKUP and exact match", "Typical errors (#N/A)"]),
          video: bi("YouTube-da axtarın: \"Excel SUMIF COUNTIF VLOOKUP tutorial\"", "Search YouTube for: \"Excel SUMIF COUNTIF VLOOKUP tutorial\"") }
      ],
      quiz: [
        { q: bi("Təkrarlanan sətirləri təmizləmək üçün hansı funksiya?", "Which feature removes duplicate rows?"), options: bi(["Remove Duplicates", "Sort A–Z", "Freeze Panes", "Print Preview"], ["Remove Duplicates", "Sort A–Z", "Freeze Panes", "Print Preview"]), correct: 0, explain: bi("Excel-də Data → Remove Duplicates.", "In Excel, Data → Remove Duplicates.") },
        { q: bi("=SUMIF(A:A; \"Bakı\"; B:B) nə edir?", "What does =SUMIF(A:A; \"Baku\"; B:B) do?"), options: bi(["A-da 'Bakı' olan sətirlərin B cəmini verir", "B-nin ortasını verir", "A-nın sayını verir", "Hər şeyi silir"], ["Sums B where A equals 'Baku'", "Gives the average of B", "Counts A", "Deletes everything"]), correct: 0, explain: bi("SUMIF şərtə görə toplayır.", "SUMIF sums by condition.") },
        { q: bi("VLOOKUP-da dəqiq uyğunluq üçün son arqument?", "For an exact VLOOKUP match, what is the last argument?"), options: bi(["FALSE", "TRUE", "1", "Boş"], ["FALSE", "TRUE", "1", "Blank"]), correct: 0, explain: bi("FALSE dəqiq uyğunluq deməkdir.", "FALSE means exact match.") },
        { q: bi("'bakı' və 'Bakı' bir kateqoriya olmalıdırmı?", "Should 'baku' and 'Baku' be one category?"), options: bi(["Bəli, təmizləmə ilə birləşdirilməlidir", "Xeyr, həmişə ayrı", "Fərq yoxdur", "Yalnız rəqəmlərdə"], ["Yes, merge them during cleaning", "No, always separate", "No difference", "Only for numbers"]), correct: 0, explain: bi("Eyni məna fərqli yazılış olmamalıdır.", "The same meaning should not appear under different spellings.") }
      ],
      finalTest: [
        { q: bi("#N/A xətası VLOOKUP-da tez-tez nəyə görə olur?", "A #N/A error in VLOOKUP is often caused by what?"), options: bi(["Açar dəyərin cədvəldə tam eyni olmaması", "Kompüterin yavaşlığı", "Dildə səhv", "Çapın olmaması"], ["The key not existing exactly in the table", "A slow computer", "A language setting", "No printer"]), correct: 0, explain: bi("Açarın yazılışı və boşluqları fərqli ola bilər.", "The key may differ in spelling or spacing.") },
        { q: bi("Məlumatı təmizləməkdə ən vacib addım?", "What is the most important cleaning step?"), options: bi(["Təkrarları və yazılış fərqlərini aşkar edib düzəltmək", "Rəngləri dəyişmək", "Faylın adını dəyişmək", "Səhifəni çap etmək"], ["Detect and fix duplicates and spelling differences", "Change colours", "Rename the file", "Print the sheet"]), correct: 0, explain: bi("Təmiz məlumat düzgün təhlilin əsasıdır.", "Clean data is the basis of correct analysis.") },
        { q: bi("COUNTIF nə edir?", "What does COUNTIF do?"), options: bi(["Şərtə uyğun xanaların sayını verir", "Cəmi hesablayır", "Ortanı tapır", "Mətni böyüdür"], ["Counts cells that meet a condition", "Computes a sum", "Finds the mean", "Enlarges text"]), correct: 0, explain: bi("COUNTIF say verir.", "COUNTIF returns a count.") },
        { q: bi("Dəyişikliklərin qeydi nə üçün vacibdir?", "Why is logging changes important?"), options: bi(["Nəticənin təkrarlana bilməsi üçün", "Faylı ağırlaşdırmaq üçün", "Yer tutmaq üçün", "Heç bir səbəbi yoxdur"], ["So results can be reproduced", "To make the file heavier", "To take up space", "There is no reason"]), correct: 0, explain: bi("Qeyd olmadan nəticəni yoxlamaq çətindir.", "Without a log results are hard to verify.") },
        { q: bi("Məlumatda boş xanalar varsa, ilk düşünülməli şey?", "If data has blanks, what should you consider first?"), options: bi(["Boşluğun səbəbi və təsiri", "Dərhal sətri silmək", "Hamısını sıfırla doldurmaq", "Heç nə"], ["The cause and impact of the blanks", "Delete the row immediately", "Fill everything with zero", "Nothing"]), correct: 0, explain: bi("Boşluğun səbəbi düzgün işləmə yolunu müəyyən edir.", "The cause decides the right way to handle it.") }
      ],
      tasks: [
        { id: "da1-t1", title: bi("Tapşırıq 1 — Satış cədvəli təmizliyi", "Task 1 — Clean a sales table"),
          role: bi("Siz satış hesabatını hazırlayan analitiksiniz.", "You prepare a sales report."),
          scenario: bi("Cədvəldə eyni sifariş iki dəfə var, 'Bakı'/'bakı' fərqi və 3 boş məbləğ xanası var. Hər problemi necə həll edəcəyinizi və qeydini yazın.", "A table has one order twice, 'Baku'/'baku' differences and 3 blank amount cells. Describe how you fix each and how you log it."),
          instructions: bi("Hər problem üçün addım və qeyd yazın.", "Write a step and a log note for each problem."),
          criteria: bi(["Təkrar sifariş üçün həll var", "Yazılış fərqi üçün həll var", "Boş xanalar üçün səbəb və həll var"], ["There is a fix for the duplicate order", "There is a fix for spelling differences", "There is a cause and fix for blanks"]),
          format: bi("Addım siyahısı", "Step list"), time: bi("25 dəqiqə", "25 minutes") },
        { id: "da1-t2", title: bi("Tapşırıq 2 — Kateqoriya xülasəsi", "Task 2 — Category summary"),
          role: bi("Siz regionlar üzrə xülasə hazırlayırsınız.", "You prepare a summary by region."),
          scenario: bi("Region və satış məbləği sütunları var. Hər regionun ümumi satışını və sifariş sayını hesablayan formulaları yazın.", "You have region and sales columns. Write formulas for each region's total sales and order count."),
          instructions: bi("SUMIF və COUNTIF istifadə edin.", "Use SUMIF and COUNTIF."),
          criteria: bi(["SUMIF formulası düzgündür", "COUNTIF formulası düzgündür", "Nəticənin yoxlanma yolu göstərilib"], ["The SUMIF formula is correct", "The COUNTIF formula is correct", "A way to verify the result is given"]),
          format: bi("Formulalar", "Formulas"), time: bi("20 dəqiqə", "20 minutes") }
      ],
      stub: false
    },
    {
      id: "da-102", code: "DA-102",
      title: bi("SQL Əsasları", "SQL Fundamentals"),
      description: bi("Verilənlər bazasından SELECT, WHERE, JOIN və GROUP BY ilə məlumat çıxarmağı öyrənirsiniz.", "Extract data from databases with SELECT, WHERE, JOIN and GROUP BY."),
      why: bi("Məlumatın əksəriyyəti verilənlər bazasında saxlanılır. SQL bilmədən analitik öz məlumatına çata bilmir.", "Most data lives in databases. Without SQL an analyst cannot reach it."),
      outcomes: { az: ["SELECT və WHERE ilə sorğu yazmaq", "İki cədvəli JOIN ilə birləşdirmək", "GROUP BY ilə xülasə çıxarmaq"], en: ["Write queries with SELECT and WHERE", "Combine two tables with JOIN", "Summarise with GROUP BY"] },
      prerequisites: bi("Excel və Məlumat Təmizləmə", "Excel and Data Cleaning"),
      hours: 12, difficulty: "INTERMEDIATE",
      skills: { az: ["SQL sorğuları", "JOIN", "Aqreqasiya"], en: ["SQL queries", "JOIN", "Aggregation"] },
      applications: bi("Hesabat üçün məlumat çıxarmaq, cədvəlləri birləşdirmək və KPI hesablamaq üçün.", "Extracting data for reports, joining tables and calculating KPIs."),
      resources: [
        { title: "SQL for Data Analysis", org: "Cathy Tanimura — O'Reilly", type: bi("Kitab", "Book"), why: bi("Analitik üçün SQL-i praktiki öyrədir.", "Practical SQL for analysts.") },
        { title: "SQLBolt", org: "SQLBolt (interaktiv)", type: bi("İnteraktiv dərs", "Interactive lessons"), why: bi("Sorğuları addım-addım yazmaq üçün.", "Write queries step by step.") }
      ],
      lessons: [
        { id: "da2-l1", title: bi("SELECT və WHERE", "SELECT and WHERE"),
          body: bi([
            "SELECT lazım olan sütunları seçir: SELECT ad, məbləğ FROM satis; WHERE isə sətirləri süzür: WHERE region = 'Bakı'. Yalnız lazım olan sütunları seçmək sorğunu sürətli və aydın edir.",
            "Mətn şərtlərində dırnaq, rəqəm şərtlərində isə dırnaqsız yazılır. Sıra ilə ORDER BY nəticəni sıralayır."
          ], [
            "SELECT picks the columns you need: SELECT name, amount FROM sales; WHERE filters rows: WHERE region = 'Baku'. Selecting only what you need keeps queries fast and clear.",
            "Text values are quoted; numeric values are not. ORDER BY sorts the result."
          ]),
          points: bi(["SELECT sütunları seçir", "WHERE sətirləri süzür", "ORDER BY sıralayır"], ["SELECT picks columns", "WHERE filters rows", "ORDER BY sorts"]),
          video: bi("YouTube-da axtarın: \"SQL SELECT WHERE beginner tutorial\"", "Search YouTube for: \"SQL SELECT WHERE beginner tutorial\"") },
        { id: "da2-l2", title: bi("JOIN və GROUP BY", "JOIN and GROUP BY"),
          body: bi([
            "INNER JOIN iki cədvəldə uyğun açar olan sətirləri birləşdirir: FROM sifarişlər o JOIN müştərilər m ON o.müştəri_id = m.id. Uyğunluğu olmayan sətirlər nəticədə olmur.",
            "GROUP BY sətirləri qruplaşdırır və AVG, SUM, COUNT kimi funksiyalarla hər qrup üçün xülasə verir: SELECT region, SUM(məbləğ) FROM satis GROUP BY region."
          ], [
            "INNER JOIN combines rows that match on a key in both tables: FROM orders o JOIN customers c ON o.customer_id = c.id. Rows without a match are dropped.",
            "GROUP BY groups rows and, with AVG, SUM or COUNT, gives a summary per group: SELECT region, SUM(amount) FROM sales GROUP BY region."
          ]),
          points: bi(["INNER JOIN və açar", "GROUP BY qrupu", "Aqreqasiya funksiyaları"], ["INNER JOIN and keys", "GROUP BY groups", "Aggregate functions"]),
          video: bi("YouTube-da axtarın: \"SQL JOIN and GROUP BY explained\"", "Search YouTube for: \"SQL JOIN and GROUP BY explained\"") }
      ],
      quiz: [
        { q: bi("Yalnız 'Bakı' regionunun sətirlərini seçən hansı sorğudur?", "Which query selects only rows where region is 'Baku'?"), options: bi(["SELECT * FROM satis WHERE region = 'Bakı';", "SELECT * FROM satis GROUP BY region;", "SELECT region FROM;", "DELETE FROM satis;"], ["SELECT * FROM sales WHERE region = 'Baku';", "SELECT * FROM sales GROUP BY region;", "SELECT region FROM;", "DELETE FROM sales;"]), correct: 0, explain: bi("WHERE sətirləri süzür.", "WHERE filters rows.") },
        { q: bi("JOIN nə edir?", "What does JOIN do?"), options: bi(["Uyğun açar üzrə iki cədvəli birləşdirir", "Cədvəli silir", "Faylı şifrələyir", "Rəngi dəyişir"], ["Combines two tables on a matching key", "Deletes a table", "Encrypts a file", "Changes colour"]), correct: 0, explain: bi("JOIN açar üzrə birləşdirir.", "JOIN combines on a key.") },
        { q: bi("Hər region üçün cəmi hansı ifadə verir?", "Which clause gives a total per region?"), options: bi(["GROUP BY region", "ORDER BY region", "LIMIT region", "WHERE region"], ["GROUP BY region", "ORDER BY region", "LIMIT region", "WHERE region"]), correct: 0, explain: bi("GROUP BY qruplaşdırır.", "GROUP BY groups the rows.") },
        { q: bi("ORDER BY nəyi edir?", "What does ORDER BY do?"), options: bi(["Nəticəni sıralayır", "Sətirləri silir", "Cədvəl yaradır", "Şifrə təyin edir"], ["Sorts the result", "Deletes rows", "Creates a table", "Sets a password"]), correct: 0, explain: bi("ORDER BY sıralamadır.", "ORDER BY is sorting.") }
      ],
      finalTest: [
        { q: bi("INNER JOIN-da uyğunluğu olmayan sətirlər necə olur?", "What happens to rows with no match in an INNER JOIN?"), options: bi(["Nəticədə olmur", "Hamısı NULL olur", "Təkrarlanır", "Ayrıca cədvələ düşür"], ["They are dropped from the result", "They become all NULL", "They are duplicated", "They move to a separate table"]), correct: 0, explain: bi("INNER JOIN yalnız uyğun sətirləri saxlayır.", "INNER JOIN keeps only matching rows.") },
        { q: bi("SUM(məbləğ) GROUP BY region nəticəsi nəyi verir?", "What does SUM(amount) with GROUP BY region return?"), options: bi(["Hər region üzrə məbləğ cəmi", "Bütün məbləğlərin ortası", "Regionların sayı", "Ən böyük sətir"], ["The sum of amounts per region", "The average of all amounts", "The count of regions", "The largest row"]), correct: 0, explain: bi("Qrupa görə cəm.", "A sum per group.") },
        { q: bi("Mətn şərtində dəyər necə yazılır?", "How is a text value written in a condition?"), options: bi(["Tək dırnaq içində", "Heç bir işarə olmadan", "Kvadrat mötərizədə", "Riyazi işarə ilə"], ["In single quotes", "With no marks at all", "In square brackets", "With a math symbol"]), correct: 0, explain: bi("'Bakı' kimi yazılır.", "Written as 'Baku'.") },
        { q: bi("AVG hansı nəticəni verir?", "What does AVG return?"), options: bi(["Orta dəyər", "Say", "Ən böyük dəyər", "Mətn"], ["The mean value", "A count", "The largest value", "Text"]), correct: 0, explain: bi("AVG ortadır.", "AVG is the mean.") },
        { q: bi("Hansı sorğu bütün sətirləri silir?", "Which statement deletes all rows?"), options: bi(["DELETE FROM cədvəl;", "SELECT * FROM cədvəl;", "ORDER BY cədvəl;", "GROUP BY cədvəl;"], ["DELETE FROM table;", "SELECT * FROM table;", "ORDER BY table;", "GROUP BY table;"]), correct: 0, explain: bi("DELETE ehtiyatla istifadə olunmalıdır.", "DELETE must be used with care.") }
      ],
      tasks: [
        { id: "da2-t1", title: bi("Tapşırıq 1 — Regional sorğu", "Task 1 — Regional query"),
          role: bi("Siz satış menecerinə məlumat hazırlayırsınız.", "You prepare data for a sales manager."),
          scenario: bi("'satis' cədvəlində region və məbləğ var. Yalnız 2026-cı ildə və hər region üzrə ümumi satışı verən sorğu yazın.", "The 'sales' table has region and amount. Write a query returning total sales per region for 2026 only."),
          instructions: bi("WHERE və GROUP BY istifadə edin.", "Use WHERE and GROUP BY."),
          criteria: bi(["WHERE ilə il süzgəci var", "GROUP BY region var", "SUM(məbləğ) düzgündür"], ["A year filter with WHERE is present", "GROUP BY region is present", "SUM(amount) is correct"]),
          format: bi("SQL sorğusu", "SQL query"), time: bi("25 dəqiqə", "25 minutes") },
        { id: "da2-t2", title: bi("Tapşırıq 2 — Cədvəl birləşdirmə", "Task 2 — Join tables"),
          role: bi("Siz sifarişləri müştəri məlumatı ilə birləşdirirsiniz.", "You join orders with customer data."),
          scenario: bi("'sifarişlər' (müştəri_id) və 'müştərilər' (id, ad) cədvəlləri var. Hər sifarişin müştəri adı ilə çıxışını verən sorğu yazın.", "You have 'orders' (customer_id) and 'customers' (id, name). Write a query listing each order with the customer's name."),
          instructions: bi("JOIN ON şərtini düzgün yazın.", "Write the JOIN ON condition correctly."),
          criteria: bi(["JOIN düzgün seçilib", "ON şərti müştəri_id = id", "Nəticədə sifariş və ad sütunları var"], ["The JOIN type is correct", "The ON condition is customer_id = id", "The result includes order and name columns"]),
          format: bi("SQL sorğusu", "SQL query"), time: bi("25 dəqiqə", "25 minutes") }
      ],
      stub: false
    },
    {
      id: "da-103", code: "DA-103",
      title: bi("Vizuallaşdırma və Hesabat (Dashboard)", "Visualisation and Dashboards"),
      description: bi("Məlumatı doğru qrafik növü ilə göstərməyi və qərar qəbul edənlər üçün dashboard qurmağı öyrənirsiniz.", "Show data with the right chart type and build dashboards for decision-makers."),
      why: bi("Ən yaxşı təhlil də düzgün təqdim olunmasa, qərara təsir etmir. Vizuallaşdırma nəticəni dinləyənə çatdıran körpüdür.", "Even the best analysis does not change decisions if it is poorly presented. Visualisation is the bridge to the audience."),
      outcomes: { az: ["Məlumata uyğun qrafik növü seçmək", "Dashboard-un strukturunu planlamaq", "Qrafiki yanıldıcı etmədən təqdim etmək"], en: ["Choose the right chart type for the data", "Plan a dashboard structure", "Present charts without misleading the audience"] },
      prerequisites: bi("SQL Əsasları", "SQL Fundamentals"),
      hours: 12, difficulty: "INTERMEDIATE",
      skills: { az: ["Qrafik seçimi", "Dashboard dizaynı", "Məlumat etikası"], en: ["Chart selection", "Dashboard design", "Data ethics"] },
      applications: bi("Rəhbərlik üçün KPI hesabatı, layihə irəliləyişi və satış monitorinqi qurmaq üçün.", "Building KPI reports for leadership, project progress and sales monitoring."),
      resources: [
        { title: "The Visual Display of Quantitative Information", org: "Edward Tufte — Graphics Press", type: bi("Kitab", "Book"), why: bi("Qrafik dizaynın klassik prinsiplərini verir.", "Classic principles of graphic design for data.") },
        { title: "Fundamentals of Data Visualization", org: "Claus O. Wilke — O'Reilly (açıq onlayn)", type: bi("Onlayn kitab", "Online book"), why: bi("Hansı qrafikin hansı məlumat üçün uyğun olduğunu izah edir.", "Explains which chart suits which data.") }
      ],
      lessons: [
        { id: "da3-l1", title: bi("Qrafik növünü seçmək", "Choosing a chart type"),
          body: bi([
            "Zaman üzrə dəyişikliyi xətt qrafiki göstərir; kateqoriyaların müqayisəsi sütun qrafiki ilə daha aydındır; hissələrin ümumiyə payı isə (az kateqoriya ilə) dairəvi və ya yığılmış sütunla göstərilir.",
            "Məqsədi əvvəlcədən yazın: 'trendi göstər', 'müqayisə et', 'payı göstər'. Qrafik bu məqsədə xidmət etməlidir, gözəlliyə yox."
          ], [
            "A line chart shows change over time; a bar chart is clearest for comparing categories; parts of a whole (with few categories) fit a pie or stacked bar.",
            "Write the goal first: 'show the trend', 'compare', 'show share'. The chart should serve that goal, not decoration."
          ]),
          points: bi(["Zaman → xətt", "Müqayisə → sütun", "Pay → dairəvi/yığılmış"], ["Time → line", "Comparison → bar", "Share → pie/stacked"]),
          video: bi("YouTube-da axtarın: \"how to choose the right chart type\"", "Search YouTube for: \"how to choose the right chart type\"") },
        { id: "da3-l2", title: bi("Dashboard və yanıldıcı qrafiklər", "Dashboards and misleading charts"),
          body: bi([
            "Dashboard əsas KPI-ləri yuxarıda, detalları aşağıda göstərməlidir. Bir baxışda əsas mesaj görünməlidir. Çoxlu rəng və qrafik qarışıqlıq yaradır.",
            "Yanıldıcı qrafik ən çox y oxunun 0-dan başlamamasından və ya fərqli ölçülərdən yaranır. Həmişə ölçü və mənbəni qeyd edin."
          ], [
            "A dashboard should show the key KPIs at the top and details below. The main message should be visible at a glance. Too many colours and charts create clutter.",
            "Misleading charts often come from a non-zero y-axis baseline or inconsistent scales. Always label units and source."
          ]),
          points: bi(["KPI-lar yuxarıda", "Bir baxışda əsas mesaj", "Oxların və mənbənin etiketi"], ["KPIs at the top", "One main message at a glance", "Axis labels and sources"]),
          video: bi("YouTube-da axtarın: \"misleading charts how to spot them\"", "Search YouTube for: \"misleading charts how to spot them\"") }
      ],
      quiz: [
        { q: bi("Zaman üzrə dəyişikliyi hansı qrafik ən yaxşı göstərir?", "Which chart best shows change over time?"), options: bi(["Xətt qrafiki", "Dairəvi qrafik", "Qeyri-müəyyən", "Yalnız cədvəl"], ["Line chart", "Pie chart", "Undefined", "Table only"]), correct: 0, explain: bi("Xətt zaman oxu üzrə trendi göstərir.", "A line shows the trend along time.") },
        { q: bi("Kateqoriyaları müqayisə etmək üçün?", "To compare categories?"), options: bi(["Sütun qrafiki", "Yalnız mətn", "Heç bir qrafik", "3D pasta"], ["A bar chart", "Text only", "No chart", "A 3D pie"]), correct: 0, explain: bi("Sütunlar müqayisə üçün aydındır.", "Bars make comparison clear.") },
        { q: bi("Dashboard-da əsas göstəricilər harada olmalıdır?", "Where should key KPIs go on a dashboard?"), options: bi(["Yuxarıda", "Ən aşağıda", "Gizli", "Yalnız şəkildə"], ["At the top", "At the very bottom", "Hidden", "Only in an image"]), correct: 0, explain: bi("Əsas mesaj yuxarıda görünməlidir.", "The main message should be visible first.") },
        { q: bi("Qrafikin yanıldıcı olmasının tipik səbəbi?", "A typical reason a chart misleads?"), options: bi(["Y oxunun 0-dan başlamaması və qeyri-bərabər ölçü", "Rəngin olması", "Başlığın olması", "Mənbənin qeyd olunması"], ["Non-zero y-axis baseline and uneven scales", "Having colour", "Having a title", "Citing a source"]), correct: 0, explain: bi("Ölçü təhrifi nəticəni çaşdırır.", "Scale distortion confuses the reading.") }
      ],
      finalTest: [
        { q: bi("Hissələrin ümumiyə payını göstərmək üçün?", "To show parts of a whole?"), options: bi(["Dairəvi və ya yığılmış sütun (az kateqoriya ilə)", "Xətt qrafiki", "Scatter plot", "Heç biri"], ["Pie or stacked bar (few categories)", "Line chart", "Scatter plot", "None"]), correct: 0, explain: bi("Pay üçün uyğun formatlar budur.", "These suit shares.") },
        { q: bi("Dashboard-un ilk məqsədi?", "What is the first purpose of a dashboard?"), options: bi(["Qərar qəbul etməyə kömək etmək", "Məlumatı gizlətmək", "Çox rəng göstərmək", "Hər şeyi bir qrafikə yığmaq"], ["Helping people make decisions", "Hiding data", "Showing many colours", "Cramming everything into one chart"]), correct: 0, explain: bi("Dashboard qərara xidmət edir.", "A dashboard serves decisions.") },
        { q: bi("Qrafik başlığı nəyi çatdırmalıdır?", "What should a chart title convey?"), options: bi(["Əsas mesajı", "Yalnız tarixi", "Heç nə", "Faylın adını"], ["The main message", "Only the date", "Nothing", "The file name"]), correct: 0, explain: bi("Başlıq nəticəni qısa deyir.", "The title states the takeaway briefly.") },
        { q: bi("Mənbə və ölçü vahidi niyə yazılır?", "Why state the source and units?"), options: bi(["Məlumatın etibarlılığını və oxunuşunu təmin etmək", "Yer tutmaq üçün", "Qrafiki bəzəmək üçün", "Heç bir səbəb yoxdur"], ["To make the data trustworthy and readable", "To take up space", "For decoration", "No reason"]), correct: 0, explain: bi("Kontekst olmadan rəqəm yanlış şərh olunur.", "Without context numbers get misread.") },
        { q: bi("Çoxlu rəng dashboard-da nə edir?", "What does too many colours do on a dashboard?"), options: bi(["Diqqəti dağıdır və qarışıqlıq yaradır", "Mesajı gücləndirir", "Oxunuşu asanlaşdırır", "Heç bir təsiri yoxdur"], ["Scatters attention and creates clutter", "Strengthens the message", "Makes reading easier", "No effect"]), correct: 0, explain: bi("Az və məqsədli rəng daha effektivdir.", "Few, purposeful colours work better.") }
      ],
      tasks: [
        { id: "da3-t1", title: bi("Tapşırıq 1 — Qrafik seçimi", "Task 1 — Chart choice"),
          role: bi("Siz rəhbərliyə hesabat hazırlayırsınız.", "You prepare a report for leadership."),
          scenario: bi("Üç məqsəd: (a) 12 ayın satış trendi; (b) 5 regionun müqayisəsi; (c) 3 məhsulun ümumi satışdakı payı. Hər biri üçün qrafik növünü seçin.", "Three goals: (a) 12-month sales trend; (b) comparing 5 regions; (c) 3 products' share of total sales. Choose a chart for each."),
          instructions: bi("Qrafik növünü və səbəbini yazın.", "State the chart type and the reason."),
          criteria: bi(["(a) xətt qrafiki", "(b) sütun qrafiki", "(c) dairəvi və ya yığılmış sütun; hər biri üçün səbəb"], ["(a) line chart", "(b) bar chart", "(c) pie or stacked bar; each with a reason"]),
          format: bi("Cədvəl + səbəb", "Table + reasons"), time: bi("20 dəqiqə", "20 minutes") },
        { id: "da3-t2", title: bi("Tapşırıq 2 — Yanıldıcı qrafik", "Task 2 — Spot the misleading chart"),
          role: bi("Siz hesabatı yoxlayan redaktorsunuz.", "You review a report as an editor."),
          scenario: bi("Bir sütun qrafikində y oxu 95-dən başlayır və 98 və 100 satış fərqi çox böyük görünür. Problemi izah edin və düzəlişi təklif edin.", "A bar chart's y-axis starts at 95, making a 98 vs. 100 difference look huge. Explain the problem and propose the fix."),
          instructions: bi("Problemi və düzəlişi yazın.", "State the problem and the fix."),
          criteria: bi(["Y oxunun təhrifi izah olunub", "Düzəliş təklif olunub (0-dan başlamaq və ya fərqi ayrıca göstərmək)", "Ölçü və mənbə qeyd olunub"], ["The y-axis distortion is explained", "A fix is proposed (start at 0 or show the gap separately)", "Units and source are stated"]),
          format: bi("Qısa redaktə", "Short edit"), time: bi("20 dəqiqə", "20 minutes") }
      ],
      stub: false
    },
    {
      id: "da-104", code: "DA-104",
      title: bi("Statistik Təhlil və Qərar Dəstəyi", "Statistical Analysis and Decision Support"),
      description: bi("Təsviri statistika, fərqlərin yoxlanması (A/B testi) və məlumat əsaslı tövsiyənin hazırlanmasını öyrənirsiniz.", "Learn descriptive statistics, testing differences (A/B tests) and building data-based recommendations."),
      why: bi("Analitikin məqsədi qərarları yaxşılaşdırmaqdır. Fərqin real olub-olmadığını bilmək yanlış qərarların qarşısını alır.", "An analyst's goal is to improve decisions. Knowing whether a difference is real prevents wrong decisions."),
      outcomes: { az: ["Təsviri statistikanı hesablamaq", "A/B testinin nəticəsini şərh etmək", "Məlumat əsaslı tövsiyə yazmaq"], en: ["Compute descriptive statistics", "Interpret an A/B test result", "Write a data-based recommendation"] },
      prerequisites: bi("Vizuallaşdırma və Hesabat", "Visualisation and Dashboards"),
      hours: 12, difficulty: "INTERMEDIATE",
      skills: { az: ["Təsviri statistika", "A/B testi", "Tövsiyə yazmaq"], en: ["Descriptive statistics", "A/B testing", "Writing recommendations"] },
      applications: bi("Kampaniya nəticələrini, məhsul dəyişikliklərini və əməliyyat təkmilləşdirmələrini qiymətləndirmək üçün.", "Evaluating campaign results, product changes and operational improvements."),
      resources: [
        { title: "Trustworthy Online Controlled Experiments", org: "Kohavi, Tang, Xu — Cambridge University Press", type: bi("Kitab", "Book"), why: bi("A/B testlərinin praktiki və elmi izahıdır.", "A practical and scientific guide to A/B tests.") },
        { title: "Statistics Done Wrong", org: "Alex Reinhart — No Starch Press", type: bi("Kitab", "Book"), why: bi("Statistik səhvlərin ən çox rast gəlinən növlərini göstərir.", "Shows the most common statistical mistakes.") }
      ],
      lessons: [
        { id: "da4-l1", title: bi("Təsviri statistika", "Descriptive statistics"),
          body: bi([
            "Orta, median, minimum, maksimum və standart sapma məlumatın ümumi görünüşünü verir. Gəlir kimi çəkilmiş məlumatda median orta-dan daha real vəziyyəti göstərir.",
            "Təsviri statistika 'nə baş verdi' sualını cavablandırır. 'Niyə baş verdi' və 'təsadüfi deyilmi' suallarına isə əlavə test lazımdır."
          ], [
            "Mean, median, min, max and standard deviation give an overview of the data. For skewed data such as income, the median often describes the typical case better.",
            "Descriptive statistics answer 'what happened'. 'Why did it happen' and 'is it random' need further testing."
          ]),
          points: bi(["Orta və median seçimi", "Təsviri və induktiv statistika", "Çəkilmiş paylanma"], ["Choosing mean or median", "Descriptive vs. inferential", "Skewed distributions"]),
          video: bi("YouTube-da axtarın: \"descriptive statistics mean median skew\"", "Search YouTube for: \"descriptive statistics mean median skew\"") },
        { id: "da4-l2", title: bi("A/B testi və nəticə", "A/B testing and the result"),
          body: bi([
            "A/B testi iki qrupa fərqli versiya göstərib nəticəni müqayisə edir. Qrupların təsadüfi bölünməsi vacibdir, əks halda fərq səbəbsiz ola bilər.",
            "Nəticə 'p-dəyəri' ilə təqdim olunur: təsadüfi fərqin ehtimalı. Kiçik p-dəyəri fərqin real ola biləcəyini göstərir, lakin təsirin böyüklüyünü də nəzərə almaq lazımdır."
          ], [
            "An A/B test shows two groups different versions and compares outcomes. Random assignment is essential; otherwise the difference may have other causes.",
            "The result is reported with a p-value: the probability of a difference this large by chance. A small p-value suggests a real effect, but the size of the effect also matters."
          ]),
          points: bi(["Təsadüfi bölgü", "p-dəyəri nəyi bildirir", "Təsirin böyüklüyü"], ["Random assignment", "What the p-value means", "Effect size"]),
          video: bi("YouTube-da axtarın: \"A/B testing explained p-value\"", "Search YouTube for: \"A/B testing explained p-value\"") }
      ],
      quiz: [
        { q: bi("Gəlir kimi çəkilmiş məlumatda hansı göstərici daha real vəziyyəti verir?", "For skewed income data, which measure usually describes the typical case better?"), options: bi(["Median", "Cəm", "Maksimum", "Say"], ["Median", "Sum", "Maximum", "Count"]), correct: 0, explain: bi("Median ekstremlərdən az təsirlənir.", "Median is less affected by extremes.") },
        { q: bi("A/B testində qrupların təsadüfi bölünməsi nə üçündür?", "Why randomly assign groups in an A/B test?"), options: bi(["Fərqin səbəbini təmiz saxlamaq üçün", "Vaxtı qısaltmaq üçün", "Qrafik üçün", "Heç bir səbəb yoxdur"], ["To keep the cause of the difference clean", "To shorten time", "For a chart", "No reason"]), correct: 0, explain: bi("Təsadüfilik digər fərqləri sıfırlayır.", "Randomisation balances out other differences.") },
        { q: bi("p-dəyəri nəyin ehtimalıdır?", "The p-value is the probability of what?"), options: bi(["Bu qədər böyük fərqin təsadüfən alınması", "Testin uğur ehtimalı", "Məlumatın itməsi", "Serverin işləməsi"], ["Such a large difference arising by chance", "The test succeeding", "Data being lost", "A server working"]), correct: 0, explain: bi("p-dəyəri təsadüf ehtimalıdır.", "The p-value is a chance probability.") },
        { q: bi("Yalnız təsviri statistika nəyi cavablandırır?", "Descriptive statistics alone answer which question?"), options: bi(["Nə baş verdi?", "Niyə baş verdi?", "Gələcək necə olacaq?", "Kim səhv etdi?"], ["What happened?", "Why did it happen?", "What will the future be?", "Who made a mistake?"]), correct: 0, explain: bi("Təsviri statistika baş verənləri təsvir edir.", "Descriptive statistics describe what happened.") }
      ],
      finalTest: [
        { q: bi("Kiçik p-dəyəri hər zaman böyük təsir deməkdirmi?", "Does a small p-value always mean a large effect?"), options: bi(["Xeyr, təsirin böyüklüyü ayrıca yoxlanmalıdır", "Bəli, həmişə", "Heç bir əlaqəsi yoxdur", "Yalnız mətnlərdə"], ["No, effect size must be checked separately", "Yes, always", "No relation at all", "Only in text"]), correct: 0, explain: bi("Əhəmiyyətlilik və təsirin böyüklüyü fərqlidir.", "Significance and effect size are different.") },
        { q: bi("A/B testində nəticə üçün nə vaxt qərar verilir?", "When should an A/B test conclusion be drawn?"), options: bi(["Yetərli nümunə və müəyyən müddət sonra", "İlk saatda", "Qrupa baxmadan", "Heç vaxt"], ["After enough sample and a set period", "In the first hour", "Without looking at the groups", "Never"]), correct: 0, explain: bi("Erkən qərar yanlış nəticə verə bilər.", "Early decisions can give wrong results.") },
        { q: bi("Tövsiyə yazarkən əsas element?", "What is the key element of a recommendation?"), options: bi(["Dəlil, risk və gözlənilən təsir", "Yalnız rəng", "Uzun mətn", "Heç nə"], ["Evidence, risk and expected impact", "Only colour", "A long text", "Nothing"]), correct: 0, explain: bi("Tövsiyə dəlilə və riskə əsaslanır.", "A recommendation rests on evidence and risk.") },
        { q: bi("Orta ilə median arasında böyük fərq nə deməkdir?", "A large gap between mean and median suggests what?"), options: bi(["Ekstrem dəyərlər və ya çarpıqlıq var", "Məlumat yoxdur", "Hər şey mükəmməldir", "Ölçü səhvdir hökmən"], ["Outliers or skew are present", "There is no data", "Everything is perfect", "The measure must be wrong"]), correct: 0, explain: bi("Ortanı ekstremlər çəkir.", "Extremes pull the mean.") },
        { q: bi("Əlaqə (correlation) səbəbi sübut edirmi?", "Does correlation prove causation?"), options: bi(["Xeyr, ayrıca sınaq tələb olunur", "Bəli", "Həmişə", "Yalnız qrafikdə"], ["No, a separate test is needed", "Yes", "Always", "Only on a chart"]), correct: 0, explain: bi("Əlaqə və səbəb fərqlidir.", "Correlation and causation differ.") }
      ],
      tasks: [
        { id: "da4-t1", title: bi("Tapşırıq 1 — Təsviri hesabat", "Task 1 — Descriptive report"),
          role: bi("Siz çatdırılma müddətlərini təhlil edirsiniz.", "You analyse delivery times."),
          scenario: bi("Müddətlər (gün): [2, 3, 3, 4, 4, 5, 21]. Orta, median və hansının daha uyğun olduğunu izah edin.", "Delivery times (days): [2, 3, 3, 4, 4, 5, 21]. Compute mean and median and explain which fits better."),
          instructions: bi("Hesablamanı və şərhi yazın.", "Write the calculation and the interpretation."),
          criteria: bi(["Orta ≈ 5.43 hesablanıb", "Median 4 hesablanıb", "Ekstremin təsiri izah olunub"], ["The mean ≈ 5.43 is computed", "The median 4 is computed", "The effect of the outlier is explained"]),
          format: bi("Hesablama + şərh", "Calculation + interpretation"), time: bi("25 dəqiqə", "25 minutes") },
        { id: "da4-t2", title: bi("Tapşırıq 2 — A/B tövsiyəsi", "Task 2 — A/B recommendation"),
          role: bi("Siz səhifə dəyişikliyini qiymətləndirirsiniz.", "You evaluate a page change."),
          scenario: bi("A versiyası 4.0% dönüşüm, B versiyası 4.3% dönüşüm verdi; p-dəyəri 0.40. Tövsiyə yazın.", "Version A converted 4.0%, version B 4.3%; p-value 0.40. Write a recommendation."),
          instructions: bi("Nəticəni və tövsiyəni yazın (p-dəyərini nəzərə alaraq).", "State the result and recommendation, considering the p-value."),
          criteria: bi(["p-dəyərin 0.40 olması şərh olunub (əhəmiyyətli deyil)", "Tövsiyə dəlilə əsaslanır", "Əlavə test və ya müddət təklif olunub"], ["The p-value of 0.40 is interpreted (not significant)", "The recommendation rests on evidence", "A further test or duration is proposed"]),
          format: bi("Tövsiyə mətni", "Recommendation text"), time: bi("20 dəqiqə", "20 minutes") }
      ],
      stub: false
    }
  ];

  const programFinal = [
    { q: bi("Məlumatı təmizləməyin ilk addımı?", "The first step in data cleaning?"), options: bi(["Təkrar və boşluqları aşkar etmək", "Rəngləri dəyişmək", "Qrafik çəkmək", "Çap etmək"], ["Detect duplicates and blanks", "Change colours", "Draw a chart", "Print"]), correct: 0, explain: bi("Təmizlik aşkarlamadan başlayır.", "Cleaning starts with detection.") },
    { q: bi("SUMIF nə edir?", "What does SUMIF do?"), options: bi(["Şərtə uyğun dəyərləri toplayır", "Sətirləri silir", "Mətni böyüdür", "Fayl yaradır"], ["Sums values meeting a condition", "Deletes rows", "Enlarges text", "Creates a file"]), correct: 0, explain: bi("SUMIF şərtə görə cəmləyir.", "SUMIF sums by condition.") },
    { q: bi("SQL-də sətirləri süzən ifadə?", "Which SQL clause filters rows?"), options: bi(["WHERE", "ORDER BY", "GROUP BY", "JOIN"], ["WHERE", "ORDER BY", "GROUP BY", "JOIN"]), correct: 0, explain: bi("WHERE sətirləri süzür.", "WHERE filters rows.") },
    { q: bi("INNER JOIN nə edir?", "What does INNER JOIN do?"), options: bi(["Uyğun açar üzrə cədvəlləri birləşdirir", "Cədvəli silir", "Şifrə təyin edir", "Rəng seçir"], ["Combines tables on a matching key", "Deletes a table", "Sets a password", "Chooses a colour"]), correct: 0, explain: bi("JOIN uyğun açarla birləşdirir.", "JOIN combines on matching keys.") },
    { q: bi("Zaman üzrə trend üçün ən uyğun qrafik?", "Best chart for a trend over time?"), options: bi(["Xətt qrafiki", "Dairəvi qrafik", "Yalnız cədvəl", "3D pasta"], ["Line chart", "Pie chart", "Table only", "3D pie"]), correct: 0, explain: bi("Xətt zaman trendini göstərir.", "A line shows time trends.") },
    { q: bi("Y oxunun 0-dan başlamaması nə yarada bilər?", "What can a non-zero y-axis baseline create?"), options: bi(["Yanıldıcı böyük fərq təəssüratı", "Daha dəqiq nəticə həmişə", "Heç bir təsir", "Məlumatın silinməsi"], ["A misleadingly large difference", "Always more accuracy", "No effect", "Data deletion"]), correct: 0, explain: bi("Ölçü təhrifi fərqi böyüdür.", "Scale distortion exaggerates differences.") },
    { q: bi("Median nə zaman orta-dan daha yaxşıdır?", "When is median better than mean?"), options: bi(["Ekstrem dəyərlər olduqda", "Məlumat simmetrik və kiçik olduqda", "Heç vaxt", "Yalnız mətndə"], ["When extreme values exist", "When data is small and symmetric", "Never", "Only in text"]), correct: 0, explain: bi("Median ekstremlərdən təsirlənmir.", "Median is unaffected by extremes.") },
    { q: bi("p-dəyəri kiçik, təsir isə çox kiçikdirsə?", "Small p-value but tiny effect?"), options: bi(["Əhəmiyyətli, amma praktik təsir az ola bilər", "Mütləq böyük təsir", "Test səhvdir", "Heç nə"], ["Statistically significant but practically small", "Certainly large effect", "The test is wrong", "Nothing"]), correct: 0, explain: bi("Əhəmiyyətlilik və praktik təsir fərqlidir.", "Significance and practical effect differ.") },
    { q: bi("Korrelyasiya səbəbi sübut edirmi?", "Does correlation prove cause?"), options: bi(["Xeyr", "Bəli", "Həmişə", "Yalnız qrafikdə"], ["No", "Yes", "Always", "Only on a chart"]), correct: 0, explain: bi("Səbəb üçün ayrıca sınaq lazımdır.", "Causation needs a separate test.") },
    { q: bi("Dashboard-un əsas məqsədi?", "The main purpose of a dashboard?"), options: bi(["Qərara kömək etmək", "Məlumatı gizlətmək", "Çox rəng göstərmək", "Hər şeyi bir yerə yığmaq"], ["Support decisions", "Hide data", "Show many colours", "Cram everything into one place"]), correct: 0, explain: bi("Dashboard qərar üçündür.", "A dashboard exists for decisions.") }
  ];

  register({ id: "da", code: "IC-LH-DA", level: "PROFESSIONAL", published: true,
    title: bi("Data Analitika — Məlumatdan Qərara", "Data Analytics"),
    tagline: bi("Excel-dən SQL-ə, vizuallaşdırmadan statistik qərarlara", "From Excel and SQL to visualisation and statistical decisions"),
    description: bi("Məlumat təmizləmə, SQL, dashboard və statistik təhlil üzrə praktiki proqram. Hər mərhələ real hesabat nümunəsi ilə bitir.", "A practical programme on data cleaning, SQL, dashboards and statistical analysis, each stage ending in a real report example."),
    hours: 48, roles: ["Data analitik", "BI mütəxəssisi", "Hesabat analitiki"] },
    subjects, programFinal);
})();
