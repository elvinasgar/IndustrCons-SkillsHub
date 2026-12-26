/* ===== Proqram: Machine Learning (Maşın Öyrənməsi) ===== */
(function () {
  const { bi, register } = window.ICL;

  const subjects = [
    {
      id: "ml-101", code: "ML-101",
      title: bi("Statistika və Ehtimal Əsasları", "Statistics and Probability Foundations"),
      description: bi("Orta, dispersiya, paylanma və ehtimal anlayışları ilə ML-in riyazi əsasını qurursunuz.", "Build the mathematical base of ML: mean, variance, distributions and probability."),
      why: bi("ML modellərinin nəticələri ehtimal və statistika ilə izah olunur. Bu bilik olmadan model nəticəsinə etibar etmək mümkün deyil.", "ML results are explained through probability and statistics. Without them you cannot trust a model's output."),
      outcomes: { az: ["Orta, median və dispersiyanı hesablamaq", "Normal paylanmanı izah etmək", "Şərti ehtimalı tətbiq etmək"], en: ["Compute mean, median and variance", "Explain the normal distribution", "Apply conditional probability"] },
      prerequisites: bi("Yoxdur (başlanğıc fənn)", "None (starter subject)"),
      hours: 12, difficulty: "FOUNDATION",
      skills: { az: ["Təsviri statistika", "Ehtimal nəzəriyyəsi"], en: ["Descriptive statistics", "Probability theory"] },
      applications: bi("Model nəticələrini şərh etmək, təcrübələri təhlil etmək və risk qiymətləndirmək üçün.", "Interpreting model results, analysing experiments and assessing risk."),
      resources: [
        { title: "Think Stats", org: "Allen B. Downey — O'Reilly", type: bi("Kitab", "Book"), why: bi("Statistikanı Python ilə praktiki öyrədir.", "Teaches statistics practically with Python.") },
        { title: "Introduction to Probability", org: "Joseph K. Blitzstein, Jessica Hwang — Chapman & Hall", type: bi("Dərslik", "Textbook"), why: bi("Ehtimal nəzəriyyəsinin aydın və geniş dərsliyidir.", "A clear, broad probability textbook.") }
      ],
      lessons: [
        { id: "ml1-l1", title: bi("Orta, median və dispersiya", "Mean, median and variance"),
          body: bi([
            "Orta (mean) bütün dəyərlərin cəmini sayına bölür, median isə sıralanmış məlumatın ortadakı dəyəridir. Ekstrem dəyərlər varsa median daha etibarlıdır.",
            "Dispersiya dəyərlərin ortadan nə qədər yayındığını göstərir. Standart sapma dispersiyanın kvadrat kökü olub eyni vahiddədir."
          ], [
            "The mean divides the total of all values by their count; the median is the middle value of the sorted data. When extremes exist, the median is more robust.",
            "Variance shows how far values spread from the mean. The standard deviation is the square root of the variance and uses the same units."
          ]),
          points: bi(["Orta və median fərqi", "Dispersiya və standart sapma", "Ekstrem dəyərlərin təsiri"], ["Mean vs. median", "Variance and standard deviation", "The effect of outliers"]),
          video: bi("YouTube-da axtarın: \"mean median variance standard deviation explained\"", "Search YouTube for: \"mean median variance standard deviation explained\"") },
        { id: "ml1-l2", title: bi("Normal paylanma və şərti ehtimal", "Normal distribution and conditional probability"),
          body: bi([
            "Normal paylanma zəng əyrisi şəklindədir: dəyərlərin çoxu orta ətrafında toplanır. Ortadan bir standart sapma aralığında təqribən 68%, iki sapmada isə 95% məlumat yerləşir.",
            "Şərti ehtimal P(A|B) B baş verdikdən sonra A-nın ehtimalıdır. Bu, Bayes teoremi və sinif ehtimalları üzrə modellərin əsasıdır."
          ], [
            "The normal distribution is a bell curve: most values cluster around the mean. Roughly 68% of data lies within one standard deviation and 95% within two.",
            "Conditional probability P(A|B) is the probability of A given that B occurred. It underpins Bayes' theorem and class-probability models."
          ]),
          points: bi(["68–95–99.7 qaydası", "P(A|B) tərifi", "Bayes teoremi üçün əsas"], ["The 68–95–99.7 rule", "Definition of P(A|B)", "Foundation for Bayes' theorem"]),
          video: bi("YouTube-da axtarın: \"conditional probability bayes theorem intuition\"", "Search YouTube for: \"conditional probability bayes theorem intuition\"") }
      ],
      quiz: [
        { q: bi("Ekstrem dəyərlərə ən az həssas göstərici hansıdır?", "Which measure is least sensitive to outliers?"), options: bi(["Median", "Orta (mean)", "Cəm", "Dispersiya"], ["Median", "Mean", "Sum", "Variance"]), correct: 0, explain: bi("Median sıralanmış məlumatın ortasıdır, ekstremdən təsirlənmir.", "The median is the middle of sorted data and is not pulled by extremes.") },
        { q: bi("Standart sapma nəyin kvadrat köküdür?", "The standard deviation is the square root of what?"), options: bi(["Dispersiyanın", "Ortanın", "Medianın", "Sayın"], ["The variance", "The mean", "The median", "The count"]), correct: 0, explain: bi("σ = √(dispersiya).", "σ = √variance.") },
        { q: bi("Normal paylanmada orta ±1 sapma aralığında təqribən neçə faiz məlumat var?", "In a normal distribution, roughly what share lies within ±1 standard deviation?"), options: bi(["68%", "50%", "95%", "99.7%"], ["68%", "50%", "95%", "99.7%"]), correct: 0, explain: bi("68–95–99.7 qaydası.", "The 68–95–99.7 rule.") },
        { q: bi("P(A|B) nəyi bildirir?", "What does P(A|B) mean?"), options: bi(["B baş verdikdə A-nın ehtimalı", "A və B-nin cəmi", "A-nın sayı", "B-nin ortası"], ["The probability of A given B", "The sum of A and B", "The count of A", "The mean of B"]), correct: 0, explain: bi("Bu şərti ehtimaldır.", "This is conditional probability.") }
      ],
      finalTest: [
        { q: bi("Məlumat [2, 4, 6, 8, 100] üçün hansı göstərici ən yaxşı mərkəzi meyldir?", "For data [2, 4, 6, 8, 100], which central measure is most representative?"), options: bi(["Median (6)", "Orta (24)", "Cəm (120)", "Maksimum (100)"], ["Median (6)", "Mean (24)", "Sum (120)", "Maximum (100)"]), correct: 0, explain: bi("100 ekstremdir və orta 24-ə çəkir; median 6 daha real təsvirdir.", "100 is an outlier pulling the mean to 24; the median of 6 is more representative.") },
        { q: bi("Dispersiya nəyi ölçür?", "What does variance measure?"), options: bi(["Dəyərlərin ortadan yayılmasını", "Dəyərlərin sayını", "Ən böyük dəyəri", "Vaxtı"], ["How far values spread from the mean", "The count of values", "The largest value", "Time"]), correct: 0, explain: bi("Dispersiya yayılmanı ölçür.", "Variance measures spread.") },
        { q: bi("Normal paylanmanın forması nəyə bənzəyir?", "What shape does a normal distribution have?"), options: bi(["Zəng əyrisi", "Düz xətt", "Kvadrat", "Spiral"], ["A bell curve", "A straight line", "A square", "A spiral"]), correct: 0, explain: bi("Normal paylanma simmetrik zəng əyrisidir.", "The normal distribution is a symmetric bell curve.") },
        { q: bi("Ehtimal həmişə hansı aralıqdadır?", "A probability always lies in which range?"), options: bi(["0 ilə 1 arasında", "−1 ilə 1 arasında", "0 ilə 100 arasında hər zaman", "Mənfi ola bilər"], ["Between 0 and 1", "Between −1 and 1", "Always between 0 and 100", "It can be negative"]), correct: 0, explain: bi("Ehtimal 0-dan 1-ə qədər dəyişir.", "Probabilities range from 0 to 1.") },
        { q: bi("Bayes teoremi nə ilə bağlıdır?", "What is Bayes' theorem related to?"), options: bi(["Şərti ehtimalın yenilənməsi", "Ədədlərin sıralanması", "Ölçü vahidləri", "Fayl formatları"], ["Updating conditional probabilities", "Sorting numbers", "Units of measure", "File formats"]), correct: 0, explain: bi("Bayes yeni məlumatla ehtimalı yeniləyir.", "Bayes updates a probability with new evidence.") }
      ],
      tasks: [
        { id: "ml1-t1", title: bi("Tapşırıq 1 — Gecikmə məlumatı", "Task 1 — Delay data"),
          role: bi("Siz tikinti layihələrinin analitikisiniz.", "You analyse construction projects."),
          scenario: bi("Layihələrin gecikmə günləri: [2, 3, 3, 4, 5, 5, 6, 40]. Orta və median hesablayın və hansının daha real olduğunu izah edin.", "Project delay days: [2, 3, 3, 4, 5, 5, 6, 40]. Compute the mean and median and explain which is more realistic."),
          instructions: bi("Hər ikisini hesablayın və 40-ın təsirini qeyd edin.", "Compute both and comment on the effect of 40."),
          criteria: bi(["Orta ≈ 9.75 hesablanıb", "Median 4.5 hesablanıb", "Ekstremin ortaya təsiri izah olunub"], ["The mean ≈ 9.75 is computed", "The median 4.5 is computed", "The effect of the outlier on the mean is explained"]),
          format: bi("Hesablama + izah", "Calculation + explanation"), time: bi("25 dəqiqə", "25 minutes") },
        { id: "ml1-t2", title: bi("Tapşırıq 2 — Ehtimal şərhi", "Task 2 — Probability interpretation"),
          role: bi("Siz risk hesabatını hazırlayırsınız.", "You prepare a risk report."),
          scenario: bi("Bir layihədə yağış olma ehtimalı 0.3-dür. Yağış olduqda işin gecikmə ehtimalı 0.8-dir. Gecikmə olma ehtimalını P(gecikmə|yağış) ilə izah edin.", "On a project, the chance of rain is 0.3. If it rains, the chance of delay is 0.8. Explain the delay probability in terms of P(delay|rain)."),
          instructions: bi("Şərti ehtimal anlayışını istifadə edərək izah yazın.", "Write an explanation using the concept of conditional probability."),
          criteria: bi(["P(gecikmə|yağış) = 0.8 düzgün şərh olunub", "Şərti ehtimal fərqi izah olunub", "Hesabat üçün sadə nəticə verilib"], ["P(delay|rain) = 0.8 is interpreted correctly", "The difference from unconditional probability is explained", "A simple conclusion for the report is given"]),
          format: bi("Qısa hesabat", "Short report"), time: bi("20 dəqiqə", "20 minutes") }
      ],
      stub: false
    },
    {
      id: "ml-102", code: "ML-102",
      title: bi("Təlim, Test və Qiymətləndirmə", "Training, Testing and Evaluation"),
      description: bi("Məlumatı necə bölmək, overfitting-i necə tanımaq və modeli necə düzgün qiymətləndirmək olar, bunu öyrənirsiniz.", "Learn how to split data, recognise overfitting and evaluate a model correctly."),
      why: bi("Model təlim məlumatında mükəmməl görünə bilər, lakin yeni məlumatda uğursuz olur. Düzgün qiymətləndirmə bu tələdən qoruyur.", "A model can look perfect on training data and fail on new data. Correct evaluation protects you from that trap."),
      outcomes: { az: ["Train/test bölgüsü aparmaq", "Overfitting-i tanımaq", "Precision, recall və F1 hesablamaq"], en: ["Split data into train and test sets", "Recognise overfitting", "Compute precision, recall and F1"] },
      prerequisites: bi("Statistika və Ehtimal Əsasları", "Statistics and Probability Foundations"),
      hours: 12, difficulty: "INTERMEDIATE",
      skills: { az: ["Məlumat bölgüsü", "Overfitting analizi", "Metrikalar"], en: ["Data splitting", "Overfitting analysis", "Metrics"] },
      applications: bi("Hər ML layihəsində modelin real dəyərini ölçmək və müqayisə etmək üçün.", "Measuring and comparing a model's real value in every ML project."),
      resources: [
        { title: "Hands-On Machine Learning", org: "Aurélien Géron — O'Reilly", type: bi("Kitab", "Book"), why: bi("Scikit-learn ilə praktiki ML təlimi verir.", "Practical ML training with scikit-learn.") },
        { title: "scikit-learn: Model evaluation", org: "scikit-learn documentation", type: bi("Rəsmi sənəd", "Official documentation"), why: bi("Metrikaların rəsmi izahı və nümunələri.", "Official explanation and examples of metrics.") }
      ],
      lessons: [
        { id: "ml2-l1", title: bi("Train/test bölgüsü və overfitting", "Train/test split and overfitting"),
          body: bi([
            "Məlumat təlim (train) və test dəstlərinə bölünür. Model yalnız təlim dəstində öyrənir, test dəsti isə yeni məlumat kimi qiymətləndirmə üçün saxlanılır. Sızma (leakage) baş verərsə, test nəticəsi şişirdilmiş olur.",
            "Overfitting modelin təlim məlumatını əzbərləməsidir: təlimdə çox yaxşı, testdə zəif nəticə verir. Çarə daha çox məlumat, sadə model və ya düzənləmə (regularization) ola bilər."
          ], [
            "Data is split into train and test sets. The model learns only from the training set; the test set is kept as unseen data for evaluation. If leakage happens, the test result is inflated.",
            "Overfitting means the model memorises training data: excellent on train, weak on test. Remedies include more data, a simpler model or regularisation."
          ]),
          points: bi(["Train və test ayrılığı", "Data leakage riski", "Overfitting və regularization"], ["Train vs. test separation", "The risk of data leakage", "Overfitting and regularisation"]),
          video: bi("YouTube-da axtarın: \"overfitting underfitting train test split explained\"", "Search YouTube for: \"overfitting underfitting train test split explained\"") },
        { id: "ml2-l2", title: bi("Precision, recall və F1", "Precision, recall and F1"),
          body: bi([
            "Təsnifatda precision (dəqiqlik) model 'müsbət' dediyi halların nə qədərinin doğru olduğunu göstərir. Recall (əhatə) isə həqiqi müsbət halların nə qədərinin tapıldığını göstərir.",
            "F1 bu ikisinin harmonik ortasıdır. Qeyri-balanslı məlumatda (məsələn, nadir nasazlıq) yalnız dəqiqlik aldadıcı ola bilər, ona görə precision, recall və F1 birlikdə baxılır."
          ], [
            "In classification, precision shows what share of predicted positives are truly positive. Recall shows what share of actual positives the model finds.",
            "F1 is the harmonic mean of the two. With imbalanced data (for example rare failures) accuracy alone can mislead, so precision, recall and F1 are read together."
          ]),
          points: bi(["Precision və recall fərqi", "F1 harmonik ortası", "Qeyri-balanslı məlumat"], ["Precision vs. recall", "F1 as harmonic mean", "Imbalanced data"]),
          video: bi("YouTube-da axtarın: \"precision recall F1 score explained\"", "Search YouTube for: \"precision recall F1 score explained\"") }
      ],
      quiz: [
        { q: bi("Test dəstinin məqsədi nədir?", "What is the purpose of the test set?"), options: bi(["Modeli yeni məlumatda qiymətləndirmək", "Modeli öyrətmək", "Məlumatı silmək", "Qrafik çəkmək"], ["To evaluate the model on unseen data", "To train the model", "To delete data", "To draw a chart"]), correct: 0, explain: bi("Test dəsti təlimdə istifadə olunmur.", "The test set is not used in training.") },
        { q: bi("Overfitting nədir?", "What is overfitting?"), options: bi(["Modelin təlim məlumatını əzbərləməsi", "Modelin çox sadə olması", "Məlumatın az olması", "Serverin yavaşlığı"], ["The model memorising training data", "The model being too simple", "Having too little data", "A slow server"]), correct: 0, explain: bi("Təlimdə yaxşı, yeni məlumatda zəif nəticə.", "Good on train, weak on new data.") },
        { q: bi("Recall nəyi ölçür?", "What does recall measure?"), options: bi(["Həqiqi müsbət halların nə qədərinin tapıldığını", "Modelin sürətini", "Məlumatın ölçüsünü", "Təlimin müddətini"], ["What share of actual positives is found", "Model speed", "Data size", "Training duration"]), correct: 0, explain: bi("Recall = TP / (TP + FN).", "Recall = TP / (TP + FN).") },
        { q: bi("F1 nəyin ortasıdır?", "F1 is the mean of what?"), options: bi(["Precision və recall-un harmonik ortası", "Dəqiqlik və sürətin", "Məlumatın və vaxtın", "Train və serverin"], ["The harmonic mean of precision and recall", "Accuracy and speed", "Data and time", "Train and server"]), correct: 0, explain: bi("F1 precision və recall-u balanslaşdırır.", "F1 balances precision and recall.") }
      ],
      finalTest: [
        { q: bi("Data leakage nə deməkdir?", "What does data leakage mean?"), options: bi(["Test məlumatının təlimə sızması", "Faylın itməsi", "Serverin qızması", "Şifrənin dəyişməsi"], ["Test data leaking into training", "A file being lost", "A server overheating", "A password change"]), correct: 0, explain: bi("Sızma test nəticəsini şişirdir.", "Leakage inflates test results.") },
        { q: bi("Overfitting-i azaltmaq üçün hansı tədbir uyğundur?", "Which measure helps reduce overfitting?"), options: bi(["Daha çox məlumat və ya regularization", "Test dəstini təlimə qatmaq", "Modeli yalnız əzbərləmək", "Məlumatı təkrar silmək"], ["More data or regularisation", "Adding the test set to training", "Memorising the model", "Deleting data repeatedly"]), correct: 0, explain: bi("Daha çox məlumat və düzənləmə ümumiləşdirməni artırır.", "More data and regularisation improve generalisation.") },
        { q: bi("Precision aşağı, recall yüksəkdirsə, model nə edir?", "If precision is low and recall high, what is the model doing?"), options: bi(["Çox müsbət proqnoz verir, bəziləri yanlışdır", "Heç nə tapmır", "Mükəmməl işləyir", "Yalnız mənfi proqnoz verir"], ["Predicts many positives, many of them wrong", "Finds nothing", "Works perfectly", "Predicts only negatives"]), correct: 0, explain: bi("Çox müsbət deyir, lakin bunların bir hissəsi yanlışdır.", "It says positive too often, and some of those are wrong.") },
        { q: bi("Qeyri-balanslı məlumatda accuracy niyə aldadıcı ola bilər?", "Why can accuracy mislead on imbalanced data?"), options: bi(["Əksəriyyət sinfi hər zaman proqnozlaşdırmaq dəqiqliyi yüksək göstərə bilər", "Accuracy həmişə 0-dır", "Məlumat yoxdur", "Hesablanmır"], ["Predicting the majority class always can look accurate", "Accuracy is always 0", "There is no data", "It cannot be computed"]), correct: 0, explain: bi("Nadir hadisə tapılmasa belə accuracy yüksək ola bilər.", "A rare event can be missed while accuracy stays high.") },
        { q: bi("Düzgün qiymətləndirmə üçün əsas qayda?", "What is the basic rule for correct evaluation?"), options: bi(["Test məlumatını təlim zamanı görməmək", "Hər şeyi təlimə vermək", "Yalnız bir metrikaya baxmaq", "Nəticəni yoxlamamaq"], ["Never let test data influence training", "Use everything for training", "Look at only one metric", "Skip checking results"]), correct: 0, explain: bi("Test dəstinin təmizliyi qiymətləndirmənin etibarlığını təmin edir.", "Keeping the test set clean makes evaluation reliable.") }
      ],
      tasks: [
        { id: "ml2-t1", title: bi("Tapşırıq 1 — Bölgü planı", "Task 1 — Splitting plan"),
          role: bi("Siz gecikmə proqnozu modelini qurursunuz.", "You build a delay-prediction model."),
          scenario: bi("Keçmiş 500 layihə məlumatı var. Train/test bölgüsünü necə edəcəyinizi və sızmanın necə qarşısını alacağınızı planlaşdırın.", "You have 500 past project records. Plan the train/test split and how you prevent leakage."),
          instructions: bi("Bölgü nisbətini, təsadüfiliyi və zaman sırası məsələsini qeyd edin.", "State the split ratio, the randomness and the time-order issue."),
          criteria: bi(["Bölgü nisbəti göstərilib", "Zaman sırası sızmasına diqqət olunub", "Test dəstinin təlimdə istifadə olunmaması qeyd edilib"], ["The split ratio is stated", "Time-order leakage is considered", "The test set is stated as excluded from training"]),
          format: bi("Plan", "Plan"), time: bi("25 dəqiqə", "25 minutes") },
        { id: "ml2-t2", title: bi("Tapşırıq 2 — Metrika seçimi", "Task 2 — Metric choice"),
          role: bi("Siz nadir nasazlığı aşkar edən modelin qiymətləndiricisisiniz.", "You evaluate a model that detects rare equipment failures."),
          scenario: bi("Nasazlıqlar yalnız 2%-dir. Model 98% dəqiqlik göstərir. Bu nəticəni şərh edin və hansı metrikalara baxmaq lazım olduğunu yazın.", "Failures are only 2%. The model shows 98% accuracy. Interpret this and state which metrics to look at."),
          instructions: bi("Accuracy-nin niyə kifayət olmadığını izah edin.", "Explain why accuracy is not enough."),
          criteria: bi(["98%-in aldadıcılığı izah olunub", "Recall və precision/F1 qeyd olunub", "Nəticə üçün tövsiyə verilib"], ["The misleading nature of 98% is explained", "Recall and precision/F1 are named", "A recommendation is given"]),
          format: bi("Qısa analiz", "Short analysis"), time: bi("20 dəqiqə", "20 minutes") }
      ],
      stub: false
    },
    {
      id: "ml-103", code: "ML-103",
      title: bi("Təsnifat və Reqressiya Alqoritmləri", "Classification and Regression Algorithms"),
      description: bi("Xətti reqressiya, lojistik reqressiya və qərar ağacları ilə real məsələləri həll etməyi öyrənirsiniz.", "Solve real problems with linear regression, logistic regression and decision trees."),
      why: bi("Əksər praktik ML məsələləri ya rəqəm proqnozu (reqressiya), ya da kateqoriya seçimi (təsnifat) ilə bağlıdır.", "Most practical ML problems are either numeric prediction (regression) or category selection (classification)."),
      outcomes: { az: ["Xətti reqressiyanı tətbiq etmək", "Lojistik reqressiya ilə təsnifat aparmaq", "Qərar ağacının işləməsini izah etmək"], en: ["Apply linear regression", "Classify with logistic regression", "Explain how a decision tree works"] },
      prerequisites: bi("Təlim, Test və Qiymətləndirmə", "Training, Testing and Evaluation"),
      hours: 12, difficulty: "INTERMEDIATE",
      skills: { az: ["Xətti reqressiya", "Lojistik reqressiya", "Qərar ağacları"], en: ["Linear regression", "Logistic regression", "Decision trees"] },
      applications: bi("Qiymət proqnozu, müştəri itkisi və ya nasazlıq təsnifatı kimi real məsələlərdə.", "Real problems such as price prediction, customer churn or fault classification."),
      resources: [
        { title: "An Introduction to Statistical Learning", org: "James, Witten, Hastie, Tibshirani — Springer (açıq PDF)", type: bi("Kitab", "Book"), why: bi("Reqressiya və təsnifat alqoritmlərini aydın izah edir.", "Explains regression and classification algorithms clearly.") },
        { title: "scikit-learn User Guide", org: "scikit-learn", type: bi("Rəsmi sənəd", "Official documentation"), why: bi("Alqoritmlərin rəsmi istifadə nümunələri.", "Official usage examples for the algorithms.") }
      ],
      lessons: [
        { id: "ml3-l1", title: bi("Xətti və lojistik reqressiya", "Linear and logistic regression"),
          body: bi([
            "Xətti reqressiya y = a·x + b düsturu ilə rəqəmsal dəyəri proqnozlaşdırır. Parametrlər (a, b) təlim zamanı xəta (məsələn, kvadratlar cəmi) minimuma endirilməklə tapılır.",
            "Lojistik reqressiya nəticəni 0 ilə 1 arasında ehtimal kimi verir və təsnifatda istifadə olunur. Sigmoid funksiyası xətti nəticəni ehtimala çevirir."
          ], [
            "Linear regression predicts a numeric value with y = a·x + b. The parameters (a, b) are found by minimising an error such as the sum of squared residuals.",
            "Logistic regression outputs a probability between 0 and 1 and is used for classification. A sigmoid function maps the linear score to a probability."
          ]),
          points: bi(["Xətti reqressiya düsturu", "Xəta minimumu", "Sigmoid və ehtimal"], ["The linear regression formula", "Minimising error", "Sigmoid and probability"]),
          video: bi("YouTube-da axtarın: \"linear regression vs logistic regression explained\"", "Search YouTube for: \"linear regression vs logistic regression explained\"") },
        { id: "ml3-l2", title: bi("Qərar ağacları", "Decision trees"),
          body: bi([
            "Qərar ağacı məlumatı şərtlərə görə bölür: 'yaş > 30?' kimi suallarla. Hər bölgü nəticəni daha təmiz qruplara ayırmağa çalışır.",
            "Ağac çox dərinləşərsə overfitting baş verir. Dərinliyi və ya yarpaq sayını məhdudlaşdırmaq modeli sadələşdirir və ümumiləşdirməni yaxşılaşdırır."
          ], [
            "A decision tree splits data with conditions such as 'age > 30?'. Each split tries to separate outcomes into purer groups.",
            "A very deep tree overfits. Limiting depth or the number of leaves simplifies the model and improves generalisation."
          ]),
          points: bi(["Bölgü şərtləri", "Təmizlik (purity)", "Dərinlik məhdudiyyəti"], ["Split conditions", "Purity", "Depth limits"]),
          video: bi("YouTube-da axtarın: \"decision tree explained overfitting max depth\"", "Search YouTube for: \"decision tree explained overfitting max depth\"") }
      ],
      quiz: [
        { q: bi("Xətti reqressiya nəyi proqnozlaşdırır?", "What does linear regression predict?"), options: bi(["Rəqəmsal dəyəri", "Yalnız kateqoriyanı", "Şəkli", "Səsi"], ["A numeric value", "Only a category", "An image", "A sound"]), correct: 0, explain: bi("Xətti reqressiya davamlı rəqəmi proqnozlaşdırır.", "Linear regression predicts a continuous number.") },
        { q: bi("Lojistik reqressiyanın çıxışı nədir?", "What is the output of logistic regression?"), options: bi(["0 ilə 1 arasında ehtimal", "İstənilən böyük rəqəm", "Mətn", "Rəng"], ["A probability between 0 and 1", "Any large number", "Text", "A colour"]), correct: 0, explain: bi("Sigmoid çıxışı ehtimala çevirir.", "The sigmoid turns the output into a probability.") },
        { q: bi("Qərar ağacında 'bölgü' nə deməkdir?", "What is a 'split' in a decision tree?"), options: bi(["Məlumatın şərtlə ayrılması", "Ağacın kəsilməsi", "Faylın bölünməsi", "Serverin ayrılması"], ["Dividing data by a condition", "Cutting the tree", "Splitting a file", "Separating servers"]), correct: 0, explain: bi("Hər bölgü məlumatı şərtə görə ayırır.", "Each split divides data by a condition.") },
        { q: bi("Ağacın çox dərin olması nəyə səbəb olur?", "What does a very deep tree cause?"), options: bi(["Overfitting", "Underfitting həmişə", "Dəqiqliyin artması həmişə", "Məlumatın silinməsi"], ["Overfitting", "Always underfitting", "Always higher accuracy", "Data deletion"]), correct: 0, explain: bi("Dərin ağac təlim məlumatını əzbərləyir.", "A deep tree memorises training data.") }
      ],
      finalTest: [
        { q: bi("Ev qiymətini proqnozlaşdırmaq hansı tip məsələdir?", "Which type of problem is predicting a house price?"), options: bi(["Reqressiya", "Təsnifat", "Klasterləşdirmə", "Generasiya"], ["Regression", "Classification", "Clustering", "Generation"]), correct: 0, explain: bi("Qiymət rəqəmsal dəyərdir.", "Price is a numeric value.") },
        { q: bi("Email-in spam olub-olmadığını təyin etmək hansı tip məsələdir?", "Which type of problem is deciding whether an email is spam?"), options: bi(["Təsnifat", "Reqressiya", "Ölçü dəyişikliyi", "Vaxt sıralaması"], ["Classification", "Regression", "Resizing", "Time sorting"]), correct: 0, explain: bi("Spam/qeyri-spam kateqoriyadır.", "Spam/not-spam is a category.") },
        { q: bi("Sigmoid funksiyanın rolu nədir?", "What is the sigmoid's role?"), options: bi(["Xətti nəticəni 0–1 ehtimalına çevirmək", "Məlumatı silmək", "Ağacı kəsmək", "Şifrələmək"], ["Mapping a linear score to a 0–1 probability", "Deleting data", "Cutting a tree", "Encrypting"]), correct: 0, explain: bi("Sigmoid lojistik reqressiyada ehtimal yaradır.", "The sigmoid creates the probability in logistic regression.") },
        { q: bi("Qərar ağacının dərinliyini məhdudlaşdırmağın məqsədi?", "What is the purpose of limiting tree depth?"), options: bi(["Overfitting-i azaltmaq", "Modeli yavaşlatmaq", "Məlumatı artırmaq", "Ağacı rəngləmək"], ["To reduce overfitting", "To slow the model", "To add data", "To colour the tree"]), correct: 0, explain: bi("Sadə ağac daha yaxşı ümumiləşdirir.", "A simpler tree generalises better.") },
        { q: bi("Xətti reqressiyada 'a' parametri nəyi göstərir?", "In linear regression, what does parameter 'a' represent?"), options: bi(["x dəyişdikdə y-in dəyişmə sürəti (meyl)", "Modelin adı", "Məlumatın sayı", "Serverin ünvanı"], ["The rate y changes with x (slope)", "The model's name", "The data count", "The server address"]), correct: 0, explain: bi("a meyli göstərir.", "a is the slope.") }
      ],
      tasks: [
        { id: "ml3-t1", title: bi("Tapşırıq 1 — Növ seçimi", "Task 1 — Choose the type"),
          role: bi("Siz müştəri itkisini proqnozlaşdıran komandanın üzvüsünüz.", "You are on a team predicting customer churn."),
          scenario: bi("Üç məsələ: (a) müştərinin aylıq xərcini proqnozlaşdırmaq; (b) müştərinin ayrılıb-ayrılmayacağını təyin etmək; (c) ev qiymətini təxmin etmək. Hər biri üçün model növünü seçin.", "Three problems: (a) predicting a customer's monthly spend; (b) deciding whether a customer will leave; (c) estimating a house price. Choose the model type for each."),
          instructions: bi("Reqressiya və ya təsnifat seçin və səbəbini yazın.", "Choose regression or classification and state why."),
          criteria: bi(["(a) reqressiya", "(b) təsnifat", "(c) reqressiya; hər biri üçün səbəb var"], ["(a) regression", "(b) classification", "(c) regression; each has a reason"]),
          format: bi("Cədvəl + səbəb", "Table + reasons"), time: bi("20 dəqiqə", "20 minutes") },
        { id: "ml3-t2", title: bi("Tapşırıq 2 — Ağac dərinliyi", "Task 2 — Tree depth"),
          role: bi("Siz qərar ağacını təkmilləşdirirsiniz.", "You improve a decision tree."),
          scenario: bi("Ağac təlim dəstində 99% dəqiqlik, test dəstində 70% verir. Problemi adlandırın və iki düzəliş təklif edin.", "The tree scores 99% on training and 70% on test. Name the problem and propose two fixes."),
          instructions: bi("Problemi və düzəlişləri yazın.", "State the problem and the fixes."),
          criteria: bi(["Overfitting adlandırılıb", "İki düzəliş təklif olunub (məsələn, dərinlik məhdudiyyəti, daha çox məlumat)", "Düzəlişin nəticəsi necə yoxlanacağı qeyd olunub"], ["Overfitting is named", "Two fixes are proposed (e.g. depth limit, more data)", "How to verify the fix is stated"]),
          format: bi("Qısa analiz", "Short analysis"), time: bi("20 dəqiqə", "20 minutes") }
      ],
      stub: false
    },
    {
      id: "ml-104", code: "ML-104",
      title: bi("Neyron Şəbəkələrinə Giriş", "Introduction to Neural Networks"),
      description: bi("Neyron, təbəqə və aktivasiya funksiyalarını, geri yayılımı və sadə bir şəbəkənin təlimini öyrənirsiniz.", "Learn neurons, layers and activation functions, backpropagation, and how a simple network is trained."),
      why: bi("Görüntü, səs və mətn üzrə müasir sistemlər neyron şəbəkələrə əsaslanır. Əsas prinsipləri bilmək bu sahədə hər addımın əsasıdır.", "Modern vision, speech and language systems rest on neural networks. Knowing the core principles underpins every step in this field."),
      outcomes: { az: ["Neyronun işləmə prinsipini izah etmək", "Aktivasiya funksiyalarının rolunu izah etmək", "Geri yayılımın ideyasını izah etmək"], en: ["Explain how a neuron works", "Explain the role of activation functions", "Explain the idea of backpropagation"] },
      prerequisites: bi("Məlumat və ML alqoritmləri (Təsnifat və Reqressiya)", "Classification and Regression Algorithms"),
      hours: 12, difficulty: "INTERMEDIATE",
      skills: { az: ["Neyron şəbəkə arxitekturası", "Aktivasiya funksiyaları", "Geri yayılım"], en: ["Neural network architecture", "Activation functions", "Backpropagation"] },
      applications: bi("Dərin öyrənmə layihələrinə başlamaq və modelin necə öyrəndiyini başa düşmək üçün.", "Starting deep-learning projects and understanding how a model learns."),
      resources: [
        { title: "Neural Networks and Deep Learning", org: "Michael Nielsen (onlayn kitab)", type: bi("Onlayn kitab", "Online book"), why: bi("Neyron şəbəkələri sıfırdan aydın izah edir.", "Explains neural networks from first principles.") },
        { title: "Deep Learning", org: "Ian Goodfellow, Yoshua Bengio, Aaron Courville — MIT Press", type: bi("Kitab", "Book"), why: bi("Dərin öyrənmənin klassik dərsliyidir.", "The classic deep-learning textbook.") }
      ],
      lessons: [
        { id: "ml4-l1", title: bi("Neyron və aktivasiya funksiyası", "The neuron and activation functions"),
          body: bi([
            "Neyron girişləri çəkilərlə vurur, cəmləyir, bias əlavə edir və nəticəni aktivasiya funksiyasından keçirir. Bu, sadə bir xətti kombinasiyanın qeyri-xətti dəyişməyə çevrilməsidir.",
            "Aktivasiya funksiyası (məsələn, ReLU) olmadan çoxqatlı şəbəkə də tək bir xətti modelə bərabər olardı. Qeyri-xətti aktivasiya şəbəkəyə mürəkkəb münasibətləri öyrənmək imkanı verir."
          ], [
            "A neuron multiplies its inputs by weights, sums them, adds a bias and passes the result through an activation function. This turns a simple linear combination into a non-linear transformation.",
            "Without activation functions (such as ReLU), a multi-layer network would collapse into a single linear model. Non-linear activations let the network learn complex relationships."
          ]),
          points: bi(["Çəki, bias, cəm", "Aktivasiya funksiyasının rolu", "ReLU nümunəsi"], ["Weights, bias, summation", "The role of activation", "The ReLU example"]),
          video: bi("YouTube-da axtarın: \"neural network neuron activation function explained\"", "Search YouTube for: \"neural network neuron activation function explained\"") },
        { id: "ml4-l2", title: bi("Geri yayılım və təlim", "Backpropagation and training"),
          body: bi([
            "Təlim zamanı şəbəkənin proqnozu ilə həqiqi cavab arasında xəta hesablanır. Geri yayılım bu xətanı qatlar boyu geriyə ötürür və hər çəkinin xətaya təsirini (qradiyent) tapır.",
            "Qradiyent enişi (gradient descent) çəkiləri həmin istiqamətdə kiçik addımlarla yeniləyir. Öyrənmə sürəti çox böyük olarsa model dayanıqsız olur, çox kiçik olarsa təlim çox yavaş gedir."
          ], [
            "During training the network's prediction is compared with the true answer to get an error. Backpropagation pushes this error backward through the layers and computes each weight's gradient.",
            "Gradient descent updates the weights a small step in that direction. A learning rate that is too high makes training unstable; too low makes it painfully slow."
          ]),
          points: bi(["Xəta və geri yayılım", "Qradiyent enişi", "Öyrənmə sürəti"], ["Error and backpropagation", "Gradient descent", "Learning rate"]),
          video: bi("YouTube-da axtarın: \"backpropagation gradient descent intuition\"", "Search YouTube for: \"backpropagation gradient descent intuition\"") }
      ],
      quiz: [
        { q: bi("Neyronda bias nə edir?", "What does a neuron's bias do?"), options: bi(["Cəmə sabit dəyər əlavə edir", "Məlumatı silir", "Şəkli rənglədir", "Serveri söndürür"], ["Adds a constant to the sum", "Deletes data", "Colours an image", "Shuts down a server"]), correct: 0, explain: bi("Bias cəmi sürüşdürür.", "Bias shifts the sum.") },
        { q: bi("Aktivasiya funksiyası niyə lazımdır?", "Why are activation functions needed?"), options: bi(["Qeyri-xətti münasibətləri öyrənmək üçün", "Modeli kiçiltmək üçün", "Məlumatı sıralamaq üçün", "Yaddaşı azaltmaq üçün"], ["To learn non-linear relationships", "To shrink the model", "To sort data", "To reduce memory"]), correct: 0, explain: bi("Qeyri-xətti olmadan şəbəkə xətti qalır.", "Without non-linearity the network stays linear.") },
        { q: bi("Geri yayılım nəyi hesablayır?", "What does backpropagation compute?"), options: bi(["Çəkilərin xətaya təsirini (qradiyent)", "Şəklin ölçüsünü", "Faylın adını", "Serverin temperaturunu"], ["Each weight's effect on the error (gradient)", "An image's size", "A file's name", "A server's temperature"]), correct: 0, explain: bi("Qradiyent çəkinin xətaya təsiridir.", "The gradient is the effect of a weight on the error.") },
        { q: bi("Öyrənmə sürəti çox böyük olarsa nə olur?", "What happens if the learning rate is too large?"), options: bi(["Təlim dayanıqsız olur", "Model mükəmməl öyrənir", "Təlim dayanır və heç nə olmur", "Məlumat artır"], ["Training becomes unstable", "The model learns perfectly", "Training stops with no effect", "Data grows"]), correct: 0, explain: bi("Böyük addımlar optimumu keçə bilər.", "Large steps can overshoot the optimum.") }
      ],
      finalTest: [
        { q: bi("Qradiyent enişi nə edir?", "What does gradient descent do?"), options: bi(["Çəkiləri xətanı azaltmaq istiqamətində yeniləyir", "Şəkilləri kiçildir", "Məlumatı şifrələyir", "Faylı açır"], ["Updates weights to reduce error", "Shrinks images", "Encrypts data", "Opens a file"]), correct: 0, explain: bi("Qradiyent enişi xətanı minimuma endirir.", "Gradient descent minimises the error.") },
        { q: bi("ReLU funksiyası müsbət girişdə nə verir?", "What does ReLU output for a positive input?"), options: bi(["Girişin özünü", "Həmişə 0", "Həmişə 1", "Mənfi dəyər"], ["The input itself", "Always 0", "Always 1", "A negative value"]), correct: 0, explain: bi("ReLU(x) = max(0, x).", "ReLU(x) = max(0, x).") },
        { q: bi("Dərin şəbəkə nə deməkdir?", "What does a deep network mean?"), options: bi(["Çoxlu gizli təbəqələri olan şəbəkə", "Çox yavaş şəbəkə", "Yalnız bir neyronlu şəbəkə", "Internet kabeli"], ["A network with many hidden layers", "A very slow network", "A single-neuron network", "An internet cable"]), correct: 0, explain: bi("Dərinlik gizli təbəqələrin sayıdır.", "Depth is the number of hidden layers.") },
        { q: bi("Təlim zamanı 'epoch' nəyi bildirir?", "In training, what is an 'epoch'?"), options: bi(["Bütün təlim məlumatının bir dəfə keçilməsi", "Modelin adı", "Serverin yenidən başlanması", "Bir neyron"], ["One full pass over the training data", "The model's name", "A server restart", "One neuron"]), correct: 0, explain: bi("Epoch bir tam keçiddir.", "An epoch is one full pass.") },
        { q: bi("Dərin öyrənmə ən çox hansı məlumatla uğurludur?", "Deep learning does best with what kind of data?"), options: bi(["Böyük miqdarda və ya şəkil, mətn, səs kimi məlumat", "Yalnız 3 nümunə", "Heç bir məlumat", "Yalnız rəqəmlər cədvəli"], ["Large amounts of data such as images, text or audio", "Only 3 examples", "No data", "Only a small table"]), correct: 0, explain: bi("Dərin modellər böyük məlumat tələb edir.", "Deep models need large datasets.") }
      ],
      tasks: [
        { id: "ml4-t1", title: bi("Tapşırıq 1 — Neyron hesabı", "Task 1 — Neuron calculation"),
          role: bi("Siz neyronun işini əl ilə yoxlayırsınız.", "You verify a neuron's operation by hand."),
          scenario: bi("Girişlər x1 = 2, x2 = 3; çəkilər w1 = 0.5, w2 = −1; bias b = 1; aktivasiya ReLU. Çıxışı hesablayın.", "Inputs x1 = 2, x2 = 3; weights w1 = 0.5, w2 = −1; bias b = 1; activation ReLU. Compute the output."),
          instructions: bi("Cəmi (w1·x1 + w2·x2 + b) hesablayın, sonra ReLU tətbiq edin.", "Compute the sum (w1·x1 + w2·x2 + b), then apply ReLU."),
          criteria: bi(["Cəm düzgün hesablanıb: 1 − 3 + 1 = −1", "ReLU tətbiq olunub: çıxış 0", "Addımlar göstərilib"], ["The sum is correct: 1 − 3 + 1 = −1", "ReLU is applied: output 0", "Steps are shown"]),
          format: bi("Hesablama", "Calculation"), time: bi("20 dəqiqə", "20 minutes") },
        { id: "ml4-t2", title: bi("Tapşırıq 2 — Təlim problemi", "Task 2 — Training issue"),
          role: bi("Siz şəbəkənin təlimini izləyirsiniz.", "You monitor a network's training."),
          scenario: bi("Təlim xətası çox sürətlə artır və model NaN verir. Ehtimal olunan səbəbi və iki düzəlişi təklif edin.", "Training error rises very fast and the model outputs NaN. Propose a likely cause and two fixes."),
          instructions: bi("Səbəbi (məsələn, yüksək öyrənmə sürəti) və düzəlişləri yazın.", "State the cause (e.g. high learning rate) and the fixes."),
          criteria: bi(["Səbəb düzgün göstərilib", "İki düzəliş təklif olunub", "Nəticənin yoxlanması qeyd olunub"], ["The cause is correctly stated", "Two fixes are proposed", "Verification is mentioned"]),
          format: bi("Qısa analiz", "Short analysis"), time: bi("20 dəqiqə", "20 minutes") }
      ],
      stub: false
    }
  ];

  const programFinal = [
    { q: bi("Məlumat bölgüsündə test dəstinin rolu?", "What is the role of the test set?"), options: bi(["Yeni məlumatda qiymətləndirmə", "Təlim", "Məlumatı silmək", "Qrafik"], ["Evaluation on unseen data", "Training", "Deleting data", "A chart"]), correct: 0, explain: bi("Test dəsti təlimə qatılmır.", "The test set is kept out of training.") },
    { q: bi("Overfitting nədir?", "What is overfitting?"), options: bi(["Təlim məlumatını əzbərləmək", "Çox sadə model", "Az məlumat", "Yavaş server"], ["Memorising the training data", "A too-simple model", "Too little data", "A slow server"]), correct: 0, explain: bi("Təlimdə yaxşı, yeni məlumatda zəif.", "Good on train, weak on new data.") },
    { q: bi("Recall nəyi ölçür?", "What does recall measure?"), options: bi(["Həqiqi müsbətlərin tapılma payını", "Sürəti", "Ölçü vahidini", "Təlim müddətini"], ["The share of actual positives found", "Speed", "A unit", "Training time"]), correct: 0, explain: bi("Recall = TP/(TP+FN).", "Recall = TP/(TP+FN).") },
    { q: bi("Lojistik reqressiya nə üçün istifadə olunur?", "What is logistic regression used for?"), options: bi(["Təsnifat", "Yalnız rəqəm proqnozu", "Şəkil yaratmaq", "Serveri idarə etmək"], ["Classification", "Only numeric prediction", "Creating images", "Managing servers"]), correct: 0, explain: bi("Lojistik reqressiya ehtimalla təsnifat edir.", "Logistic regression classifies via probabilities.") },
    { q: bi("Qərar ağacında dərinliyin məhdudlaşdırılması?", "Why limit a decision tree's depth?"), options: bi(["Overfitting-i azaltmaq", "Modeli yavaşlatmaq", "Məlumatı artırmaq", "Ağacı rəngləmək"], ["To reduce overfitting", "To slow the model", "To add data", "To colour the tree"]), correct: 0, explain: bi("Sadə ağac daha yaxşı ümumiləşdirir.", "A simpler tree generalises better.") },
    { q: bi("ReLU(−3) nəyə bərabərdir?", "What is ReLU(−3)?"), options: bi(["0", "−3", "3", "1"], ["0", "−3", "3", "1"]), correct: 0, explain: bi("ReLU mənfi girişi 0-a çevirir.", "ReLU maps negative inputs to 0.") },
    { q: bi("Qradiyent enişi nə edir?", "What does gradient descent do?"), options: bi(["Xətanı azaltmaq üçün çəkiləri yeniləyir", "Şəkli kiçildir", "Məlumatı silir", "Faylı açır"], ["Updates weights to reduce error", "Shrinks images", "Deletes data", "Opens files"]), correct: 0, explain: bi("Qradiyent enişi xətanı minimuma endirir.", "Gradient descent minimises error.") },
    { q: bi("Qeyri-balanslı məlumatda accuracy niyə aldadıcıdır?", "Why can accuracy mislead on imbalanced data?"), options: bi(["Əksəriyyət sinfi proqnozlaşdırmaq dəqiqliyi yüksək göstərir", "Həmişə 0-dır", "Məlumat yoxdur", "Hesablanmır"], ["Predicting the majority class looks accurate", "It is always 0", "No data", "It cannot be computed"]), correct: 0, explain: bi("Nadir hal tapılmasa da accuracy yüksək qala bilər.", "A missed rare case can still leave accuracy high.") },
    { q: bi("Data leakage nədir?", "What is data leakage?"), options: bi(["Test məlumatının təlimə sızması", "Faylın itməsi", "Serverin qızması", "Şifrənin dəyişməsi"], ["Test data leaking into training", "A lost file", "A server overheating", "A password change"]), correct: 0, explain: bi("Sızma qiymətləndirməni şişirdir.", "Leakage inflates evaluation.") },
    { q: bi("Epoch nədir?", "What is an epoch?"), options: bi(["Təlim məlumatının bir tam keçidi", "Modelin adı", "Bir neyron", "Serverin yenidən başlanması"], ["One full pass over the training data", "The model's name", "One neuron", "A server restart"]), correct: 0, explain: bi("Epoch bütün məlumatın bir keçididir.", "An epoch is one full pass over the data.") },
    { q: bi("Ən etibarlı qiymətləndirmə üçün əsas qayda?", "What is the basic rule for reliable evaluation?"), options: bi(["Test məlumatını təlimdə görməmək", "Hər şeyi təlimə vermək", "Yalnız bir metrikaya baxmaq", "Nəticəni yoxlamamaq"], ["Never let test data touch training", "Use everything for training", "Look at only one metric", "Skip checking"]), correct: 0, explain: bi("Təmiz test dəsti etibarlılığı təmin edir.", "A clean test set ensures reliability.") }
  ];

  register({ id: "ml", code: "IC-LH-ML", level: "PROFESSIONAL", published: true,
    title: bi("Machine Learning — Maşın Öyrənməsi", "Machine Learning"),
    tagline: bi("Statistikadan neyron şəbəkələrə qədər praktiki ML", "Practical ML from statistics to neural networks"),
    description: bi("Statistika və ehtimaldan başlayaraq train/test, təsnifat, reqressiya və neyron şəbəkələrə qədər ML-in əsas bloklarını öyrədən proqram.", "A programme covering the core ML building blocks, from statistics and probability to train/test, classification, regression and neural networks."),
    hours: 48, roles: ["ML mühəndisi", "Data scientist", "Model qiymətləndiricisi"] },
    subjects, programFinal);
})();
