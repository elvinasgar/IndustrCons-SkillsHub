/* ===== IndustrCons Skills Hub — yeni ixtisaslar: Astronomiya və Logika (AZ / EN) =====
   Qeyd: düzgün cavablar yazılış zamanı birinci variantdadır; aşağıdakı
   spread funksiyası onları deterministik olaraq fərqli yerlərə paylayır. */
(function () {
  const bi = (az, en) => ({ az, en });

  // Düzgün cavabı (correct=0) sabit, lakin hər sual üçün fərqli mövqeyə köçürür
  function spreadQuiz(list, seed) {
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

  /* ---------- Program 1: Astronomiya ---------- */
  const AST = [
    {
      code: "AST-101", id: "ast-101",
      title: bi("Səma və Göy Koordinatları", "The Sky and Celestial Coordinates"),
      description: bi("Göy sferini, ufüq və ekvator koordinatlarını, mövsüm və Ay fazalarının səbəbini öyrənirsiniz.",
                      "Learn the celestial sphere, horizon and equatorial coordinates, and why seasons and Moon phases happen."),
      why: bi("Ulduzları tanımaq üçün əvvəlcə səmanı necə təsvir edəcəyinizi bilməlisiniz. Bu fənn bütün müşahidənin əsasıdır.",
              "Before you can recognise stars you need a way to describe the sky. This subject is the foundation of all observation."),
      outcomes: {
        az: ["Göy sferi modelini izah etmək", "Azimut və yüksəklik ilə obyektin yerini göstərmək", "Mövsümlərin səbəbini izah etmək", "Ay fazalarını sxemlə izah etmək"],
        en: ["Explain the celestial sphere model", "Locate an object using azimuth and altitude", "Explain why seasons occur", "Explain Moon phases with a diagram"]
      },
      prerequisites: bi("Yoxdur (başlanğıc fənn)", "None (starter subject)"),
      hours: 12, difficulty: "FOUNDATION",
      skills: { az: ["Göy sferi", "Koordinat sistemləri", "Mövsüm və Ay fazası təhlili"], en: ["Celestial sphere", "Coordinate systems", "Seasons and Moon-phase analysis"] },
      applications: bi("Hər gecə müşahidə planı qurarkən, ulduz xəritəsi oxuyarkən və astronomiya klublarında təqdimat hazırlayarkən istifadə olunur.",
                       "Used when planning a night of observing, reading star charts and preparing talks for astronomy clubs."),
      resources: [
        { title: "Night Sky Network", org: "NASA", type: bi("Həvəskar astronomlar üçün proqram", "Programme for amateur astronomers"), why: bi("Müşahidə və ictimai astronomiya üzrə pulsuz materiallar verir.", "Free material on observing and public astronomy.") },
        { title: "Stellarium", org: "Stellarium (açıq mənbə)", type: bi("Pulsuz planetarium proqramı", "Free planetarium software"), why: bi("İstənilən tarix və yer üçün səmanı simulyasiya etməyə imkan verir.", "Lets you simulate the sky for any date and location.") }
      ],
      lessons: [
        { id: "ast-l1", title: bi("Göy sferi və koordinatlar", "The celestial sphere and coordinates"),
          body: bi([
            "Müşahidəçi üçün ulduzlar böyük bir sferanın daxili səthində yerləşən kimi görünür. Bu xəyali sferaya göy sferi deyilir. Ufüq müşahidəçinin ayaqları altında yerləşən dairədir, səmanın yuxarısındakı nöqtə isə zenitdir.",
            "Obyektin yerini iki bucaqla göstərmək olar: azimut (şimaldan saat əqrəbi istiqamətində ufüq üzrə bucaq) və yüksəklik (ufüqdən yuxarı bucaq). Ekvator sistemində isə sağa qalxma və meyl istifadə olunur ki, bu da ulduzun səma üzərindəki yeri sabit qalsın."
          ], [
            "For an observer, stars look as if they sit on the inside surface of a huge sphere. This imaginary sphere is the celestial sphere. The horizon is the circle beneath the observer's feet, and the point directly overhead is the zenith.",
            "An object's position can be given by two angles: azimuth (measured along the horizon clockwise from north) and altitude (angle above the horizon). The equatorial system uses right ascension and declination instead, so a star's position stays fixed over time."
          ]),
          points: bi(["Göy sferi və ufüq", "Azimut və yüksəklik", "Ekvator sistemi: sağa qalxma və meyl"], ["The celestial sphere and horizon", "Azimuth and altitude", "Equatorial system: right ascension and declination"]),
          video: bi("YouTube-da axtarın: \"celestial sphere explained azimuth altitude\"", "Search YouTube for: \"celestial sphere explained azimuth altitude\"") },
        { id: "ast-l2", title: bi("Mövsümlər və Ay fazaları", "Seasons and Moon phases"),
          body: bi([
            "Mövsümlər Yerin Günəş ətrafında hərəkəti ilə deyil, Yerin öz oxunun orbit müstəvisinə nisbətən təxminən 23.4° meyl etməsi ilə əlaqədardır. Yay yarımkürədə Günəş daha yüksəkdə, gündüzlər daha uzun olur.",
            "Ay öz işığını əks etdirir. Fazalar Ayın, Yerin və Günəşin nisbi mövqeyinə görə dəyişir: yeni ay, ilk rübü, dolunay və son rübü. Sinodik ay təxminən 29.5 gündür."
          ], [
            "Seasons are caused not by Earth's distance from the Sun, but by the tilt of Earth's axis of about 23.4° relative to its orbital plane. In summer the hemisphere tilted toward the Sun gets higher sun and longer days.",
            "The Moon reflects sunlight. Its phases depend on the relative positions of the Moon, Earth and Sun: new moon, first quarter, full moon and last quarter. The synodic month is about 29.5 days."
          ]),
          points: bi(["Yerin oxunun meyli və mövsümlər", "Ay fazalarının həndəsəsi", "Sinodik ay: ≈29.5 gün"], ["Earth's axial tilt and seasons", "The geometry of Moon phases", "Synodic month: ≈29.5 days"]),
          video: bi("YouTube-da axtarın: \"why we have seasons tilt Moon phases\"", "Search YouTube for: \"why we have seasons tilt Moon phases\"") }
      ],
      quiz: spreadQuiz([
        { q: bi("Mövsümlərin əsas səbəbi nədir?", "What is the main cause of the seasons?"),
          options: bi(["Yerin oxunun meyli (≈23.4°)", "Yerin Günəşə olan məsafəsinin dəyişməsi", "Ayın cazibə təsiri", "Günəşin fırlanma sürətinin dəyişməsi"], ["Earth's axial tilt (≈23.4°)", "Earth's changing distance from the Sun", "The Moon's gravitational pull", "Changes in the Sun's rotation speed"]),
          correct: 0, explain: bi("Yerin oxu meyllidir, buna görə hər yarımkürə ildə müxtəlif dərəcədə Günəş işığı alır.", "Earth's axis is tilted, so each hemisphere receives different amounts of sunlight during the year.") },
        { q: bi("Ay fazaları nə ilə bağlıdır?", "What determines the Moon's phases?"),
          options: bi(["Ayın, Yerin və Günəşin nisbi mövqeyi", "Yer kölgəsinin Aya düşməsi hər gecə", "Ayın atmosferi", "Günəş ləkələrinin sayı"], ["The relative positions of the Moon, Earth and Sun", "Earth's shadow falling on the Moon every night", "The Moon's atmosphere", "The number of sunspots"]),
          correct: 0, explain: bi("Ay özü işıq vermir; gördüyümüz hissə Günəş işığının əks olunan hissəsidir.", "The Moon does not produce its own light; we see the part of sunlight it reflects.") },
        { q: bi("Azimut nəyi ölçür?", "What does azimuth measure?"),
          options: bi(["Şimaldan saat əqrəbi istiqamətində ufüq üzrə bucaq", "Ufüqdən yuxarı bucaq", "Ulduzun parlaqlığı", "Məsafə"], ["The horizontal angle measured clockwise from north", "The angle above the horizon", "A star's brightness", "Distance"]),
          correct: 0, explain: bi("Azimut ufüq üzrə istiqamət bucağıdır; yüksəklik isə ayrı bir bucaqdır.", "Azimuth is the direction along the horizon; altitude is a separate angle.") },
        { q: bi("Ulduzlar niyə şərqdə doğur?", "Why do stars rise in the east?"),
          options: bi(["Yer qərbdən şərqə fırlanır və görünən göy sferi şərqdən qərbə hərəkət edir", "Ulduzlar şərqə doğru uçur", "Günəş onları qaldırır", "Şərq tərəfdə atmosfer daha sıxdır"], ["Earth rotates west to east, so the sky appears to turn east to west", "Stars fly eastward", "The Sun lifts them", "The atmosphere is denser in the east"]),
          correct: 0, explain: bi("Yerin fırlanması səbəbindən ulduzlar şərq üfüqündən yüksəlir və qərb üfüqündə batır.", "Because of Earth's rotation, stars rise above the eastern horizon and set below the western one.") }
      ], "ast-101-quiz"),
      finalTest: spreadQuiz([
        { q: bi("Ulduz gününün (sidereal day) təxmini uzunluğu nə qədərdir?", "Roughly how long is a sidereal day?"),
          options: bi(["≈23 saat 56 dəqiqə", "24 saat", "25 saat", "12 saat"], ["About 23 h 56 min", "24 hours", "25 hours", "12 hours"]),
          correct: 0, explain: bi("Ulduz günü Yerin bir dövrə fırlanmasıdır, Günəş günündən bir qədər qısadır.", "A sidereal day is one full rotation relative to the stars and is slightly shorter than a solar day.") },
        { q: bi("Kulminasiya nədir?", "What is culmination?"),
          options: bi(["Ulduzun meridianı keçərək ən yüksək nöqtəyə çatması", "Ulduzun doğması", "Ulduzun batması", "Ulduzun rənginin dəyişməsi"], ["A star crossing the meridian at its highest point", "A star rising", "A star setting", "A star changing colour"]),
          correct: 0, explain: bi("Kulminasiya ulduzun gündəlik hərəkətində ən yüksək nöqtəsidir.", "Culmination is the moment a star is highest in its daily path.") },
        { q: bi("Şimal səma qütbünə ən yaxın parlaq ulduz hansıdır?", "Which bright star lies closest to the north celestial pole?"),
          options: bi(["Polaris (Qütb ulduzu)", "Betelgeuse", "Sirius", "Vega"], ["Polaris (the North Star)", "Betelgeuse", "Sirius", "Vega"]),
          correct: 0, explain: bi("Polaris şimal səma qütbünə təxminən bir dərəcə məsafədədir.", "Polaris lies within about one degree of the north celestial pole.") },
        { q: bi("Sağa qalxma (right ascension) səma ekvatorunda nəyi ölçür?", "What does right ascension measure along the celestial equator?"),
          options: bi(["Bahar nöqtəsindən şərqə doğru bucağı", "Şimal qütbə məsafəni", "Ulduzun parlaqlığını", "Ufüqdən yüksəkliyi"], ["The angle eastward from the vernal equinox", "The distance from the north pole", "A star's brightness", "Altitude above the horizon"]),
          correct: 0, explain: bi("Sağa qalxma ekvator koordinat sisteminin uzunluq analoqudur.", "Right ascension is the longitude-like coordinate of the equatorial system.") },
        { q: bi("Sinodik ay (fazaların təkrarlanma müddəti) təxminən neçə gündür?", "Roughly how long is a synodic month (the cycle of phases)?"),
          options: bi(["≈29.5 gün", "7 gün", "365 gün", "27 saat"], ["About 29.5 days", "7 days", "365 days", "27 hours"]),
          correct: 0, explain: bi("Fazaların tam dövrü Yerin Günəş ətrafında hərəkəti də nəzərə alındıqda 29.5 gündür.", "The full phase cycle, which accounts for Earth's motion around the Sun, is about 29.5 days.") }
      ], "ast-101-final"),
      tasks: [
        { id: "ast-t1", title: bi("Tapşırıq 1 — Gecə müşahidəsi planı", "Task 1 — Night observing plan"),
          role: bi("Siz həvəskar astronom kimi gecə müşahidəsi planlaşdırırsınız.", "You are an amateur astronomer planning a night of observing."),
          scenario: bi("Bakıdan (≈40°N) bu axşam Polaris-i tapmaq və Böyük Ayı bürcünü müşahidə etmək istəyirsiniz. Hansı addımlarla başlayırsınız və hansı şərtləri yoxlayırsınız?", "From Baku (≈40°N) you want to find Polaris and observe the Big Dipper tonight. What steps will you take and which conditions will you check?"),
          instructions: bi("Böyük Ayı bürcünün qabıq ulduzlarından Polaris-ə istiqaməti izah edin və müşahidə şəraitini qeyd edin (ay işığı, buludluluq, işıq çirkliliyi).", "Explain how to follow the pointer stars of the Big Dipper to Polaris, and list the observing conditions to check (moonlight, cloud cover, light pollution)."),
          criteria: bi(["Polaris-in şimal istiqamətində olduğu qeyd olunub", "Böyük Ayı ilə Polaris-ə istiqamət izah olunub", "Müşahidə şərtləri (ay, bulud, işıq çirkliliyi) nəzərə alınıb"], ["Polaris is identified as lying in the north", "The pointer-star method is explained", "Observing conditions (moon, clouds, light pollution) are considered"]),
          format: bi("Mətn cavabı", "Written answer"), time: bi("30 dəqiqə", "30 minutes") },
        { id: "ast-t2", title: bi("Tapşırıq 2 — Ay fazası gündəliyi", "Task 2 — Moon-phase log"),
          role: bi("Siz bir ay boyu Ayın fazasını qeyd edən müşahidəçisiniz.", "You are an observer recording the Moon's phase over one month."),
          scenario: bi("Qeydlərə görə 1-ci gün yeni ay idi. Təxminən 15-ci gün ətrafında Ayın hansı fazasını görəcəksiniz və niyə?", "Your log shows new moon on day 1. Around day 15, which phase will you see and why?"),
          instructions: bi("Günəş–Ay–Yer həndəsəsini izah edin və qeyd sisteminin (tarix, faza, saat) necə olacağını təklif edin.", "Explain the Sun–Moon–Earth geometry and propose a logging format (date, phase, time)."),
          criteria: bi(["Həndəsə düzgündür: Ay Yerin ətrafında, Günəşdən işıq alır", "15-ci gün ətrafında dolunay gözlənilir", "Qeyd sistemi (tarix, faza, saat) təklif olunub"], ["The geometry is correct: the Moon orbits Earth and is lit by the Sun", "A full moon is expected around day 15", "A logging format (date, phase, time) is proposed"]),
          format: bi("Mətn cavabı", "Written answer"), time: bi("25 dəqiqə", "25 minutes") }
      ],
      stub: false
    },
    {
      code: "AST-102", id: "ast-102",
      title: bi("Ulduzların Həyatı", "The Life of Stars"),
      description: bi("Ulduzların rəngi, temperaturu, HR diaqramı və doğulmasından ölümünə qədər ömür dövrünü öyrənirsiniz.",
                      "Study star colour and temperature, the Hertzsprung–Russell diagram and the full life cycle from birth to death."),
      why: bi("Gecə səmasında gördüyünüz hər işıq nöqtəsi ulduzun bir mərhələsidir. Bu fənn onları fərqləndirməyə imkan verir.",
              "Every point of light in the night sky is a star at some stage of its life. This subject lets you tell them apart."),
      outcomes: {
        az: ["Spektral sinifləri sıralamaq", "HR diaqramını oxumaq", "Ulduzun ömür dövrünü izah etmək", "Kütlə ilə ömür arasındakı əlaqəni izah etmək"],
        en: ["Order the spectral classes", "Read a Hertzsprung–Russell diagram", "Describe a star's life cycle", "Explain the link between mass and lifetime"]
      },
      prerequisites: bi("Səma və Göy Koordinatları", "The Sky and Celestial Coordinates"),
      hours: 12, difficulty: "FOUNDATION",
      skills: { az: ["Spektral təsnifat", "HR diaqramı", "Ulduz təkamülü"], en: ["Spectral classification", "HR diagrams", "Stellar evolution"] },
      applications: bi("Müşahidə zamanı ulduzların rəngini təsnif etmək, populyar elmi məqalələri başa düşmək və astronomiya təqdimatları hazırlamaq üçün lazımdır.",
                       "Needed to classify stars by colour during observing, understand popular science articles and prepare astronomy talks."),
      resources: [
        { title: "Astronomy: A Beginner's Guide to the Universe", org: "Eric Chaisson, Steve McMillan — Pearson", type: bi("Kitab", "Book"), why: bi("Yeni başlayanlar üçün aydın izahlarla astronomiya dərsliyidir.", "A clear introductory astronomy textbook for beginners.") },
        { title: "Imagine the Universe — Stellar Evolution", org: "NASA", type: bi("Onlayn resurs", "Online resource"), why: bi("Ulduz təkamülünü sadə dildə və şəkillərlə göstərir.", "Explains stellar evolution simply, with images.") }
      ],
      lessons: [
        { id: "ast2-l1", title: bi("Ulduzların rəngi və temperaturu", "Star colour and temperature"),
          body: bi([
            "Ulduzun rəngi onun səth temperaturu ilə bağlıdır. Qırmızı ulduzlar daha soyuq (təxminən 3000 K), mavi-ağ ulduzlar isə çox isti (10000–30000 K-dən yuxarı) olur. Rəng dəyişikliyi bu səbəbdən baş verir.",
            "Spektral siniflər O, B, A, F, G, K, M hərfləri ilə işarələnir və ən isti sinifdən ən soyuğa doğru sıralanır. Günəş G sinifinə aiddir (≈5800 K). Əzbər üçün çox istifadə olunan cümlə: \"Oh Be A Fine Girl/Guy, Kiss Me\"."
          ], [
            "A star's colour is tied to its surface temperature. Red stars are cooler (around 3000 K), while blue-white stars are very hot (above 10,000–30,000 K). This is why colours differ.",
            "Spectral classes O, B, A, F, G, K, M run from the hottest to the coolest. The Sun is a G-class star (≈5800 K). A common mnemonic is \"Oh Be A Fine Girl/Guy, Kiss Me\"."
          ]),
          points: bi(["Rəng və temperatur əlaqəsi", "Spektral siniflər: O B A F G K M", "Günəşin sinfi: G"], ["The link between colour and temperature", "Spectral classes: O B A F G K M", "The Sun's class: G"]),
          video: bi("YouTube-da axtarın: \"star colors temperature spectral classes\"", "Search YouTube for: \"star colors temperature spectral classes\"") },
        { id: "ast2-l2", title: bi("Ulduzun ömür dövrü", "A star's life cycle"),
          body: bi([
            "Ulduz qaz və toz buludunda (dəyişkən ərazidə) doğulur, sonra əsas ardıcıllıqda (main sequence) nüvədə hidrogenin heliuma çevrilməsi ilə enerji alır. Günəş bu mərhələdədir və təxminən 10 milyard il orada qalacaq.",
            "Hidrogen tükəndikdə ulduz genişlənərək qırmızı nəhəng olur. Kiçik ulduz sonda ağ cırtdana çevrilir; çox kütləli ulduz isə supernova kimi partlayır və nəticədə neytron ulduzu və ya qara dəlik qala bilər."
          ], [
            "A star forms in a cloud of gas and dust, then spends most of its life on the main sequence, generating energy by fusing hydrogen into helium in its core. The Sun is in this phase and will remain there for about 10 billion years.",
            "When hydrogen runs out the star expands into a red giant. A low-mass star ends as a white dwarf; a very massive star explodes as a supernova and may leave a neutron star or a black hole."
          ]),
          points: bi(["Əsas ardıcıllıq və nüvə reaksiyası", "Qırmızı nəhəng mərhələsi", "Ağ cırtdan, supernova, neytron ulduzu, qara dəlik"], ["The main sequence and core fusion", "The red giant phase", "White dwarfs, supernovae, neutron stars, black holes"]),
          video: bi("YouTube-da axtarın: \"life cycle of a star explained\"", "Search YouTube for: \"life cycle of a star explained\"") }
      ],
      quiz: spreadQuiz([
        { q: bi("Ən isti ulduz sinfi hansıdır?", "Which spectral class is the hottest?"),
          options: bi(["O", "G", "M", "K"], ["O", "G", "M", "K"]), correct: 0,
          explain: bi("O sinfi ən isti, M sinfi isə ən soyuq ulduzlardır.", "O is the hottest class; M is the coolest.") },
        { q: bi("Günəş hansı spektral sinfə aiddir?", "Which spectral class does the Sun belong to?"),
          options: bi(["G", "O", "M", "B"], ["G", "O", "M", "B"]), correct: 0,
          explain: bi("Günəşin səth temperaturu təxminən 5800 K-dir və bu G sinfinə uyğundur.", "The Sun's surface temperature is about 5800 K, which matches class G.") },
        { q: bi("Ulduzun enerjisinin əsas mənbəyi nədir?", "What is the main energy source of a star?"),
          options: bi(["Nüvədə hidrogenin heliuma çevrilməsi", "Kimyəvi yanma", "Radioaktiv parçalanma", "Ulduzun sürətli sıxılması"], ["Hydrogen fusing into helium in the core", "Chemical burning", "Radioactive decay", "Rapid contraction of the star"]),
          correct: 0, explain: bi("Nüvə sintezi ulduzların uzunmüddətli enerji mənbəyidir.", "Nuclear fusion is a star's long-term energy source.") },
        { q: bi("Qırmızı nəhəng nə vaxt yaranır?", "When does a red giant form?"),
          options: bi(["Nüvədə hidrogen tükəndikdə ulduz genişlənəndə", "Ulduz təzə doğulanda", "Ulduz neytron ulduzuna çevriləndə", "Ulduz planetə çevriləndə"], ["When core hydrogen runs out and the star expands", "When the star is newly born", "When it becomes a neutron star", "When it turns into a planet"]),
          correct: 0, explain: bi("Hidrogen tükəndikdən sonra ulduzun xarici təbəqələri genişlənir və soyuyur.", "After hydrogen runs out, the outer layers expand and cool.") }
      ], "ast-102-quiz"),
      finalTest: spreadQuiz([
        { q: bi("HR diaqramında ulduzların əksəriyyəti harada yerləşir?", "Where are most stars on an HR diagram?"),
          options: bi(["Əsas ardıcıllıq (main sequence) zolağında", "Ağ cırtdan zonasında", "Diaqramın kənarında", "Yalnız qırmızı nəhənglərdə"], ["On the main sequence band", "In the white dwarf region", "At the edges of the diagram", "Only among red giants"]),
          correct: 0, explain: bi("Ulduzların böyük hissəsi ömrünün çox hissəsini əsas ardıcıllıqda keçirir.", "Most stars spend most of their lives on the main sequence.") },
        { q: bi("Ağ cırtdan nədir?", "What is a white dwarf?"),
          options: bi(["Orta kütləli ulduzun nüvəsinin qalığı", "Yeni doğulmuş ulduz", "Neytron ulduzu", "Qara dəlik"], ["The leftover core of a low- to medium-mass star", "A newborn star", "A neutron star", "A black hole"]),
          correct: 0, explain: bi("Kiçik və orta kütləli ulduzlar ömürlərinin sonunda belə qalıq buraxır.", "Low- and medium-mass stars leave this kind of remnant at the end of their lives.") },
        { q: bi("Supernova hansı ulduzlarla bağlıdır?", "Supernovae are associated with which stars?"),
          options: bi(["Çox kütləli ulduzların partlaması", "Günəş tipli ulduzlar", "Planetlər", "Peyklər"], ["Explosions of very massive stars", "Sun-like stars", "Planets", "Moons"]),
          correct: 0, explain: bi("Çox kütləli ulduzlar ömrünün sonunda güclü partlayış keçirir.", "Very massive stars end in powerful explosions.") },
        { q: bi("Ulduzun kütləsi onun ömrünə necə təsir edir?", "How does a star's mass affect its lifetime?"),
          options: bi(["Kütlə artdıqca ömür qısalır", "Kütlə artdıqca ömür uzanır", "Heç bir təsir yoxdur", "Yalnız rənginə təsir edir"], ["Greater mass means a shorter life", "Greater mass means a longer life", "No effect", "It only affects colour"]),
          correct: 0, explain: bi("Çox kütləli ulduzlar yanacağını çox sürətlə yandırır və daha tez tükənir.", "Massive stars burn fuel much faster and run out sooner.") },
        { q: bi("Qırmızı ulduzlar niyə qırmızıdır?", "Why do red stars look red?"),
          options: bi(["Səth temperaturu aşağı olduğu üçün", "Qırmızı işıq buraxdığı üçün", "Qazla örtüldüyü üçün", "Dəyişkən ulduz olduğu üçün"], ["Their surface temperature is lower", "They emit only red light", "They are covered in gas", "They are variable stars"]),
          correct: 0, explain: bi("Soyuq səth daha çox qırmızı və infraqırmızı şüa buraxır.", "A cooler surface emits more red and infrared light.") }
      ], "ast-102-final"),
      tasks: [
        { id: "ast2-t1", title: bi("Tapşırıq 1 — Ulduz kataloqu", "Task 1 — Star catalogue"),
          role: bi("Siz astronomiya klubunda kataloq köməkçisisiniz.", "You are a catalogue assistant at an astronomy club."),
          scenario: bi("Üç ulduzun səth temperaturu verilib: A — 3000 K, B — 5800 K, C — 25000 K. Hər birini spektral sinifə görə təsnif edin və hansının ən mavi-ağ göründüyünü izah edin.", "Three stars have surface temperatures of: A — 3000 K, B — 5800 K, C — 25000 K. Classify each by spectral class and explain which looks bluest-white."),
          instructions: bi("Temperatur və rəng arasındakı əlaqəni izah edin.", "Explain the relationship between temperature and colour."),
          criteria: bi(["A — M sinfi (qırmızı)", "B — G sinfi (Günəşə oxşar)", "C — B sinfi (mavi-ağ) və səbəbi izah olunub"], ["A — class M (red)", "B — class G (Sun-like)", "C — class B (blue-white), with the reason explained"]),
          format: bi("Mətn cavabı", "Written answer"), time: bi("30 dəqiqə", "30 minutes") },
        { id: "ast2-t2", title: bi("Tapşırıq 2 — Ömür müqayisəsi", "Task 2 — Lifetime comparison"),
          role: bi("Siz təqdimat üçün məlumat hazırlayırsınız.", "You are preparing material for a presentation."),
          scenario: bi("Günəş tipli ulduz ilə 20 Günəş kütləli ulduzun ömrünü müqayisə edin. Hansı daha uzun yaşayır və niyə?", "Compare the lifetimes of a Sun-like star and a star of 20 solar masses. Which lives longer and why?"),
          instructions: bi("Yanacaq sərfi ilə kütlə arasındakı əlaqəni qeyd edin və hər ulduzun son mərhələsini yazın.", "Describe the link between fuel consumption and mass, and state the final stage of each star."),
          criteria: bi(["Çox kütləli ulduzun ömrünün qısa olduğu izah olunub", "Yanacaq sərfi və kütlə əlaqəsi göstərilib", "Hər ulduzun son mərhələsi yazılıb"], ["The shorter life of the massive star is explained", "The link between fuel use and mass is shown", "Each star's final stage is stated"]),
          format: bi("Mətn cavabı", "Written answer"), time: bi("25 dəqiqə", "25 minutes") }
      ],
      stub: false
    },
    {
      code: "AST-103", id: "ast-103",
      title: bi("Günəş Sistemi", "The Solar System"),
      description: bi("Keplerin qanunları, daxili və xarici planetlər, asteroid və Kuiper qurşaqları ilə Günəş sistemini tanıyırsınız.",
                      "Get to know the Solar System through Kepler's laws, inner and outer planets, and the asteroid and Kuiper belts."),
      why: bi("Günəş sistemi bizim ev ünvanımızdır. Orbitləri və planetlər arasındakı fərqləri anlamaq hər müşahidənin kontekstini verir.",
              "The Solar System is our cosmic neighbourhood. Understanding orbits and planetary differences gives context to every observation."),
      outcomes: {
        az: ["Keplerin qanunlarını izah etmək", "Qaya və qaz planetlərini fərqləndirmək", "Orbit periodunu hesablamaq", "Planet statusunun necə müəyyənləşdiyini izah etmək"],
        en: ["Explain Kepler's laws", "Distinguish rocky and gas planets", "Calculate an orbital period", "Explain how planet status is defined"]
      },
      prerequisites: bi("Səma və Göy Koordinatları", "The Sky and Celestial Coordinates"),
      hours: 12, difficulty: "FOUNDATION",
      skills: { az: ["Orbit mexanikasına giriş", "Planetlərin müqayisəsi", "Elmi cədvəl hazırlama"], en: ["Introductory orbital mechanics", "Planetary comparison", "Scientific tabulation"] },
      applications: bi("Planet müşahidəsi, kosmik missiyaların xəbərlərini başa düşmək və astronomiya dərnəklərində təqdimat hazırlamaq üçün.",
                       "For planet observing, understanding space mission news and preparing club presentations."),
      resources: [
        { title: "Solar System Exploration", org: "NASA Science", type: bi("Onlayn resurs", "Online resource"), why: bi("Hər planet və peyk üçün etibarlı, güncəl məlumat verir.", "Reliable, up-to-date information on each planet and moon.") },
        { title: "Resolution B5 — Definition of a planet (2006)", org: "International Astronomical Union (IAU)", type: bi("Rəsmi qərar", "Official resolution"), why: bi("Planet, cırtdan planet və kiçik cisim anlayışlarının rəsmi tərifidir.", "The official definition of planet, dwarf planet and small body.") }
      ],
      lessons: [
        { id: "ast3-l1", title: bi("Keplerin qanunları və orbitlər", "Kepler's laws and orbits"),
          body: bi([
            "Keplerin I qanununa görə planetlər Günəşi fokuslardan birində saxlayan ellips orbitlər üzrə hərəkət edir. Ellipsin formasını eksentrisitet (e) təyin edir: e = 0 dairəyə, e yaxın 1 olduqda isə çox uzunsov ellipsə uyğundur.",
            "Keplerin III qanunu, T² ∝ a³, orbit periodu (T) ilə orbitin yarımoxu (a) arasında əlaqə qurur. Yer üçün a = 1 AU və T = 1 il olduğundan, başqa planetin periodunu bu düsturla tapmaq olar."
          ], [
            "Kepler's first law states that planets move in ellipses with the Sun at one focus. The eccentricity (e) sets the shape: e = 0 is a circle, and values near 1 are very elongated.",
            "Kepler's third law, T² ∝ a³, links the orbital period (T) to the semi-major axis (a). For Earth, a = 1 AU and T = 1 year, so you can find any planet's period from this relation."
          ]),
          points: bi(["Ellips orbitlər və eksentrisitet", "Keplerin III qanunu: T² ∝ a³", "AU və orbit periodu hesablaması"], ["Elliptical orbits and eccentricity", "Kepler's third law: T² ∝ a³", "Calculating AU and orbital periods"]),
          video: bi("YouTube-da axtarın: \"Kepler's laws explained simply\"", "Search YouTube for: \"Kepler's laws explained simply\"") },
        { id: "ast3-l2", title: bi("Daxili və xarici planetlər", "Inner and outer planets"),
          body: bi([
            "Daxili (qaya) planetlər — Merkuri, Venera, Yer və Mars — bərk səthə və nisbətən kiçik ölçüyə malikdir. Xarici planetlər — Yupiter, Saturn, Uran və Neptun — əsasən hidrogen və heliumdan ibarət qaz və ya buz gövdəlidir.",
            "Mars ilə Yupiter arasında asteroid qurşağı, Neptundan kənarda isə buzlu cisimlərdən ibarət Kuiper qurşağı yerləşir. 2006-cı ildə IAU Plutonu cırtdan planet elan etdi, çünki orbitini təmizləməmişdir."
          ], [
            "The inner (rocky) planets — Mercury, Venus, Earth and Mars — have solid surfaces and are relatively small. The outer planets — Jupiter, Saturn, Uranus and Neptune — are mainly made of hydrogen and helium (gas giants) or of ice (ice giants).",
            "The asteroid belt lies between Mars and Jupiter, and the Kuiper belt of icy bodies lies beyond Neptune. In 2006 the IAU reclassified Pluto as a dwarf planet because it has not cleared its orbital neighbourhood."
          ]),
          points: bi(["Qaya və qaz/buz planetləri", "Asteroid və Kuiper qurşaqları", "Planet tərifi (2006, IAU)"], ["Rocky and gas/ice planets", "The asteroid and Kuiper belts", "The planet definition (2006, IAU)"]),
          video: bi("YouTube-da axtarın: \"inner and outer planets differences\"", "Search YouTube for: \"inner and outer planets differences\"") }
      ],
      quiz: spreadQuiz([
        { q: bi("Keplerin I qanununa görə planetlər hansı orbitdə hərəkət edir?", "According to Kepler's first law, what shape are planetary orbits?"),
          options: bi(["Ellips — Günəş fokuslardan birindədir", "Dairə", "Düz xətt", "Parabola"], ["An ellipse with the Sun at a focus", "A circle", "A straight line", "A parabola"]),
          correct: 0, explain: bi("Orbitlər ellipsdir, Günəş isə onun fokuslarından birində yerləşir.", "Orbits are ellipses with the Sun at one focus.") },
        { q: bi("Daxili (qaya) planetlər hansılardır?", "Which planets are the inner rocky planets?"),
          options: bi(["Merkuri, Venera, Yer, Mars", "Yupiter, Saturn", "Uran, Neptun", "Plutonla birlikdə hamısı"], ["Mercury, Venus, Earth, Mars", "Jupiter, Saturn", "Uranus, Neptune", "All of them including Pluto"]),
          correct: 0, explain: bi("Bu dörd planetin bərk səthi var və Günəşə ən yaxın planetlərdir.", "These four have solid surfaces and are the closest to the Sun.") },
        { q: bi("Pluton niyə cırtdan planet elan olundu?", "Why was Pluto reclassified as a dwarf planet?"),
          options: bi(["Orbitini təmizləməyib (2006, IAU)", "Kütləsi artdı", "Günəşdən uzaqlaşdı", "Peyki tapıldı"], ["It has not cleared its orbital neighbourhood (2006, IAU)", "Its mass increased", "It moved away from the Sun", "A moon was discovered"]),
          correct: 0, explain: bi("Planet tərifinin üçüncü şərti orbitin təmizlənməsidir; Pluton bu şərti ödəmir.", "The third criterion of the planet definition is clearing the orbit; Pluto does not meet it.") },
        { q: bi("Asteroid qurşağı harada yerləşir?", "Where is the asteroid belt?"),
          options: bi(["Mars və Yupiter arasında", "Yer və Venera arasında", "Neptundan kənarda", "Günəşin səthində"], ["Between Mars and Jupiter", "Between Earth and Venus", "Beyond Neptune", "On the Sun's surface"]),
          correct: 0, explain: bi("Asteroidlərin əksəriyyəti Mars ilə Yupiter orbitləri arasında qruplaşır.", "Most asteroids cluster between the orbits of Mars and Jupiter.") }
      ], "ast-103-quiz"),
      finalTest: spreadQuiz([
        { q: bi("Keplerin III qanunu nəyi əlaqələndirir?", "What does Kepler's third law relate?"),
          options: bi(["Orbit periodunun kvadratı ilə orbit yarımoxunun kubu (T² ∝ a³)", "Kütlə və temperatur", "Rəng və parlaqlıq", "Sürət və işıq"], ["The square of the orbital period and the cube of the semi-major axis (T² ∝ a³)", "Mass and temperature", "Colour and brightness", "Speed and light"]),
          correct: 0, explain: bi("T² ∝ a³ düsturu orbit periodu ilə məsafə arasındakı əlaqəni verir.", "T² ∝ a³ gives the relationship between orbital period and distance.") },
        { q: bi("Yupiterin əsas xüsusiyyəti nədir?", "What is the defining feature of Jupiter?"),
          options: bi(["Ən böyük planetdir və əsasən hidrogen–heliumdan ibarətdir", "Ən kiçik planetdir", "Qaya planetdir", "Atmosferi yoxdur"], ["It is the largest planet and mostly hydrogen and helium", "It is the smallest planet", "It is a rocky planet", "It has no atmosphere"]),
          correct: 0, explain: bi("Yupiter Günəş sistemindəki ən böyük planetdir və qaz gövdəlidir.", "Jupiter is the largest planet and is a gas giant.") },
        { q: bi("Kuiper qurşağı nədir?", "What is the Kuiper belt?"),
          options: bi(["Neptundan kənarda buzlu cisimlər qurşağı", "Günəşin halqası", "Ayın orbiti", "Marsın peykləri"], ["A belt of icy bodies beyond Neptune", "A ring around the Sun", "The Moon's orbit", "Mars's moons"]),
          correct: 0, explain: bi("Kuiper qurşağı Neptun orbitindən kənarda yerləşən buzlu cisimlərin bölgəsidir.", "The Kuiper belt is the region of icy bodies beyond Neptune's orbit.") },
        { q: bi("Qaya planetlərin ümumi xüsusiyyəti nədir?", "What do the rocky planets have in common?"),
          options: bi(["Bərk səth və nisbətən kiçik ölçü", "Qalın hidrogen atmosferi", "Halqaların olması", "Çox sürətli fırlanma"], ["A solid surface and relatively small size", "A thick hydrogen atmosphere", "Rings", "Very fast rotation"]),
          correct: 0, explain: bi("Qaya planetlər bərk səthli və kiçikdir; qaz planetləri isə əksinə.", "Rocky planets are small with solid surfaces; gas giants are the opposite.") },
        { q: bi("Venera Merkuridən uzaqda olmasına baxmayaraq niyə daha istidir?", "Why is Venus hotter than Mercury despite being farther from the Sun?"),
          options: bi(["Qalın CO₂ atmosferi güclü istixana effekti yaradır", "Daha çox qaz buraxır", "Ulduzdur", "Daha sürətli fırlanır"], ["Its thick CO₂ atmosphere creates a strong greenhouse effect", "It emits more gas", "It is a star", "It spins faster"]),
          correct: 0, explain: bi("Venera atmosferi istiliyi tutur və səthi yüksək temperaturda saxlayır.", "Venus's atmosphere traps heat and keeps its surface very hot.") }
      ], "ast-103-final"),
      tasks: [
        { id: "ast3-t1", title: bi("Tapşırıq 1 — Orbit periodu", "Task 1 — Orbital period"),
          role: bi("Siz planetar tədqiqat qrupunda analitiksiniz.", "You are an analyst in a planetary research group."),
          scenario: bi("Hipotetik planetin Günəşə orta məsafəsi 4 AU-dur. Keplerin III qanununa görə orbit periodu təxminən neçə ildir? (Yer üçün a = 1 AU, T = 1 il)", "A hypothetical planet orbits the Sun at an average distance of 4 AU. Using Kepler's third law, what is its orbital period in years? (For Earth, a = 1 AU, T = 1 year)"),
          instructions: bi("T² = a³ düsturunu yazın, hesablayın və nəticənin məntiqli olduğunu yoxlayın.", "Write T² = a³, solve it, and check that your result is reasonable."),
          criteria: bi(["Düstur düzgün yazılıb (T² = a³)", "Nəticə ≈ 8 il", "Nəticənin məntiqi yoxlanılıb (Yerdən uzaq planet daha uzun dövrə malikdir)"], ["The formula is written correctly (T² = a³)", "The result is ≈ 8 years", "The result is sanity-checked (a planet farther out has a longer period)"]),
          format: bi("Mətn cavabı", "Written answer"), time: bi("25 dəqiqə", "25 minutes") },
        { id: "ast3-t2", title: bi("Tapşırıq 2 — Planet müqayisə cədvəli", "Task 2 — Planet comparison table"),
          role: bi("Siz astronomiya dərnəyi üçün məlumat hazırlayırsınız.", "You are preparing material for an astronomy club."),
          scenario: bi("Yer, Mars və Yupiteri dörd parametrə görə müqayisə edən cədvəl hazırlayın: planet tipi, təqribi ölçü nisbəti, atmosfer, Günəşə orta məsafə (AU).", "Build a table comparing Earth, Mars and Jupiter on four parameters: planet type, approximate relative size, atmosphere and mean distance from the Sun (AU)."),
          instructions: bi("Təqribi rəqəmləri yazın və mənbə göstərin.", "Write approximate values and state your sources."),
          criteria: bi(["Cədvəl 3 planeti və 4 parametri əhatə edir", "Rəqəmlər təqribi göstərilib və mənbə var", "Hər sətir üçün qısa şərh var"], ["The table covers 3 planets and 4 parameters", "Values are approximate and sourced", "Each row has a short comment"]),
          format: bi("Cədvəl + qısa şərh", "Table + short commentary"), time: bi("40 dəqiqə", "40 minutes") }
      ],
      stub: false
    },
    {
      code: "AST-104", id: "ast-104",
      title: bi("Müşahidə və Teleskoplar", "Observing and Telescopes"),
      description: bi("Teleskop seçimi, işıq çirkliliyi, müşahidə jurnalı və kosmik teleskopların rolunu öyrənirsiniz.",
                      "Learn how to choose a telescope, deal with light pollution, keep an observing log and understand the role of space telescopes."),
      why: bi("Ulduzları özünüz görmək ən güclü öyrənmə təcrübəsidir. Düzgün alətlə və düzgün şəraitdə müşahidə bu təcrübəni mümkün edir.",
              "Seeing stars for yourself is the strongest way to learn. The right instrument and conditions make that possible."),
      outcomes: {
        az: ["Teleskop seçmək üçün əsas parametrləri bilmək", "Bortle şkalası ilə şəraiti qiymətləndirmək", "Müşahidə jurnalı aparmaq", "Kosmik və yer teleskoplarını müqayisə etmək"],
        en: ["Know the key telescope parameters", "Assess conditions with the Bortle scale", "Keep an observing log", "Compare space and ground telescopes"]
      },
      prerequisites: bi("Ulduzların Həyatı və ya Səma və Göy Koordinatları", "The Life of Stars or The Sky and Celestial Coordinates"),
      hours: 12, difficulty: "FOUNDATION",
      skills: { az: ["Teleskop seçimi", "Müşahidə planlaşdırma", "Qeyd aparma"], en: ["Telescope selection", "Observing planning", "Record keeping"] },
      applications: bi("Şəxsi müşahidə, ailə üçün teleskop seçimi və astronomiya klubunda gecə müşahidəsi təşkil etmək üçün.",
                       "For personal observing, advising family on telescope purchases and running club observing nights."),
      resources: [
        { title: "Beginner's guide to telescopes", org: "Sky & Telescope", type: bi("Jurnal məqaləsi və bələdçi", "Magazine article and guide"), why: bi("Həvəskarlar üçün teleskop tipləri və seçim meyarları haqqında praktiki izahdır.", "A practical explanation of telescope types and selection criteria for amateurs.") },
        { title: "Bortle Dark-Sky Scale", org: "John E. Bortle — Sky & Telescope (2001)", type: bi("Elmi şkala", "Scientific scale"), why: bi("Səmanın qaranlıq dərəcəsini qiymətləndirmək üçün standart şkaladır.", "The standard scale for rating how dark the sky is.") }
      ],
      lessons: [
        { id: "ast4-l1", title: bi("Teleskop necə seçilir", "How to choose a telescope"),
          body: bi([
            "Teleskopun ən vacib parametri diametrdir (aperture), çünki işıq toplama gücünü o təyin edir. Böyütmə isə obyektiv fokusunun okulyar fokusuna nisbətidir; böyük böyütmə tək başına keyfiyyət demək deyil.",
            "Refraktor (linzalı) teleskop Ay və ikiqat ulduzlar üçün yaxşıdır, lakin böyük diametrdə bahadır. Reflektor (güzgülü) teleskop eyni qiymətə daha böyük diametr verir, amma baxım tələb edir. Maksutov tipi isə kompakt və Ay/planetlər üçün əlverişlidir."
          ], [
            "The most important telescope parameter is aperture, since it determines light-gathering power. Magnification is the objective focal length divided by the eyepiece focal length; high magnification alone does not mean good quality.",
            "A refractor (lens) is good for the Moon and double stars but gets expensive at large apertures. A reflector (mirror) gives more aperture for the money but needs maintenance. A Maksutov is compact and suits the Moon and planets well."
          ]),
          points: bi(["Diametr: işıq toplama gücü", "Böyütmə nisbəti (fokus)", "Refraktor, reflektor və Maksutov fərqləri"], ["Aperture: light-gathering power", "Magnification ratio (focal lengths)", "Differences between refractor, reflector and Maksutov"]),
          video: bi("YouTube-da axtarın: \"how to choose your first telescope\"", "Search YouTube for: \"how to choose your first telescope\"") },
        { id: "ast4-l2", title: bi("İşıq çirkliliyi və müşahidə jurnalı", "Light pollution and the observing log"),
          body: bi([
            "İşıq çirkliliyi zəif ulduzları gizlədir. Bortle şkalası 1-dən (çox qaranlıq səma) 9-a qədərdir (şəhər mərkəzi). Şəhərdə yaşayırsınızsa, Ay və parlaq planetləri və ikiqat ulduzları müşahidə etmək daha məntiqlidir.",
            "Müşahidə jurnalı tarix, saat, hava, Bortle dərəcəsi, teleskop, obyekt və qeydlər saxlayır. Bu, nəticələri müqayisə etməyə və öz gedişatınızı görməyə imkan verir."
          ], [
            "Light pollution hides faint stars. The Bortle scale runs from 1 (very dark skies) to 9 (inner city). If you live in a city, the Moon, bright planets and double stars are the most rewarding targets.",
            "An observing log records date, time, weather, Bortle class, telescope, target and notes. It lets you compare results and track your own progress."
          ]),
          points: bi(["Bortle şkalası (1–9)", "Şəhər və dağ səması", "Müşahidə jurnalının elementləri"], ["The Bortle scale (1–9)", "City vs. dark-sky observing", "Elements of an observing log"]),
          video: bi("YouTube-da axtarın: \"Bortle scale light pollution explained\"", "Search YouTube for: \"Bortle scale light pollution explained\"") }
      ],
      quiz: spreadQuiz([
        { q: bi("Teleskopda ən vacib parametr hansıdır?", "Which is the most important telescope parameter?"),
          options: bi(["Diametr (işıq toplama gücü)", "Böyütmə", "Rəng", "Qiymət"], ["Aperture (light-gathering power)", "Magnification", "Colour", "Price"]),
          correct: 0, explain: bi("Diametr daha çox işıq toplayır, zəif obyektlər də görünür.", "Larger aperture gathers more light, so fainter objects become visible.") },
        { q: bi("Böyütmə necə hesablanır?", "How is magnification calculated?"),
          options: bi(["Obyektiv fokusu ÷ okulyar fokusu", "Okulyar ÷ obyektiv", "Diametr × 2", "Fokus × diametr"], ["Objective focal length ÷ eyepiece focal length", "Eyepiece ÷ objective", "Aperture × 2", "Focal length × aperture"]),
          correct: 0, explain: bi("Böyütmə obyektiv və okulyar fokuslarının nisbətidir.", "Magnification is the ratio of the objective and eyepiece focal lengths.") },
        { q: bi("Bortle şkalası nəyi ölçür?", "What does the Bortle scale measure?"),
          options: bi(["Səmanın qaranlıq dərəcəsini (işıq çirkliliyi)", "Teleskopun ağırlığını", "Ulduzların sayını", "Temperaturu"], ["How dark the sky is (light pollution)", "A telescope's weight", "The number of stars", "Temperature"]),
          correct: 0, explain: bi("1 ən qaranlıq, 9 ən çox işıqlı səmaya uyğundur.", "1 is the darkest sky and 9 the brightest.") },
        { q: bi("Kosmik teleskop Yer atmosferindən niyə üstündür?", "Why are space telescopes better than ground-based ones in some ways?"),
          options: bi(["Atmosfer ulduz işığını təhrif edir və bəzi dalğaları udur", "Daha ucuzdur", "Daha böyükdür", "Gecə işləyir"], ["The atmosphere distorts starlight and absorbs some wavelengths", "They are cheaper", "They are larger", "They work at night"]),
          correct: 0, explain: bi("Kosmosda atmosfer təhrifi və udulma olmadığı üçün daha aydın görüntü verir.", "Without an atmosphere, space telescopes avoid distortion and absorption.") }
      ], "ast-104-quiz"),
      finalTest: spreadQuiz([
        { q: bi("Kiçik diametrli teleskopla ən yaxşı nə müşahidə olunur?", "What is best observed with a small telescope?"),
          options: bi(["Ay, ikiqat ulduzlar, parlaq planetlər", "Ən zəif qalaktikalar", "Qara dəliklər", "Neytron ulduzları"], ["The Moon, double stars, bright planets", "The faintest galaxies", "Black holes", "Neutron stars"]),
          correct: 0, explain: bi("Bu obyektlər parlaqdır və kiçik diametrdə də aydın görünür.", "These targets are bright and show clearly even with small apertures.") },
        { q: bi("Xromatik aberasiya hansı teleskop tipində daha çoxdur?", "In which telescope type is chromatic aberration more pronounced?"),
          options: bi(["Refraktor (linzalı)", "Reflektor (güzgülü)", "Hər ikisində eyni", "Radioteleskop"], ["Refractor (lens-based)", "Reflector (mirror-based)", "Equal in both", "Radio telescope"]),
          correct: 0, explain: bi("Linzalar fərqli rəngləri fərqli sındırır; güzgülər isə bu problemi yaratmır.", "Lenses bend different colours differently; mirrors do not have this problem.") },
        { q: bi("Müşahidə jurnalı nə üçün aparılır?", "Why keep an observing log?"),
          options: bi(["Nəticələri izləmək və təkmilləşmək üçün", "Vergi üçün", "Qiymət müqayisəsi üçün", "Heç bir səbəb yoxdur"], ["To track results and improve over time", "For tax purposes", "To compare prices", "There is no reason"]),
          correct: 0, explain: bi("Jurnal sizə şəraitin və öz bacarığınızın dəyişməsini görməyə kömək edir.", "A log helps you see how conditions and your skills change over time.") },
        { q: bi("Hubble hansı tip teleskopdur?", "What type of telescope is Hubble?"),
          options: bi(["Kosmik optik və ultrabənövşəyi teleskop", "Radioteleskop", "Günəş teleskopu", "Yerüstü su altı teleskop"], ["A space-based optical and ultraviolet telescope", "A radio telescope", "A solar telescope", "An underwater telescope"]),
          correct: 0, explain: bi("Hubble 1990-cı ildən Yer orbitində işləyən kosmik teleskopdur.", "Hubble has operated in Earth orbit since 1990 as a space telescope.") },
        { q: bi("James Webb (JWST) əsasən hansı dalğa diapazonunda müşahidə edir?", "In which wavelength range does JWST mainly observe?"),
          options: bi(["İnfraqırmızı", "Rentgen", "Radio", "Qamma"], ["Infrared", "X-ray", "Radio", "Gamma"]),
          correct: 0, explain: bi("JWST əsasən infraqırmızı işıqla çox uzaq və qırmızıya sürüşmüş obyektləri görür.", "JWST observes mainly in infrared, seeing distant, redshifted objects.") }
      ], "ast-104-final"),
      tasks: [
        { id: "ast4-t1", title: bi("Tapşırıq 1 — Teleskop məsləhəti", "Task 1 — Telescope advice"),
          role: bi("Siz ailəyə teleskop məsləhəti verən həvəskarsınız.", "You are an amateur advising a family on a telescope."),
          scenario: bi("Büdcə 300 AZN-dir. Məqsəd Ay kraterlərini və Saturn halqalarını görməkdir. Şəhərdə işıq çirkliliyi yüksəkdir. Hansı tip və diametri təklif edərsiniz?", "The budget is 300 AZN. The goal is to see Moon craters and Saturn's rings. The city has high light pollution. Which type and aperture would you recommend?"),
          instructions: bi("Tip və diametr seçimini izah edin, işıq çirkliliyinin rolunu qeyd edin.", "Justify the type and aperture, and explain the role of light pollution."),
          criteria: bi(["Məqsədə uyğun tip seçilib (Ay və planetlər üçün refraktor və ya Maksutov)", "Diametr seçimi büdcə ilə əsaslandırılıb", "İşıq çirkliliyi nəzərə alınıb"], ["The type suits the goal (refractor or Maksutov for Moon and planets)", "The aperture is justified within the budget", "Light pollution is taken into account"]),
          format: bi("Mətn cavabı", "Written answer"), time: bi("30 dəqiqə", "30 minutes") },
        { id: "ast4-t2", title: bi("Tapşırıq 2 — Müşahidə jurnalı şablonu", "Task 2 — Observing-log template"),
          role: bi("Siz astronomiya dərnəyinin qeyd sistemini hazırlayırsınız.", "You are designing the record system for an astronomy club."),
          scenario: bi("Bir həftəlik müşahidə jurnalı üçün şablon hazırlayın: tarix, şərait, obyekt, teleskop və qeydlər.", "Design a one-week observing-log template covering date, conditions, target, telescope and notes."),
          instructions: bi("Hər sahə üçün qısa təsvir yazın.", "Write a short description for each field."),
          criteria: bi(["Ən azı 5 sahə var", "Hava və Bortle dərəcəsi qeyd olunur", "Nəticə və təkmilləşdirmə üçün sahə var"], ["At least 5 fields", "Weather and Bortle class are recorded", "There is a field for results and improvements"]),
          format: bi("Cədvəl şablonu", "Table template"), time: bi("25 dəqiqə", "25 minutes") }
      ],
      stub: false
    }
  ];

  /* ---------- Program 2: Məntiq ---------- */
  const LOG = [
    {
      code: "LOG-101", id: "log-101",
      title: bi("Məntiqi Bağlayıcılar", "Logical Connectives"),
      description: bi("Cümlələrin doğruluğunu AND, OR, NOT və şərti bağlayıcılarla hesablamağı və həqiqilik cədvəllərini öyrənirsiniz.",
                      "Learn how to evaluate statements with AND, OR, NOT and the conditional, and how to build truth tables."),
      why: bi("Gündəlik mübahisələrdə, proqramlaşdırmada və qərarların qurulmasında doğru və səhv ifadələri ayırmaq hər şeyin əsasıdır.",
              "Telling true from false statements underpins everyday arguments, programming and sound decision-making."),
      outcomes: {
        az: ["Məntiqi bağlayıcıları tanımaq", "Həqiqilik cədvəli qurmaq", "Şərti ifadənin yalan olduğu halı müəyyən etmək", "Gündəlik cümləni simvolik formaya çevirmək"],
        en: ["Recognise logical connectives", "Build truth tables", "Identify when a conditional is false", "Translate everyday sentences into symbolic form"]
      },
      prerequisites: bi("Yoxdur (başlanğıc fənn)", "None (starter subject)"),
      hours: 12, difficulty: "FOUNDATION",
      skills: { az: ["Həqiqilik cədvəli", "Simvolik tərcümə", "Məntiqi əlaqə analizi"], en: ["Truth tables", "Symbolic translation", "Logical relation analysis"] },
      applications: bi("Proqramlaşdırmada if-şərtləri, qanun mətnlərini oxumaq, müqavilə və qaydaları yoxlamaq üçün.",
                       "Used for if-conditions in programming, reading legal text and checking rules and contracts."),
      resources: [
        { title: "Introduction to Logic", org: "Irving M. Copi, Carl Cohen, Kenneth McMahon — Routledge", type: bi("Kitab", "Book"), why: bi("Məntiqə giriş üzrə ən çox istifadə olunan dərsliklərdən biridir.", "One of the most widely used introductory logic textbooks.") },
        { title: "Propositional logic", org: "Stanford Encyclopedia of Philosophy", type: bi("Onlayn ensiklopediya", "Online encyclopaedia"), why: bi("Təklif məntiqinin dərin, lakin aydın izahıdır.", "A deep yet clear account of propositional logic.") }
      ],
      lessons: [
        { id: "log-l1", title: bi("Təklif və doğruluq", "Propositions and truth"),
          body: bi([
            "Təklif (statement) doğru və ya yalan ola bilən cümlədir. \"Bu gün yağış yağır\" təklifdir; \"Bu nə gözəl gündür!\" isə təklif deyil, çünki doğruluq qiymətləndirilə bilmir.",
            "Təkliflər p, q, r kimi hərflərlə göstərilir. İnkar (¬p) p-nin əksini verir: p doğrudursa ¬p yalan, p yalandırsa ¬p doğru olur."
          ], [
            "A proposition is a sentence that is either true or false. \"It is raining today\" is a proposition; \"What a lovely day!\" is not, because it has no truth value.",
            "Propositions are written as letters such as p, q, r. Negation (¬p) gives the opposite: if p is true, ¬p is false, and if p is false, ¬p is true."
          ]),
          points: bi(["Təklif nədir", "İnkar (NOT)", "p, q, r simvolları"], ["What a proposition is", "Negation (NOT)", "The symbols p, q, r"]),
          video: bi("YouTube-da axtarın: \"propositional logic introduction truth values\"", "Search YouTube for: \"propositional logic introduction truth values\"") },
        { id: "log-l2", title: bi("Həqiqilik cədvəlləri və şərti (→)", "Truth tables and the conditional (→)"),
          body: bi([
            "p ∧ q (AND) yalnız p və q hər ikisi doğru olduqda doğrudur. p ∨ q (OR) isə ən azı biri doğru olduqda doğrudur. Cədvəl bütün hallar üçün bu nəticələri sıralayır.",
            "p → q (şərti: \"əgər p, onda q\") yalnız p doğru, q yalan olduqda yalandır. Bu ən çox səhv başa düşülən bağlayıcıdır, çünki p yalan olduqda ifadə həmişə doğrudur."
          ], [
            "p ∧ q (AND) is true only when both p and q are true. p ∨ q (OR) is true when at least one is true. A truth table lists these results for every case.",
            "p → q (the conditional, \"if p then q\") is false only when p is true and q is false. It is the most misunderstood connective, because whenever p is false the statement is automatically true."
          ]),
          points: bi(["AND və OR cədvəlləri", "Şərti ifadənin yalan olduğu yeganə hal", "n dəyişən üçün 2ⁿ sətir"], ["AND and OR tables", "The only case where a conditional is false", "2ⁿ rows for n variables"]),
          video: bi("YouTube-da axtarın: \"truth tables conditional statement explained\"", "Search YouTube for: \"truth tables conditional statement explained\"") }
      ],
      quiz: spreadQuiz([
        { q: bi("p ∧ q nə zaman doğrudur?", "When is p ∧ q true?"),
          options: bi(["Hər ikisi doğru olduqda", "Ən azı biri doğru olduqda", "Yalnız biri yalan olduqda", "Həmişə"], ["When both are true", "When at least one is true", "When exactly one is false", "Always"]),
          correct: 0, explain: bi("AND yalnız hər iki tərəf doğru olduqda doğrudur.", "AND is true only when both sides are true.") },
        { q: bi("p ∨ q nə zaman yalandır?", "When is p ∨ q false?"),
          options: bi(["Hər ikisi yalan olduqda", "Hər ikisi doğru olduqda", "p doğru, q yalan olduqda", "Heç vaxt"], ["When both are false", "When both are true", "When p is true and q is false", "Never"]),
          correct: 0, explain: bi("OR yalnız heç biri doğru olmadıqda yalan olur.", "OR is false only when neither side is true.") },
        { q: bi("p → q yalan olan yeganə hal hansıdır?", "Which is the only case where p → q is false?"),
          options: bi(["p doğru, q yalan", "p yalan, q doğru", "Hər ikisi yalan", "Hər ikisi doğru"], ["p true, q false", "p false, q true", "Both false", "Both true"]),
          correct: 0, explain: bi("Şərti ifadə yalnız \"doğru ehtimal, yalan nəticə\" halında pozulur.", "The conditional fails only when a true premise leads to a false conclusion.") },
        { q: bi("¬p nəyi ifadə edir?", "What does ¬p mean?"),
          options: bi(["p-nin inkarı", "p və ya q", "p-dən asılı olmayaraq doğru", "p-nin ikiqat təkrarı"], ["The negation of p", "p or q", "Always true regardless of p", "A double repetition of p"]),
          correct: 0, explain: bi("¬ bağlayıcısı doğruluq qiymətini çevirir.", "The ¬ connective flips the truth value.") }
      ], "log-101-quiz"),
      finalTest: spreadQuiz([
        { q: bi("p → q ilə ¬q → ¬p eyni həqiqilik dəyərinə malikdirmi?", "Do p → q and ¬q → ¬p have the same truth value?"),
          options: bi(["Bəli, bu kontrapozitivdir", "Xeyr, tamamilə fərqlidir", "Yalnız p doğru olduqda", "Yalnız q yalan olduqda"], ["Yes, this is the contrapositive", "No, they are entirely different", "Only when p is true", "Only when q is false"]),
          correct: 0, explain: bi("Kontrapozitiv həmişə eyni həqiqilik dəyərinə malikdir.", "A contrapositive always has the same truth value as the original conditional.") },
        { q: bi("p = doğru, q = yalan olsun. p ∧ ¬q-nun dəyəri nədir?", "Let p = true and q = false. What is the value of p ∧ ¬q?"),
          options: bi(["Doğru", "Yalan", "Qeyri-müəyyən", "Hesablanmır"], ["True", "False", "Undetermined", "Cannot be computed"]),
          correct: 0, explain: bi("¬q doğrudur və p də doğrudur, buna görə AND doğrudur.", "¬q is true and p is true, so the AND is true.") },
        { q: bi("Ya bu, ya o (XOR, eksklüziv OR) nə deməkdir?", "What does exclusive OR (XOR) mean?"),
          options: bi(["Yalnız biri doğru ola bilər", "Hər ikisi doğru ola bilər", "Heç biri doğru deyil", "Həmişə doğrudur"], ["Exactly one can be true", "Both can be true", "Neither is true", "Always true"]),
          correct: 0, explain: bi("XOR-da hər ikisinin eyni anda doğru olması istisna edilir.", "XOR excludes the case where both are true.") },
        { q: bi("n dəyişən üçün həqiqilik cədvəlinin sətir sayı nə qədərdir?", "How many rows does a truth table with n variables have?"),
          options: bi(["2ⁿ", "n²", "n!", "2n"], ["2ⁿ", "n²", "n!", "2n"]),
          correct: 0, explain: bi("Hər dəyişənin iki qiyməti var, buna görə 2ⁿ kombinasiya olur.", "Each variable has two values, giving 2ⁿ combinations.") },
        { q: bi("\"Hər quş uça bilər\" iddiasını təkzib etmək üçün hansı nümunə lazımdır?", "Which example refutes the claim \"every bird can fly\"?"),
          options: bi(["Pinqvin (uça bilməyən quş)", "Qartal", "Göyərçin", "Balıq"], ["A penguin (a bird that cannot fly)", "An eagle", "A pigeon", "A fish"]),
          correct: 0, explain: bi("Bir kontrmisal ümumi iddianı təkzib etmək üçün kifayətdir.", "A single counterexample is enough to refute a universal claim.") }
      ], "log-101-final"),
      tasks: [
        { id: "log-t1", title: bi("Tapşırıq 1 — Həqiqilik cədvəli", "Task 1 — Truth table"),
          role: bi("Siz məntiq dərsinin köməkçisisiniz.", "You are a teaching assistant for a logic course."),
          scenario: bi("p: \"Yağış yağır\", q: \"Küçə islanır\". p → q ifadəsinin həqiqilik cədvəlini qurun və hansı halda yalan olduğunu göstərin.", "p: \"It is raining\", q: \"The street is wet\". Build the truth table for p → q and show when it is false."),
          instructions: bi("Dörd sətir yazın və hər birinin nəticəsini qeyd edin. Sonra gündəlik dildə izah edin.", "Write all four rows with their results, then explain in everyday language."),
          criteria: bi(["Dörd sətr düzgündür", "Yalan olan yeganə hal göstərilib", "Gündəlik dildə izah var"], ["All four rows are correct", "The only false case is identified", "There is a plain-language explanation"]),
          format: bi("Cədvəl + qısa izah", "Table + short explanation"), time: bi("25 dəqiqə", "25 minutes") },
        { id: "log-t2", title: bi("Tapşırıq 2 — Simvolik tərcümə", "Task 2 — Symbolic translation"),
          role: bi("Siz hüquq şöbəsinin analitikisiniz.", "You are an analyst in a legal department."),
          scenario: bi("\"Əgər kredit ödənilməsə və ya təminat verilməsə, bank krediti təsdiqləmir\" cümləsini simvolik məntiqə çevirin.", "Translate \"If the loan is not repaid or no collateral is provided, the bank does not approve the loan\" into symbolic logic."),
          instructions: bi("Hər bağlayıcını və hər təklifi (p, q, r) ayrıca göstərin.", "Name each connective and each proposition (p, q, r) separately."),
          criteria: bi(["Bağlayıcılar düzgündür (OR, NOT, →)", "Ardıcıllıq düzgündür", "Qısa şərh var"], ["The connectives are correct (OR, NOT, →)", "The order of the logic is correct", "There is a short explanation"]),
          format: bi("Simvolik ifadə + şərh", "Symbolic expression + explanation"), time: bi("20 dəqiqə", "20 minutes") }
      ],
      stub: false
    },
    {
      code: "LOG-102", id: "log-102",
      title: bi("Məntiqi Yanlışlar", "Logical Fallacies"),
      description: bi("Şəxsə hücum, adam samanı, yanlış seçim, sürüşkən yamac və digər ümumi səhvləri tanımağı öyrənirsiniz.",
                      "Recognise ad hominem, straw man, false dilemma, slippery slope and other common reasoning errors."),
      why: bi("Yanlış mühakimələr həm internetdə, həm də real həyatda ən çox qərarları əyir. Onları tanımaq daha dəqiq düşünməyin ilk addımıdır.",
              "Faulty reasoning distorts many decisions online and offline. Recognising it is the first step toward clearer thinking."),
      outcomes: {
        az: ["Ən çox rast gəlinən 6 yanlışı tanımaq", "Mübahisədə təhrifi aşkar etmək", "Yanlış mühakiməni düzgün dəlillə əvəz etmək", "Səbəb-nəticə iddialarını yoxlamaq"],
        en: ["Recognise six common fallacies", "Spot distortion in an argument", "Replace faulty reasoning with valid evidence", "Test cause-and-effect claims"]
      },
      prerequisites: bi("Məntiqi Bağlayıcılar", "Logical Connectives"),
      hours: 12, difficulty: "FOUNDATION",
      skills: { az: ["Mübahisə təhlili", "Səbəb-nəticə yoxlaması", "Dəlil qiymətləndirmə"], en: ["Argument analysis", "Cause-and-effect checking", "Evidence evaluation"] },
      applications: bi("Xəbərləri, reklamları və siyasi mübahisələri təhlil etmək, həmçinin iş müzakirələrində daha dəqiq arqument qurmaq üçün.",
                       "For analysing news, ads and debates, and for building sharper arguments in work discussions."),
      resources: [
        { title: "Fallacies", org: "Stanford Encyclopedia of Philosophy", type: bi("Onlayn ensiklopediya", "Online encyclopaedia"), why: bi("Yanlışların akademik və ətraflı təsnifatını verir.", "A detailed, academic classification of fallacies.") },
        { title: "Thinking, Fast and Slow", org: "Daniel Kahneman — Farrar, Straus and Giroux (2011)", type: bi("Kitab", "Book"), why: bi("İnsan düşüncəsində tipik səhvlərin psixoloji mənşəyini izah edir.", "Explains the psychological origins of typical reasoning errors.") }
      ],
      lessons: [
        { id: "log2-l1", title: bi("Şəxsə hücum və adam samanı", "Ad hominem and the straw man"),
          body: bi([
            "Şəxsə hücum (ad hominem) fikri deyil, onu deyən adamı hədəf alır: \"Onun fikri yanlışdır, çünki o, peşəkar deyil.\" Peşəkar olmaması fikrin doğru və ya yanlış olmasını sübut etmir.",
            "Adam samanı (straw man) rəqibin fikrini təhrif edib zəif bir versiyasını yaradır və onu asanlıqla rədd edir. Düzgün yanaşma, fikri ən güclü formasında yenidən ifadə etmək və sonra ona cavab verməkdir."
          ], [
            "Ad hominem attacks the person rather than the argument: \"Her view is wrong because she is not an expert.\" Lacking expertise does not prove the view false.",
            "The straw man distorts an opponent's view into a weaker version and then knocks it down. The fair approach is to restate the argument in its strongest form before responding."
          ]),
          points: bi(["Şəxsə hücum: fikri yox, insanı hədəf almaq", "Adam samanı: təhrif olunmuş versiya", "Güclü versiyada yenidən ifadə etmək"], ["Ad hominem: targeting the person, not the idea", "Straw man: a distorted version", "Restating the argument in its strongest form"]),
          video: bi("YouTube-da axtarın: \"ad hominem straw man fallacy explained\"", "Search YouTube for: \"ad hominem straw man fallacy explained\"") },
        { id: "log2-l2", title: bi("Yanlış seçim və sürüşkən yamac", "False dilemma and the slippery slope"),
          body: bi([
            "Yanlış seçim (false dilemma) real olaraq daha çox seçim olduqda yalnız iki seçim təqdim edir: \"Ya bizimlə ol, ya əleyhimizə.\" Həqiqi variantların çoxluğunu gizlətmək bu yanlışın əsasıdır.",
            "Sürüşkən yamac (slippery slope) kiçik bir addımın qaçılmaz olaraq fəlakətə apardığını iddia edir, amma bu zəncirin hər halqasını sübut etmir. Bu iddianı yoxlamaq üçün hər addımın real olaraq baş verib-vermədiyini soruşun."
          ], [
            "A false dilemma presents only two options when more exist: \"Either you are with us or against us.\" Hiding the real range of alternatives is the core of this fallacy.",
            "A slippery slope claims that a small step will inevitably lead to disaster without proving each link. To test it, ask whether each step actually follows from the previous one."
          ]),
          points: bi(["İkili seçim tələsi", "Hər halqanı sübut etmək", "Alternativləri sadalamaq"], ["The either–or trap", "Proving each link", "Listing the alternatives"]),
          video: bi("YouTube-da axtarın: \"false dilemma slippery slope fallacy\"", "Search YouTube for: \"false dilemma slippery slope fallacy\"") }
      ],
      quiz: spreadQuiz([
        { q: bi("Fikri müəllifinin şəxsiyyətinə hücumla rədd etmək hansı yanlışdır?", "Rejecting an idea by attacking its author's character is which fallacy?"),
          options: bi(["Şəxsə hücum (ad hominem)", "Adam samanı", "Post hoc", "Dairəvi sübut"], ["Ad hominem", "Straw man", "Post hoc", "Circular reasoning"]),
          correct: 0, explain: bi("Hədəf fikir deyil, şəxsdir.", "The target is the person rather than the idea.") },
        { q: bi("Rəqibin fikrini təhrif edib zəif versiyasını rədd etmək hansı yanlışdır?", "Distorting an opponent's view and then refuting the weak version is which fallacy?"),
          options: bi(["Adam samanı (straw man)", "Yanlış seçim", "Şəxsə hücum", "Nüfuza müraciət"], ["Straw man", "False dilemma", "Ad hominem", "Appeal to authority"]),
          correct: 0, explain: bi("Təhrif olunmuş fikir əsl fikir deyil.", "The distorted version is not what the opponent actually said.") },
        { q: bi("\"Ya bizimlə ol, ya əleyhimizə\" hansı yanlışdır?", "\"Either you're with us or against us\" is which fallacy?"),
          options: bi(["Yanlış seçim (false dilemma)", "Sürüşkən yamac", "Post hoc", "Tu quoque"], ["False dilemma", "Slippery slope", "Post hoc", "Tu quoque"]),
          correct: 0, explain: bi("Real olaraq daha çox seçim var, lakin yalnız ikisi təqdim olunur.", "More options exist, but only two are presented.") },
        { q: bi("\"Tədbirdən sonra problem yarandı, deməli tədbir problemə səbəb oldu\" hansı yanlışdır?", "\"The problem appeared after the measure, so the measure caused it\" is which fallacy?"),
          options: bi(["Post hoc (ergo propter hoc)", "Şəxsə hücum", "Adam samanı", "Təbiətə müraciət"], ["Post hoc (ergo propter hoc)", "Ad hominem", "Straw man", "Appeal to nature"]),
          correct: 0, explain: bi("Ardıcıllıq səbəbi sübut etmir.", "Sequence does not prove causation.") }
      ], "log-102-quiz"),
      finalTest: spreadQuiz([
        { q: bi("\"Professor deyib, deməli doğrudur\" — bu hansı yanlışdır?", "\"A professor said it, so it is true\" — which fallacy is this?"),
          options: bi(["Nüfuza müraciət (appeal to authority), dəlil olmadan", "Şəxsə hücum", "Post hoc", "Sürüşkən yamac"], ["Appeal to authority without evidence", "Ad hominem", "Post hoc", "Slippery slope"]),
          correct: 0, explain: bi("Nüfur mənbə ola bilər, lakin dəlil əvəzinə tək başına kifayət deyil.", "Authority can be a source, but on its own it is not evidence.") },
        { q: bi("\"Bu addımlar bizi fəlakətə aparacaq\" — bu hansı yanlışdır?", "\"These steps will inevitably lead to disaster\" — which fallacy is this?"),
          options: bi(["Sürüşkən yamac (slippery slope)", "Dairəvi sübut", "Şəxsə hücum", "Post hoc"], ["Slippery slope", "Circular reasoning", "Ad hominem", "Post hoc"]),
          correct: 0, explain: bi("Hər addımın qaçılmazlığı sübut olunmadan iddia edilir.", "Each step's inevitability is asserted without proof.") },
        { q: bi("Dairəvi sübut (circular reasoning) nədir?", "What is circular reasoning?"),
          options: bi(["Nəticə öz-özünü əsaslandırır", "Üç mərhələli sübut", "Riyazi induksiya", "Kontrmisal"], ["The conclusion assumes itself", "A three-step proof", "Mathematical induction", "A counterexample"]),
          correct: 0, explain: bi("\"X doğrudur, çünki X doğrudur\" tipik nümunədir.", "\"X is true because X is true\" is a typical example.") },
        { q: bi("Çoxluğun dəstəyini fikrin doğruluğu ilə qarışdırmaq hansı yanlışdır?", "Confusing popularity with truth is which fallacy?"),
          options: bi(["Sürü effekti (bandwagon)", "Post hoc", "Adam samanı", "Tu quoque"], ["Bandwagon", "Post hoc", "Straw man", "Tu quoque"]),
          correct: 0, explain: bi("Çox adamın inanması fikrin doğru olduğunu sübut etmir.", "Many people believing something does not make it true.") },
        { q: bi("Yanlış mühakimələri tanımağın ən yaxşı yolu hansıdır?", "What is the best way to spot faulty reasoning?"),
          options: bi(["Fikri, dəlili və nəticəni ayrı-ayrılıqda yoxlamaq", "Həmişə qalib gəlmək", "Mübahisədən çəkinmək", "Səsi qaldırmaq"], ["Test the claim, the evidence and the conclusion separately", "Always win the argument", "Avoid arguments", "Raise your voice"]),
          correct: 0, explain: bi("Mübahisənin hər hissəsini ayrıca yoxlamaq yanlışı tapmağa kömək edir.", "Checking each part separately helps locate the error.") }
      ], "log-102-final"),
      tasks: [
        { id: "log2-t1", title: bi("Tapşırıq 1 — Yanlışı tap", "Task 1 — Find the fallacy"),
          role: bi("Siz məktəb müzakirəsində təhlilçisiniz.", "You are an analyst in a school debate."),
          scenario: bi("Bu mübahisəni təhlil edin: \"Bu proqramı ləğv etməliyik, çünki büdcə artdıqdan sonra məktəbin nəticələri aşağı düşdü.\" Hansı yanlışlar var?", "Analyse this argument: \"We must cancel the programme, because after the budget increased the school's results fell.\" Which fallacies are present?"),
          instructions: bi("Yanlışı adlandırın, alternativ səbəbləri sadalayın.", "Name the fallacy and list alternative explanations."),
          criteria: bi(["Post hoc / səbəb-nəticə yanlışı tapılıb", "Alternativ səbəblər göstərilib", "Düzgün sübut üçün nə lazım olduğu yazılıb"], ["The post hoc / cause-and-effect error is identified", "Alternative causes are listed", "The evidence needed for a valid claim is stated"]),
          format: bi("Mətn cavabı", "Written answer"), time: bi("25 dəqiqə", "25 minutes") },
        { id: "log2-t2", title: bi("Tapşırıq 2 — Mübahisəni yenidən qur", "Task 2 — Rebuild the argument"),
          role: bi("Siz eyni mübahisəni düzgün dəlillə yenidən yazmalısınız.", "You must rewrite the same argument with valid evidence."),
          scenario: bi("Yuxarıdakı mübahisəni məntiqi cəhətdən keçərli olacaq şəkildə yenidən yazın.", "Rewrite the argument above so that it is logically valid."),
          instructions: bi("Səbəb-nəticə əlaqəsini test edin və dəlil mənbəsini göstərin.", "Test the cause–effect link and state the evidence source."),
          criteria: bi(["Səbəb-nəticə əlaqəsi test olunub", "Dəlil mənbəsi göstərilib", "Dil neytraldır"], ["The cause–effect link is tested", "An evidence source is given", "The language is neutral"]),
          format: bi("Yenidən yazılmış mübahisə", "Rewritten argument"), time: bi("25 dəqiqə", "25 minutes") }
      ],
      stub: false
    },
    {
      code: "LOG-103", id: "log-103",
      title: bi("Sübut Üsulları", "Methods of Proof"),
      description: bi("Deduksiya, induksiya, kontrmisal və ziddiyyətlə sübut üsullarını praktik nümunələrlə öyrənirsiniz.",
                      "Learn deduction, induction, counterexamples and proof by contradiction through practical examples."),
      why: bi("Sübut bir iddianın niyə doğru olduğunu göstərməkdir. Bu bacarıq riyaziyyatdan elmə, hüquqdan proqramlaşdırmaya qədər hər yerdə lazımdır.",
              "A proof shows why a claim is true. The skill is needed in mathematics, science, law and programming alike."),
      outcomes: {
        az: ["Deduksiya ilə nəticə çıxarmaq", "Riyazi induksiyanın addımlarını yerinə yetirmək", "Kontrmisal tapmaq", "Ziddiyyətlə sübut qurmaq"],
        en: ["Draw conclusions by deduction", "Carry out the steps of mathematical induction", "Find a counterexample", "Build a proof by contradiction"]
      },
      prerequisites: bi("Məntiqi Bağlayıcılar", "Logical Connectives"),
      hours: 12, difficulty: "FOUNDATION",
      skills: { az: ["Deduktiv sübut", "Riyazi induksiya", "Kontrmisal axtarışı"], en: ["Deductive proof", "Mathematical induction", "Counterexample search"] },
      applications: bi("Riyazi məsələlərin həllində, proqram alqoritmlərinin düzgünlüyünü yoxlamaqda və elmi fərziyyələri qiymətləndirməkdə.",
                       "For solving maths problems, checking that algorithms are correct and evaluating scientific hypotheses."),
      resources: [
        { title: "How to Prove It: A Structured Approach", org: "Daniel J. Velleman — Cambridge University Press", type: bi("Kitab", "Book"), why: bi("Sübut üsullarını addım-addım öyrədən klassik dərsliklərdən biridir.", "A classic textbook that teaches proof methods step by step.") },
        { title: "Mathematical induction", org: "Khan Academy", type: bi("Video dərs", "Video lessons"), why: bi("Riyazi induksiyanı sadə nümunələrlə izah edir.", "Explains mathematical induction with simple examples.") }
      ],
      lessons: [
        { id: "log3-l1", title: bi("Deduksiya və induksiya", "Deduction and induction"),
          body: bi([
            "Deduksiya ümumi doğru premisslərdən zəruri olaraq nəticə çıxarır. \"Bütün insanlar ölümlüdür; Sokrat insandır; deməli Sokrat ölümlüdür\" klassik nümunədir. Premisslər doğrudursa, nəticə də mütləq doğrudur.",
            "Riyazi induksiya sonsuz sayda ədəd üçün iddianı sübut etmək üsuludur: birinci hal (baza) yoxlanılır, sonra əgər k üçün doğrudursa, k+1 üçün də doğru olduğu göstərilir. Bu iki addım bütün ədədlər üçün nəticə verir."
          ], [
            "Deduction draws a conclusion that must follow from general premises. \"All humans are mortal; Socrates is human; therefore Socrates is mortal\" is the classic example. If the premises are true, the conclusion must be true.",
            "Mathematical induction proves a claim for infinitely many integers: check the base case, then show that if it holds for k it also holds for k+1. These two steps cover all integers."
          ]),
          points: bi(["Deduktiv nəticə və premisslər", "Riyazi induksiyanın baza və keçid addımları", "Empirik induksiya və onun məhdudiyyəti"], ["Deductive conclusions and premises", "The base case and inductive step", "Empirical induction and its limits"]),
          video: bi("YouTube-da axtarın: \"mathematical induction explained step by step\"", "Search YouTube for: \"mathematical induction explained step by step\"") },
        { id: "log3-l2", title: bi("Kontrmisal və ziddiyyətlə sübut", "Counterexamples and proof by contradiction"),
          body: bi([
            "Ümumi iddia (\"hər x üçün P(x)\") bir kontrmisal ilə təkzib olunur: P(x)-i pozan tək bir x kifayətdir. Lakin ümumi iddianı sübut etmək üçün bir nümunə kifayət deyil; bütün halları əhatə edən dəlil lazımdır.",
            "Ziddiyyətlə sübutda (reductio ad absurdum) iddianın əksi doğru fərz olunur və ondan məntiqi ziddiyyət çıxarılır. Məsələn, √2-nin rasional olmadığı belə sübut olunur: rasional fərz edilir, nəticədə həm cüt, həm də tək ədəd alınır."
          ], [
            "A universal claim (\"for every x, P(x)\") is refuted by a counterexample: one x that breaks P(x) is enough. But one example does not prove a universal claim; you need an argument that covers all cases.",
            "In proof by contradiction (reductio ad absurdum) you assume the opposite of the claim and derive a logical contradiction. For example, √2 is shown to be irrational by assuming it is rational and reaching a contradiction about even and odd numbers."
          ]),
          points: bi(["Kontrmisal: bir nümunə ilə təkzib", "Ziddiyyətlə sübut: fərziyyənin əksi", "√2-nin irrasionallığı"], ["Counterexample: refuting with one case", "Contradiction: assume the opposite", "The irrationality of √2"]),
          video: bi("YouTube-da axtarın: \"proof by contradiction square root of 2 irrational\"", "Search YouTube for: \"proof by contradiction square root of 2 irrational\"") }
      ],
      quiz: spreadQuiz([
        { q: bi("Deduksiya nədir?", "What is deduction?"),
          options: bi(["Ümumi qaydadan xüsusi nəticəyə gedən sübut", "Xüsusi müşahidələrdən ümumi qayda çıxarmaq", "Təcrübə aparmaq", "Ehtimal hesablamaq"], ["Moving from a general rule to a specific conclusion", "Deriving a general rule from specific observations", "Running an experiment", "Calculating a probability"]),
          correct: 0, explain: bi("Deduksiya premisslərdən zəruri nəticəyə gedir.", "Deduction moves from premises to a necessary conclusion.") },
        { q: bi("Riyazi induksiyanın əsas addımları hansılardır?", "What are the main steps of mathematical induction?"),
          options: bi(["Baza və keçid addımı", "Yalnız müşahidə", "İki təcrübə", "Sınaq və səhv"], ["Base case and inductive step", "Observation only", "Two experiments", "Trial and error"]),
          correct: 0, explain: bi("Baza birinci halı yoxlayır, keçid k-dan k+1-ə keçidi göstərir.", "The base case checks the first instance; the step shows the move from k to k+1.") },
        { q: bi("Kontrmisal nə üçün istifadə olunur?", "What is a counterexample used for?"),
          options: bi(["Ümumi iddianı təkzib etmək", "Ümumi iddianı sübut etmək", "Ehtimalı hesablamaq", "Fakt toplamaq"], ["Refuting a universal claim", "Proving a universal claim", "Calculating a probability", "Collecting facts"]),
          correct: 0, explain: bi("Bir pozucu nümunə ümumi iddianı yıxmaq üçün kifayətdir.", "One breaking example is enough to overturn a universal claim.") },
        { q: bi("Ziddiyyətlə sübutda nə edilir?", "What is done in proof by contradiction?"),
          options: bi(["İddianın əksi fərz edilir və ziddiyyət alınır", "Fərziyyə olduğu kimi qəbul edilir", "Təcrübə aparılır", "Nəticə yoxlanmır"], ["The opposite is assumed and a contradiction is derived", "The claim is accepted as given", "An experiment is run", "The conclusion is not checked"]),
          correct: 0, explain: bi("Fərziyyənin əksi ziddiyyət yaratdıqda, əsl iddia doğru qəbul olunur.", "When the opposite leads to a contradiction, the original claim is accepted.") }
      ], "log-103-quiz"),
      finalTest: spreadQuiz([
        { q: bi("\"n² + n həmişə cüt ədəddir\" iddiasını hansı üsul uyğun sübut edir?", "Which method suits proving \"n² + n is always even\"?"),
          options: bi(["Riyazi induksiya və ya faktorlaşdırma (n(n+1) ardıcıl ədədlərin hasilidir)", "Kontrmisal", "Empirik sınaq", "Ehtimal"], ["Induction, or factoring (n(n+1) is a product of consecutive integers)", "A counterexample", "Empirical testing", "Probability"]),
          correct: 0, explain: bi("n(n+1) ardıcıl ədədlərin hasilidir və biri mütləq cütdür.", "n(n+1) is a product of consecutive integers, one of which is always even.") },
        { q: bi("√2-nin rasional olmadığını sübut etmək üçün hansı üsul klassikdir?", "Which method is classic for proving that √2 is irrational?"),
          options: bi(["Ziddiyyətlə sübut (reductio)", "Riyazi induksiya", "Kontrmisal", "Statistika"], ["Proof by contradiction (reductio)", "Mathematical induction", "Counterexample", "Statistics"]),
          correct: 0, explain: bi("Rasional fərz edib ziddiyyətə gəlmək klassik yoldur.", "Assuming it is rational and reaching a contradiction is the classic route.") },
        { q: bi("Empirik sübut riyazi sübutdan nə ilə fərqlənir?", "How does empirical evidence differ from a mathematical proof?"),
          options: bi(["Təcrübə bütün halları əhatə etmir; riyazi sübut ümumi doğruluğu təmin edir", "Eyni şeydir", "Təcrübə daha dəqiqdir", "Riyaziyyatda təcrübə yoxdur"], ["Experiments cannot cover every case; a mathematical proof establishes universal truth", "They are the same", "Experiments are more precise", "There are no experiments in maths"]),
          correct: 0, explain: bi("Sonlu sayda sınaq ümumi qanunu tam sübut etmir.", "A finite number of tests does not fully prove a general law.") },
        { q: bi("Müşahidələrdən induksiya ilə çıxarılan nəticə nə dərəcədə etibarlıdır?", "How reliable is a conclusion drawn by inductive generalisation from observations?"),
          options: bi(["Ehtimal səviyyəsindədir, qəti deyil", "Həmişə qəti", "Heç bir dəyəri yoxdur", "Yalnız riyaziyyatda"], ["Probable, not certain", "Always certain", "Worthless", "Only in mathematics"]),
          correct: 0, explain: bi("Yeni müşahidə nəticəni dəyişə bilər.", "A new observation can overturn the conclusion.") },
        { q: bi("Kontrmisal tapmaq üçün ən yaxşı davranış hansıdır?", "What is the best approach to finding a counterexample?"),
          options: bi(["İddianı pozan konkret nümunə axtarmaq", "Ortalama hesablamaq", "Bütün halları yoxlamaq", "Qrafik çəkmək"], ["Look for a concrete case that breaks the claim", "Compute an average", "Check every case", "Draw a graph"]),
          correct: 0, explain: bi("Kontrmisal iddianı pozan tək bir hal axtarışıdır.", "A counterexample is a single case that breaks the claim.") }
      ], "log-103-final"),
      tasks: [
        { id: "log3-t1", title: bi("Tapşırıq 1 — Sübut yaz", "Task 1 — Write a proof"),
          role: bi("Siz riyaziyyat dərnəyinin üzvüsünüz.", "You are a member of a maths club."),
          scenario: bi("\"Hər tək ədədin kvadratı tək ədəddir\" iddiasını sübut edin. (Tək ədəd 2k+1 şəklində yazılır.)", "Prove that \"the square of every odd number is odd\". (An odd number can be written as 2k+1.)"),
          instructions: bi("2k+1 ilə başlayın, kvadratı açın və nəticəni izah edin.", "Start with 2k+1, expand the square and explain the conclusion."),
          criteria: bi(["Tək ədəd 2k+1 ilə başlanır", "Kvadrat açılır: 4k² + 4k + 1 = 2(2k² + 2k) + 1", "Nəticə tək ədədin tərifinə uyğun izah olunur"], ["The odd number is written as 2k+1", "The square is expanded: 4k² + 4k + 1 = 2(2k² + 2k) + 1", "The conclusion matches the definition of an odd number"]),
          format: bi("Riyazi sübut", "Mathematical proof"), time: bi("30 dəqiqə", "30 minutes") },
        { id: "log3-t2", title: bi("Tapşırıq 2 — Kontrmisal tap", "Task 2 — Find a counterexample"),
          role: bi("Siz iddiaları yoxlayan redaktorsunuz.", "You are an editor checking claims."),
          scenario: bi("\"Hər sadə ədəd tək ədəddir\" iddiasını təkzib edin.", "Refute the claim \"every prime number is odd\"."),
          instructions: bi("Sadə ədədin tərifini yazın və kontrmisal göstərin.", "Write the definition of a prime and give a counterexample."),
          criteria: bi(["Kontrmisal göstərilib (2)", "Sadə ədədin tərifi yazılıb", "Qısa nəticə var"], ["A counterexample is given (2)", "The definition of a prime is stated", "There is a short conclusion"]),
          format: bi("Qısa cavab", "Short answer"), time: bi("15 dəqiqə", "15 minutes") }
      ],
      stub: false
    },
    {
      code: "LOG-104", id: "log-104",
      title: bi("Problem Həlli və Qərar Matrisi", "Problem Solving and Decision Matrices"),
      description: bi("Problemi hissələrə bölmək, qərar matrisi qurmaq və gözlənilən dəyərlə seçim etməyi öyrənirsiniz.",
                      "Break problems into parts, build decision matrices and choose options using expected value."),
      why: bi("Hər gün çoxlu seçim qarşısında qalırıq. Məntiqi qərar çərçivəsi səhvləri azaldır və qərarların izahını asanlaşdırır.",
              "We face choices every day. A structured decision framework reduces mistakes and makes decisions easier to explain."),
      outcomes: {
        az: ["Problemi parçalara bölmək", "Çəkili qərar matrisi qurmaq", "Gözlənilən dəyəri hesablamaq", "Həllin yoxlanması üçün sual siyahısı hazırlamaq"],
        en: ["Break a problem into parts", "Build a weighted decision matrix", "Calculate expected value", "Prepare checks for a solution"]
      },
      prerequisites: bi("Məntiqi Bağlayıcılar və ya Məntiqi Yanlışlar", "Logical Connectives or Logical Fallacies"),
      hours: 12, difficulty: "FOUNDATION",
      skills: { az: ["Problem parçalama", "Qərar matrisi", "Gözlənilən dəyər"], en: ["Problem decomposition", "Decision matrices", "Expected value"] },
      applications: bi("Şəxsi maliyyə seçimləri, alış qərarları, layihə prioritetləri və gündəlik planlaşdırma üçün.",
                       "For personal finance choices, purchase decisions, project priorities and everyday planning."),
      resources: [
        { title: "Decisions with Multiple Objectives", org: "Ralph L. Keeney, Howard Raiffa — Cambridge University Press", type: bi("Kitab", "Book"), why: bi("Çox meyarlı qərarların klassik metodologiyasını verir.", "The classic methodology for multi-criteria decisions.") },
        { title: "Thinking, Fast and Slow", org: "Daniel Kahneman — Farrar, Straus and Giroux (2011)", type: bi("Kitab", "Book"), why: bi("Sürətli intuisiya ilə ləng analiz arasındakı fərqi izah edir.", "Explains the difference between fast intuition and slow analysis.") }
      ],
      lessons: [
        { id: "log4-l1", title: bi("Problemi parçalamaq", "Breaking a problem down"),
          body: bi([
            "Böyük problemi həll etməzdən əvvəl onu dəqiq ifadə edin: məqsəd nədir, məlum və naməlum faktlar hansılardır, məhdudiyyətlər nələrdir? Bu üç sual problemin həndəsəsini aydınlaşdırır.",
            "Sonra problemi kiçik alt-problemlərə bölün. Hər alt-problemin həlli asan olmalıdır; əgər deyilsə, onu bir daha bölün. Bu üsul həm vaxt sərfini azaldır, həm də səhvləri yerli şəkildə tapmağa imkan verir."
          ], [
            "Before solving a big problem, state it precisely: what is the goal, which facts are known and unknown, and what are the constraints? These three questions clarify the shape of the problem.",
            "Then split it into smaller sub-problems. Each should be easy to solve; if not, split it again. This saves time and lets you locate errors locally."
          ]),
          points: bi(["Məqsəd, məlumlar, məhdudiyyətlər", "Alt-problemlərə bölmə", "Yerli səhvlərin tapılması"], ["Goal, known facts, constraints", "Splitting into sub-problems", "Locating errors locally"]),
          video: bi("YouTube-da axtarın: \"problem decomposition technique explained\"", "Search YouTube for: \"problem decomposition technique explained\"") },
        { id: "log4-l2", title: bi("Qərar matrisi və gözlənilən dəyər", "Decision matrices and expected value"),
          body: bi([
            "Qərar matrisində variantlar sətirdə, meyarlar sütunda yerləşir. Hər meyara çəki verilir (cəmi 100%), hər variant isə bal ilə qiymətləndirilir. Yekun bal çəki × bal cəmi ilə tapılır.",
            "Ehtimallı nəticələr üçün gözlənilən dəyər hesablanır: hər nəticənin ehtimalı × dəyəri cəmlənir. Məsələn, 60% ehtimalla 1000 AZN qazanc və 40% ehtimalla 500 AZN itki gözlənilən dəyəri 600 − 200 = 400 AZN edir."
          ], [
            "In a decision matrix the options are rows and the criteria are columns. Each criterion gets a weight (summing to 100%), and each option is scored. The total score is the sum of weight × score.",
            "For uncertain outcomes, compute the expected value: sum of probability × value for each outcome. For example, a 60% chance of gaining 1000 AZN and a 40% chance of losing 500 AZN gives 600 − 200 = 400 AZN."
          ]),
          points: bi(["Çəkili qərar matrisi", "Gözlənilən dəyər: Σ(ehtimal × dəyər)", "Ehtimalların cəmi 1 (100%)"], ["A weighted decision matrix", "Expected value: Σ(probability × value)", "Probabilities sum to 1 (100%)"]),
          video: bi("YouTube-da axtarın: \"expected value decision making example\"", "Search YouTube for: \"expected value decision making example\"") }
      ],
      quiz: spreadQuiz([
        { q: bi("Qərar matrisində hər variant nəyə görə qiymətləndirilir?", "What are options evaluated against in a decision matrix?"),
          options: bi(["Meyarlar və onların çəkiləri", "Yalnız qiymət", "Təsadüfi seçim", "Rəng"], ["Criteria and their weights", "Price alone", "Random choice", "Colour"]),
          correct: 0, explain: bi("Matris meyarlara və çəkilərə əsaslanır.", "The matrix is based on criteria and their weights.") },
        { q: bi("Gözlənilən dəyər necə hesablanır?", "How is expected value calculated?"),
          options: bi(["Hər nəticənin ehtimalı × dəyəri cəmlənir", "Sadə ortalama", "Ən böyük nəticə", "Ən kiçik xərc"], ["Sum of probability × value for each outcome", "A simple average", "The largest outcome", "The smallest cost"]),
          correct: 0, explain: bi("Gözlənilən dəyər ehtimal çəkili cəmdir.", "Expected value is a probability-weighted sum.") },
        { q: bi("Problemi həll etməzdən əvvəl ilk addım nədir?", "What is the first step before solving a problem?"),
          options: bi(["Problemi dəqiq ifadə etmək və məqsədi müəyyənləşdirmək", "Dərhal həll tapmaq", "Qərar vermək", "Komandanı dəyişmək"], ["State the problem precisely and define the goal", "Jump to a solution", "Make the decision", "Change the team"]),
          correct: 0, explain: bi("Dəqiq ifadə olunmayan problemi düzgün həll etmək olmaz.", "A problem that is not stated precisely cannot be solved correctly.") },
        { q: bi("Tam hadisələr qrupunda ehtimalların cəmi nə olmalıdır?", "What must the probabilities of a complete set of outcomes sum to?"),
          options: bi(["1 (100%)", "0", "2", "Ehtimal yoxdur"], ["1 (100%)", "0", "2", "There are no probabilities"]),
          correct: 0, explain: bi("Hər hansı nəticə baş verməlidir, buna görə cəm 1-dir.", "Some outcome must occur, so the total is 1.") }
      ], "log-104-quiz"),
      finalTest: spreadQuiz([
        { q: bi("Variant A: 60% ehtimalla 1000 AZN qazanc, 40% ehtimalla 500 AZN itki. Gözlənilən dəyər nədir?", "Option A: 60% chance of gaining 1000 AZN, 40% chance of losing 500 AZN. What is its expected value?"),
          options: bi(["400 AZN", "250 AZN", "500 AZN", "−100 AZN"], ["400 AZN", "250 AZN", "500 AZN", "−100 AZN"]),
          correct: 0, explain: bi("0.6 × 1000 + 0.4 × (−500) = 600 − 200 = 400 AZN.", "0.6 × 1000 + 0.4 × (−500) = 600 − 200 = 400 AZN.") },
        { q: bi("Qərar matrisində çəkilər nə üçündür?", "What are weights for in a decision matrix?"),
          options: bi(["Meyarların əhəmiyyətini göstərmək", "Rəngləri təyin etmək", "Vaxtı ölçmək", "Vergini hesablamaq"], ["To show how important each criterion is", "To set colours", "To measure time", "To calculate tax"]),
          correct: 0, explain: bi("Çəki meyarın nəticəyə nə qədər təsir etdiyini göstərir.", "A weight shows how much a criterion should influence the result.") },
        { q: bi("Sürətli intuitiv qərar (heuristik) nə zaman daha uyğundur?", "When is a quick intuitive (heuristic) decision most suitable?"),
          options: bi(["Riskin az, vaxtın məhdud olduğu gündəlik qərarlarda", "Ağır maliyyə qərarlarında", "Heç vaxt", "Yalnız riyaziyyatda"], ["Low-stakes daily decisions with limited time", "Heavy financial decisions", "Never", "Only in mathematics"]),
          correct: 0, explain: bi("Kiçik riskli qərarlarda sürət üstünlük verə bilər; böyük qərarlarda analiz lazımdır.", "For low-stakes choices speed helps; large decisions need analysis.") },
        { q: bi("Həllin yoxlanmasında ən vacib sual hansıdır?", "What is the most important question when checking a solution?"),
          options: bi(["Nəticə ilkin məqsədə və fərziyyələrə uyğundurmu?", "Neçə gün çəkdi?", "Kim təklif etdi?", "Rəng necədir?"], ["Does the result match the original goal and assumptions?", "How many days did it take?", "Who proposed it?", "What colour is it?"]),
          correct: 0, explain: bi("Həll məqsədə və fərziyyələrə uyğun olmalıdır.", "A solution must match the goal and its assumptions.") },
        { q: bi("Həlli qeyri-müəyyən olan problemi necə başlamaq olar?", "How should you start a problem whose solution is unclear?"),
          options: bi(["Məlum və naməlum faktları ayırmaq", "Nəticəni təxmin etmək", "Problemi unutmaq", "Yalnız internetdə axtarmaq"], ["Separate known facts from unknowns", "Guess the answer", "Forget the problem", "Only search online"]),
          correct: 0, explain: bi("Məlumları ayırmaq problemin strukturunu görməyə kömək edir.", "Separating known and unknown facts reveals the structure of the problem.") }
      ], "log-104-final"),
      tasks: [
        { id: "log4-t1", title: bi("Tapşırıq 1 — Qərar matrisi", "Task 1 — Decision matrix"),
          role: bi("Siz yeni kompüter almağı planlaşdıran şəxssiniz.", "You are planning to buy a new computer."),
          scenario: bi("Üç variant (A, B, C) üçün qiymət, performans və zəmanət meyarlarını qiymətləndirən matris qurun. Çəkilər: qiymət 40%, performans 35%, zəmanət 25%.", "Build a matrix scoring three options (A, B, C) on price, performance and warranty. Weights: price 40%, performance 35%, warranty 25%."),
          instructions: bi("Hər variant üçün 1–5 bal verin, çəkili cəmi hesablayın və qısa izah yazın.", "Give each option a score from 1 to 5, compute the weighted totals and write a short explanation."),
          criteria: bi(["Çəkilərin cəmi 100%-dir", "Hər variant 1–5 bal ilə qiymətləndirilib", "Yekun çəkili bal hesablanıb və izah olunub"], ["The weights sum to 100%", "Each option is scored from 1 to 5", "Weighted totals are computed and explained"]),
          format: bi("Cədvəl + qısa izah", "Table + short explanation"), time: bi("30 dəqiqə", "30 minutes") },
        { id: "log4-t2", title: bi("Tapşırıq 2 — Gözlənilən dəyər", "Task 2 — Expected value"),
          role: bi("Siz iş təklifini qiymətləndirən məsləhətçisiniz.", "You are an adviser evaluating a job offer."),
          scenario: bi("İş təklifi: 50% ehtimalla 800 AZN qazanc, 30% ehtimalla 200 AZN qazanc, 20% ehtimalla 300 AZN itki. Gözlənilən dəyəri hesablayın və qərarı izah edin.", "A job offer: 50% chance of gaining 800 AZN, 30% chance of gaining 200 AZN, 20% chance of losing 300 AZN. Calculate the expected value and explain the decision."),
          instructions: bi("Düsturu yazın, hesablayın və riskin qiymətləndirilməsini qeyd edin.", "Write the formula, compute it and comment on how you assessed the risk."),
          criteria: bi(["Düstur düzgündür", "Nəticə 400 AZN-dir (0.5×800 + 0.3×200 − 0.2×300)", "Risk qiymətləndirməsi izah olunub"], ["The formula is correct", "The result is 400 AZN (0.5×800 + 0.3×200 − 0.2×300)", "The risk assessment is explained"]),
          format: bi("Hesablama + qərar", "Calculation + decision"), time: bi("25 dəqiqə", "25 minutes") }
      ],
      stub: false
    }
  ];

  /* ---------- Subjects qeydiyyatı ---------- */
  [...AST, ...LOG].forEach(s => {
    DB.subjects[s.id] = Object.assign({}, s);
    delete DB.subjects[s.id].id;
  });

  /* ---------- Quiz/final cavablarının yerini paylamaq ---------- */
  [...AST, ...LOG].forEach(s => {
    spreadQuiz(s.quiz, s.id + "-q");
    spreadQuiz(s.finalTest, s.id + "-f");
  });

  /* ---------- Yeni ixtisaslar ---------- */
  const PROGRAM_FINALS = {
    astro: [
      { q: bi("Göy sferi üzərində ulduzların gündəlik hərəkətinin səbəbi nədir?", "What causes the daily motion of stars across the celestial sphere?"),
        options: bi(["Yerin öz oxu ətrafında fırlanması", "Ulduzların öz hərəkəti", "Ayın cazibəsi", "Günəşin hərəkəti"], ["Earth's rotation on its axis", "The stars' own motion", "The Moon's gravity", "The Sun's movement"]), correct: 0, explain: bi("Yer öz oxu ətrafında fırlandığı üçün görünən göy hərəkət edir.", "Because Earth rotates on its axis, the visible sky appears to move.") },
      { q: bi("Yazın uzun günlərinin əsas səbəbi nədir?", "What is the main reason for long summer days?"),
        options: bi(["Yerin oxunun meyli və Günəşə nisbi mövqe", "Yerin Günəşə yaxınlığı", "Ayın fazası", "Səmanın rəngi"], ["Earth's axial tilt and its position relative to the Sun", "Earth's closeness to the Sun", "The Moon's phase", "The colour of the sky"]), correct: 0, explain: bi("Meyl səbəbindən yay yarımkürəsi Günəşə daha çox yönəlir.", "Because of the tilt, the summer hemisphere faces the Sun more directly.") },
      { q: bi("Yer Günəş ətrafında bir tam dövrü neçə gündə başa çatdırır?", "How many days does Earth take for one full orbit of the Sun?"),
        options: bi(["≈365.25 gün", "30 gün", "29.5 gün", "100 gün"], ["About 365.25 days", "30 days", "29.5 days", "100 days"]), correct: 0, explain: bi("Tropik il təxminən 365.25 gündür.", "A tropical year is about 365.25 days.") },
      { q: bi("Ulduzun rəngi əsasən nəyi göstərir?", "What does a star's colour mainly indicate?"),
        options: bi(["Səth temperaturunu", "Yaşını", "Məsafəsini", "Kütləsini"], ["Its surface temperature", "Its age", "Its distance", "Its mass"]), correct: 0, explain: bi("Temperatur artdıqca rəng qırmızıdan mavi-ağa keçir.", "As temperature rises, colour shifts from red toward blue-white.") },
      { q: bi("Əsas ardıcıllıqda olan ulduz nə edir?", "What does a main-sequence star do?"),
        options: bi(["Nüvədə hidrogeni heliuma çevirir", "Qara dəliyə çevrilir", "Planet yaradır", "Qırmızı cırtdan olur"], ["Fuses hydrogen into helium in its core", "Becomes a black hole", "Creates planets", "Becomes a red dwarf"]), correct: 0, explain: bi("Bu, ulduzun ən uzun mərhələsidir.", "This is the longest phase of a star's life.") },
      { q: bi("Keplerin I qanununa görə planet orbitləri necədir?", "What shape are planetary orbits according to Kepler's first law?"),
        options: bi(["Ellipsdir", "Dairədir", "Düz xəttdir", "Orbit yoxdur"], ["Ellipses", "Circles", "Straight lines", "There are no orbits"]), correct: 0, explain: bi("Günəş ellipsin fokuslarından birindədir.", "The Sun sits at one focus of the ellipse.") },
      { q: bi("Qaya planetlərin ümumi xüsusiyyəti nədir?", "What do rocky planets have in common?"),
        options: bi(["Bərk səth və nisbətən kiçik ölçü", "Qalın hidrogen atmosferi", "Halqalar", "Çox sürətli fırlanma"], ["A solid surface and relatively small size", "A thick hydrogen atmosphere", "Rings", "Very rapid rotation"]), correct: 0, explain: bi("Merkuri, Venera, Yer və Mars bu qrupa aiddir.", "Mercury, Venus, Earth and Mars belong to this group.") },
      { q: bi("Teleskopda diametr nəyi təyin edir?", "What does a telescope's aperture determine?"),
        options: bi(["İşıq toplama gücünü", "Rəngi", "Ağırlığı", "Yalnız böyütməni"], ["Light-gathering power", "Colour", "Weight", "Magnification alone"]), correct: 0, explain: bi("Böyük diametr daha zəif obyektləri görməyə imkan verir.", "A larger aperture lets you see fainter objects.") },
      { q: bi("Bortle şkalası nəyi qiymətləndirir?", "What does the Bortle scale rate?"),
        options: bi(["Səmanın qaranlıq dərəcəsini", "Teleskopun markasını", "Ulduzların sayını", "Temperaturu"], ["How dark the sky is", "A telescope's brand", "The number of stars", "Temperature"]), correct: 0, explain: bi("1 ən qaranlıq, 9 ən işıqlı səmadır.", "1 is the darkest and 9 the brightest sky.") },
      { q: bi("Hubble teleskopu haqqında hansı doğrudur?", "Which statement about the Hubble telescope is true?"),
        options: bi(["Kosmik teleskopdur və 1990-cı ildən işləyir", "Radioteleskopdur", "Günəş teleskopudur", "Yerdə yerləşir"], ["It is a space telescope operating since 1990", "It is a radio telescope", "It is a solar telescope", "It is on the ground"]), correct: 0, explain: bi("Hubble 1990-cı ildə orbitə buraxılıb.", "Hubble was launched into orbit in 1990.") }
    ],
    logic: [
      { q: bi("p ∧ q nə zaman yalandır?", "When is p ∧ q false?"),
        options: bi(["Ən azı biri yalan olduqda", "Hər ikisi doğru olduqda", "Həmişə doğru olduqda", "Heç vaxt"], ["When at least one is false", "When both are true", "Whenever it is true", "Never"]), correct: 0, explain: bi("AND yalnız hər iki tərəf doğru olduqda doğrudur.", "AND is true only when both sides are true.") },
      { q: bi("p → q doğrudur və p doğrudur. Bu nəyi bildirir?", "p → q is true and p is true. What follows?"),
        options: bi(["q mütləq doğrudur (modus ponens)", "q yalandır", "q-nun dəyəri bilinmir", "p yalandır"], ["q must be true (modus ponens)", "q is false", "q's value is unknown", "p is false"]), correct: 0, explain: bi("Modus ponens: p və p→q doğrudursa, q doğrudur.", "Modus ponens: if p and p→q are true, q is true.") },
      { q: bi("Kontrmisal nədir?", "What is a counterexample?"),
        options: bi(["Ümumi iddianı pozan nümunə", "Təsadüfi məlumat", "Ehtimal", "Qrafik"], ["An example that breaks a general claim", "Random data", "A probability", "A graph"]), correct: 0, explain: bi("Bir pozucu nümunə ümumi iddianı təkzib edir.", "One breaking example refutes a general claim.") },
      { q: bi("Şəxsə hücum (ad hominem) nədir?", "What is ad hominem?"),
        options: bi(["Argumenti yox, insanı hədəf almaq", "Nümunə gətirmək", "Tərif vermək", "Sübut etmək"], ["Attacking the person instead of the argument", "Giving an example", "Giving a definition", "Proving something"]), correct: 0, explain: bi("Fikrin özü yox, müəllifi hədəf alınır.", "The target is the author rather than the argument.") },
      { q: bi("Ziddiyyətlə sübutda nə edilir?", "What is done in proof by contradiction?"),
        options: bi(["Fərziyyənin əksi ziddiyyət yaradır", "Təcrübə aparılır", "Ehtimal hesablanır", "Sayma aparılır"], ["The opposite of the claim leads to a contradiction", "An experiment is run", "A probability is computed", "Counting is done"]), correct: 0, explain: bi("Əks fərziyyə ziddiyyət yaradırsa, əsl iddia doğrudur.", "If the opposite leads to a contradiction, the original claim holds.") },
      { q: bi("Qərar matrisində çəkinin rolu nədir?", "What is the role of a weight in a decision matrix?"),
        options: bi(["Meyarın əhəmiyyətini göstərmək", "Qiyməti təyin etmək", "Vaxtı ölçmək", "Rəngi seçmək"], ["To show a criterion's importance", "To set the price", "To measure time", "To choose a colour"]), correct: 0, explain: bi("Çəki meyarın nəticəyə təsirini müəyyən edir.", "A weight determines how much a criterion affects the result.") },
      { q: bi("Ehtimalı 0.7 olan 100 AZN qazanc gözlənilən dəyərdə nəyə bərabərdir (digər nəticə 0)?", "What is the expected value of 100 AZN with probability 0.7 (otherwise 0)?"),
        options: bi(["70 AZN", "100 AZN", "30 AZN", "50 AZN"], ["70 AZN", "100 AZN", "30 AZN", "50 AZN"]), correct: 0, explain: bi("0.7 × 100 = 70 AZN.", "0.7 × 100 = 70 AZN.") },
      { q: bi("\"Hər A B-dir, C A-dır, deməli C B-dir\" hansı qaydadır?", "\"All A are B, C is A, so C is B\" is which rule?"),
        options: bi(["Silogizm (deduksiya)", "İnduksiya", "Post hoc", "Şəxsə hücum"], ["A syllogism (deduction)", "Induction", "Post hoc", "Ad hominem"]), correct: 0, explain: bi("Silogizm deduktiv nəticə qaydasıdır.", "A syllogism is a deductive inference rule.") },
      { q: bi("XOR (eksklüziv OR) nə deməkdir?", "What does XOR (exclusive OR) mean?"),
        options: bi(["Yalnız biri doğru ola bilər", "Hər ikisi doğru ola bilər", "Heç biri doğru deyil", "Həmişə doğrudur"], ["Exactly one can be true", "Both can be true", "Neither is true", "Always true"]), correct: 0, explain: bi("XOR-da hər ikisinin eyni anda doğru olması istisnadır.", "XOR excludes the case where both are true.") },
      { q: bi("Sürüşkən yamac nədir?", "What is a slippery slope?"),
        options: bi(["Kiçik addımların qaçılmaz fəlakətə aparacağı iddiası (sübutsuz)", "Nüfura müraciət", "Tərif", "Riyazi induksiya"], ["An unproven claim that small steps inevitably lead to disaster", "An appeal to authority", "A definition", "Mathematical induction"]), correct: 0, explain: bi("Hər halqa ayrıca sübut olunmalıdır.", "Each link must be proven separately.") }
    ]
  };

  const PROGRAMS = [
    {
      id: "astro", code: "IC-LH-AST", level: "EXPLORER", published: true,
      title: bi("Astronomiya və Kosmos Əsasları", "Astronomy and Space Fundamentals"),
      tagline: bi("Göy cisimlərini tanımaq və onları özünüz müşahidə etmək", "Learn the sky and observe it for yourself"),
      description: bi("Səmanın necə işlədiyini, ulduzların həyatını, Günəş sistemini və müşahidə üsullarını əhatə edən həvəskar proqramı.",
                      "A hobbyist programme covering how the sky works, the life of stars, the Solar System and observing techniques."),
      hours: 48,
      subjects: ["ast-101", "ast-102", "ast-103", "ast-104"],
      roles: ["Həvəskar astronom", "Müşahidə klubu üzvü", "Elm təbliğatçısı"],
      finalTest: PROGRAM_FINALS.astro
    },
    {
      id: "logic", code: "IC-LH-LOG", level: "EXPLORER", published: true,
      title: bi("Məntiq və Düşüncə Təlimi", "Logic and Critical Thinking"),
      tagline: bi("Daha aydın düşünmək, səhv mühakimələri tanımaq və düzgün sübut qurmaq", "Think more clearly, spot faulty reasoning and build sound proofs"),
      description: bi("Məntiqi bağlayıcılar, məntiqi yanlışlar, sübut üsulları və qərar qəbulu üzrə praktiki proqram.",
                      "A practical programme on logical connectives, fallacies, proof methods and decision-making."),
      hours: 48,
      subjects: ["log-101", "log-102", "log-103", "log-104"],
      roles: ["Analitik düşünən", "Mübahisə təhlilçisi", "Problem həlledici"],
      finalTest: PROGRAM_FINALS.logic
    }
  ];

  PROGRAMS.forEach(p => {
    const fin = spreadQuiz(p.finalTest, p.id + "-pf");
    p.finalTest = fin;
    if (!DB.programs.find(x => x.id === p.id)) DB.programs.push(p);
  });
})();
