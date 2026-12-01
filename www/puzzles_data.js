const CURATED_PUZZLES = [
  {
    "topic": "rules_basics",
    "topic_label": "1. Temel Kurallar & Özel Hamleler",
    "difficulty": "Kolay",
    "elo": 750,
    "title": "Geçerken Alma (En Passant)",
    "prompt": "Siyah az önce d7-d5 oynadı. Beyaz 'geçerken alma' kuralıyla nasıl yanıt verebilir?",
    "fen": "4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1",
    "best_uci": "e5d6",
    "solution_tr": "1. exd6",
    "solution_en": "1. exd6",
    "explanation": "Rakip piyon iki kare sürüp yanımıza geldiğinde, hemen bir sonraki hamlede çaprazdan arkasındaki kareye (d6) geçerek alabiliriz.",
    "solution": "1. exd6 (1. exd6)",
    "turn": "w",
    "line": [
      {
        "uci": "e5d6",
        "san": "exd6"
      }
    ]
  },
  {
    "topic": "rules_basics",
    "topic_label": "1. Temel Kurallar & Özel Hamleler",
    "difficulty": "Kolay",
    "elo": 700,
    "title": "Kısa Rok (0-0)",
    "prompt": "Beyaz oynar. Şahı güvene almak ve kaleyi oyuna sokmak için kısa rok yapın.",
    "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
    "best_uci": "e1g1",
    "solution_tr": "1. 0-0",
    "solution_en": "1. O-O",
    "explanation": "Şah iki kare sağa (g1) gider, h1 kalesi şahın üzerinden f1'e atlar.",
    "solution": "1. 0-0 (1. O-O)",
    "turn": "w",
    "line": [
      {
        "uci": "e1g1",
        "san": "O-O"
      }
    ]
  },
  {
    "topic": "rules_basics",
    "topic_label": "1. Temel Kurallar & Özel Hamleler",
    "difficulty": "Kolay",
    "elo": 750,
    "title": "Uzun Rok (0-0-0)",
    "prompt": "Beyaz oynar. Vezir kanadına uzun rok yaparak kaleyi açık d1 hattına getirin.",
    "fen": "r3k2r/pppq1ppp/2np1n2/2b1p3/4P3/2NP1N2/PPPQ1PPP/R3K2R w KQkq - 0 1",
    "best_uci": "e1c1",
    "solution_tr": "1. 0-0-0",
    "solution_en": "1. O-O-O",
    "explanation": "Uzun rokta şah c1 karesine, a1 kalesi ise d1 karesine geçer.",
    "solution": "1. 0-0-0 (1. O-O-O)",
    "turn": "w",
    "line": [
      {
        "uci": "e1c1",
        "san": "O-O-O"
      }
    ]
  },
  {
    "topic": "rules_basics",
    "topic_label": "1. Temel Kurallar & Özel Hamleler",
    "difficulty": "Kolay",
    "elo": 800,
    "title": "Piyon Terfisi (Vezir Çıkma)",
    "prompt": "Beyaz oynar, piyonu vezire terfi ettirerek mat eder.",
    "fen": "k7/4P3/1K6/8/8/8/8/8 w - - 0 1",
    "best_uci": "e7e8q",
    "solution_tr": "1. e8=V#",
    "solution_en": "1. e8=Q#",
    "explanation": "8. yataya ulaşan piyon vezire terfi ederek şahı köşede mat eder.",
    "solution": "1. e8=V# (1. e8=Q#)",
    "turn": "w",
    "line": [
      {
        "uci": "e7e8q",
        "san": "e8=Q#"
      }
    ]
  },
  {
    "topic": "rules_basics",
    "topic_label": "1. Temel Kurallar & Özel Hamleler",
    "difficulty": "Kolay",
    "elo": 800,
    "title": "Pat ve Beraberlik Kuralları",
    "prompt": "Siyah şah tehdit altında değil ama oynayacak hiçbir yasal hamlesi yok. Bu durum ne olarak adlandırılır?",
    "fen": "7k/5Q2/6K1/8/8/8/8/8 b - - 0 1",
    "options": [
      "A) Mat — Beyaz kazanır",
      "B) Pat — Oyun berabere biter",
      "C) Üç hamle tekrarı",
      "D) Geçerken alma"
    ],
    "correct_option": "B",
    "best_uci": "",
    "solution_tr": "Doğru Şık: B (Pat)",
    "solution_en": "Correct: B (Stalemate)",
    "explanation": "Sırası gelen tarafın şahı tehdit altında değilse ve hiçbir yasal hamlesi yoksa oyun Pat ile berabere biter.",
    "solution": "Doğru Şık: B (Pat) (Correct: B (Stalemate))",
    "turn": "b",
    "line": []
  },
  {
    "topic": "rules_basics",
    "topic_label": "1. Temel Kurallar & Özel Hamleler",
    "difficulty": "Kolay",
    "elo": 800,
    "title": "Satranç Notasyonu ve Tahta Yapısı",
    "prompt": "Cebirsel notasyonda 'Af3+' ve '0-0-0' ifadeleri sırasıyla ne anlama gelir?",
    "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    "options": [
      "A) At f3'e gider ve mat eder / Kısa rok",
      "B) At f3'e gider ve şah çeker / Uzun rok",
      "C) Fil f3'e gider / Piyon terfisi",
      "D) At f3'te taş alır / Beraberlik teklifi"
    ],
    "correct_option": "B",
    "best_uci": "",
    "solution_tr": "Doğru Şık: B",
    "solution_en": "Correct: B",
    "explanation": "'+' işareti şah çekildiğini, '#' matı, '0-0' kısa roku, '0-0-0' ise uzun roku gösterir.",
    "solution": "Doğru Şık: B (Correct: B)",
    "turn": "w",
    "line": []
  },
  {
    "topic": "mate_patterns",
    "topic_label": "2. Temel Mat Kalıpları",
    "difficulty": "Kolay",
    "elo": 850,
    "title": "Koridor Matı",
    "prompt": "Beyaz oynar, 1 hamlede mat.",
    "fen": "6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1",
    "best_uci": "a1a8",
    "solution_tr": "1. Ka8#",
    "solution_en": "1. Ra8#",
    "explanation": "Siyah şah kendi piyonlarının arkasında sıkışmıştır; kale 8. yataya inerek koridor matı yapar.",
    "solution": "1. Ka8# (1. Ra8#)",
    "turn": "w",
    "line": [
      {
        "uci": "a1a8",
        "san": "Ra8#"
      }
    ]
  },
  {
    "topic": "mate_patterns",
    "topic_label": "2. Temel Mat Kalıpları",
    "difficulty": "Kolay",
    "elo": 850,
    "title": "Çoban Matı",
    "prompt": "Beyaz oynar, 1 hamlede mat.",
    "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
    "best_uci": "h5f7",
    "solution_tr": "1. Vxf7#",
    "solution_en": "1. Qxf7#",
    "explanation": "c4 fili f7 karesini desteklediği için vezir f7 piyonunu alarak mat eder.",
    "solution": "1. Vxf7# (1. Qxf7#)",
    "turn": "w",
    "line": [
      {
        "uci": "h5f7",
        "san": "Qxf7#"
      }
    ]
  },
  {
    "topic": "mate_patterns",
    "topic_label": "2. Temel Mat Kalıpları",
    "difficulty": "Kolay",
    "elo": 900,
    "title": "İki Kale (Merdiven) Matı",
    "prompt": "Beyaz oynar, 1 hamlede mat.",
    "fen": "3k4/6R1/8/8/8/8/8/R3K3 w - - 0 1",
    "best_uci": "a1a8",
    "solution_tr": "1. Ka8#",
    "solution_en": "1. Ra8#",
    "explanation": "İki kale sırayla yatayları keserek rakip şahı kenarda mat eder.",
    "solution": "1. Ka8# (1. Ra8#)",
    "turn": "w",
    "line": [
      {
        "uci": "a1a8",
        "san": "Ra8#"
      }
    ]
  },
  {
    "topic": "mate_patterns",
    "topic_label": "2. Temel Mat Kalıpları",
    "difficulty": "Kolay",
    "elo": 950,
    "title": "Boğmaca Matı",
    "prompt": "Beyaz oynar, 1 hamlede mat.",
    "fen": "6rk/6pp/8/6N1/8/8/6PP/6K1 w - - 0 1",
    "best_uci": "g5f7",
    "solution_tr": "1. Af7#",
    "solution_en": "1. Nf7#",
    "explanation": "Siyah şah kendi taşları arasında sıkışmıştır; at f7'den boğmaca matı yapar.",
    "solution": "1. Af7# (1. Nf7#)",
    "turn": "w",
    "line": [
      {
        "uci": "g5f7",
        "san": "Nf7#"
      }
    ]
  },
  {
    "topic": "mate_patterns",
    "topic_label": "2. Temel Mat Kalıpları",
    "difficulty": "Orta",
    "elo": 1350,
    "title": "Vezir Fedalı Koridor Matı (2 Hamle)",
    "prompt": "Beyaz oynar, 2 hamlede mat.",
    "fen": "3r2k1/5ppp/8/8/8/8/4QPPP/4R1K1 w - - 0 1",
    "best_uci": "e2e8",
    "solution_tr": "1. Ve8+ Kxe8 2. Kxe8#",
    "solution_en": "1. Qe8+ Rxe8 2. Rxe8#",
    "explanation": "Vezir fedası siyah kaleyi e8'e çeker, ardından e1 kalesi mat eder.",
    "solution": "1. Ve8+ Kxe8 2. Kxe8# (1. Qe8+ Rxe8 2. Rxe8#)",
    "turn": "w",
    "line": [
      {
        "uci": "e2e8",
        "san": "Qe8+"
      },
      {
        "uci": "d8e8",
        "san": "Rxe8"
      },
      {
        "uci": "e1e8",
        "san": "Rxe8#"
      }
    ]
  },
  {
    "topic": "mate_patterns",
    "topic_label": "2. Temel Mat Kalıpları",
    "difficulty": "Orta",
    "elo": 1400,
    "title": "Opera Matı (2 Hamle)",
    "prompt": "Beyaz oynar, 2 hamlede mat.",
    "fen": "4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 1",
    "best_uci": "b3b8",
    "solution_tr": "1. Vb8+ Axb8 2. Kd8#",
    "solution_en": "1. Qb8+ Nxb8 2. Rd8#",
    "explanation": "Vezir fedası d7 atını saptırır ve kale d8'den mat eder.",
    "solution": "1. Vb8+ Axb8 2. Kd8# (1. Qb8+ Nxb8 2. Rd8#)",
    "turn": "w",
    "line": [
      {
        "uci": "b3b8",
        "san": "Qb8+"
      },
      {
        "uci": "d7b8",
        "san": "Nxb8"
      },
      {
        "uci": "d1d8",
        "san": "Rd8#"
      }
    ]
  },
  {
    "topic": "mate_patterns",
    "topic_label": "2. Temel Mat Kalıpları",
    "difficulty": "Zor",
    "elo": 1650,
    "title": "Çift Kale Koridor Fedası (3 Hamle)",
    "prompt": "Beyaz oynar, 3 hamlede mat.",
    "fen": "r2r2k1/5ppp/8/1Q6/8/8/4RPPP/4R1K1 w - - 0 1",
    "best_uci": "e2e8",
    "solution_tr": "1. Ke8+ Kxe8 2. Kxe8+ Kxe8 3. Vxe8#",
    "solution_en": "1. Re8+ Rxe8 2. Rxe8+ Rxe8 3. Qxe8#",
    "explanation": "İki kale sırayla e8'de feda edilir, son darbeyi vezir vurur.",
    "solution": "1. Ke8+ Kxe8 2. Kxe8+ Kxe8 3. Vxe8# (1. Re8+ Rxe8 2. Rxe8+ Rxe8 3. Qxe8#)",
    "turn": "w",
    "line": [
      {
        "uci": "e2e8",
        "san": "Re8+"
      },
      {
        "uci": "d8e8",
        "san": "Rxe8"
      },
      {
        "uci": "e1e8",
        "san": "Rxe8+"
      },
      {
        "uci": "a8e8",
        "san": "Rxe8"
      },
      {
        "uci": "b5e8",
        "san": "Qxe8#"
      }
    ]
  },
  {
    "topic": "tactics_fork_skewer",
    "topic_label": "2. Çatal, Şiş ve Açmaz",
    "difficulty": "Kolay",
    "elo": 950,
    "title": "At Çatalı (Çifte Saldırı)",
    "prompt": "Beyaz oynar, vezir kazanır.",
    "fen": "r3k2r/5ppp/8/1q6/4N3/8/5PPP/4R1K1 w kq - 0 1",
    "best_uci": "e4d6",
    "solution_tr": "1. Ad6+",
    "solution_en": "1. Nd6+",
    "explanation": "At d6 karesinden hem e8 şahına hem b5 vezirine aynı anda saldırır.",
    "solution": "1. Ad6+ (1. Nd6+)",
    "turn": "w",
    "line": [
      {
        "uci": "e4d6",
        "san": "Nd6+"
      }
    ]
  },
  {
    "topic": "tactics_fork_skewer",
    "topic_label": "2. Çatal, Şiş ve Açmaz",
    "difficulty": "Kolay",
    "elo": 950,
    "title": "Piyon Çatalı",
    "prompt": "Beyaz oynar, taş kazanır.",
    "fen": "4k3/8/8/2n1b3/8/3P4/4P3/4K3 w - - 0 1",
    "best_uci": "d3d4",
    "solution_tr": "1. d4",
    "solution_en": "1. d4",
    "explanation": "d4 piyonu hem c5 atına hem e5 filine aynı anda saldırır.",
    "solution": "1. d4 (1. d4)",
    "turn": "w",
    "line": [
      {
        "uci": "d3d4",
        "san": "d4"
      }
    ]
  },
  {
    "topic": "tactics_fork_skewer",
    "topic_label": "2. Çatal, Şiş ve Açmaz",
    "difficulty": "Kolay",
    "elo": 1000,
    "title": "Fil Şişi (Dizme)",
    "prompt": "Beyaz oynar, kale kazanır.",
    "fen": "8/5r2/8/3k4/8/8/6PP/1B4K1 w - - 0 1",
    "best_uci": "b1a2",
    "solution_tr": "1. Fa2+",
    "solution_en": "1. Ba2+",
    "explanation": "Fil a2-g8 çaprazından şah çeker; şah kaçınca arkasındaki f7 kalesi düşer.",
    "solution": "1. Fa2+ (1. Ba2+)",
    "turn": "w",
    "line": [
      {
        "uci": "b1a2",
        "san": "Ba2+"
      }
    ]
  },
  {
    "topic": "tactics_fork_skewer",
    "topic_label": "2. Çatal, Şiş ve Açmaz",
    "difficulty": "Orta",
    "elo": 1250,
    "title": "Kısmi Açmazdan Yararlanma",
    "prompt": "Beyaz oynar, açmazdaki ata baskıyı artırarak taş kazanır.",
    "fen": "3q2k1/5ppp/5n2/6B1/8/2N5/5PPP/6K1 w - - 0 1",
    "best_uci": "c3d5",
    "solution_tr": "1. Ad5",
    "solution_en": "1. Nd5",
    "explanation": "f6 atı d8 veziri önünde kısmi açmazdadır; Ad5 hamlesi açmazdaki taşa yüklenir.",
    "solution": "1. Ad5 (1. Nd5)",
    "turn": "w",
    "line": [
      {
        "uci": "c3d5",
        "san": "Nd5"
      }
    ]
  },
  {
    "topic": "tactics_fork_skewer",
    "topic_label": "2. Çatal, Şiş ve Açmaz",
    "difficulty": "Orta",
    "elo": 1300,
    "title": "Tam (Mutlak) Açmaz",
    "prompt": "Beyaz oynar, mutlak açmazdaki veziri hedefler.",
    "fen": "4k3/4q3/8/8/8/8/4R3/1B4K1 w - - 0 1",
    "best_uci": "b1f5",
    "solution_tr": "1. Ff5 (veya 1. Kxe7+)",
    "solution_en": "1. Bf5",
    "explanation": "e7 veziri e8 şahına karşı mutlak açmazdadır; hiçbir yöne kaçamaz.",
    "solution": "1. Ff5 (veya 1. Kxe7+) (1. Bf5)",
    "turn": "w",
    "line": [
      {
        "uci": "b1f5",
        "san": "Bf5"
      }
    ]
  },
  {
    "topic": "tactics_advanced",
    "topic_label": "2. Saptırma, Ara Hamle ve Feda",
    "difficulty": "Zor",
    "elo": 1500,
    "title": "Saptırma (Deflection)",
    "prompt": "Beyaz oynar, savunma taşını saptırarak vezir kazanır.",
    "fen": "3r2k1/2q2ppp/8/8/8/8/2Q2PPP/3R2K1 w - - 0 1",
    "best_uci": "d1d8",
    "solution_tr": "1. Kxd8+ Vxd8 2. Vxc7",
    "solution_en": "1. Rxd8+ Qxd8 2. Qxc7",
    "explanation": "1. Kxd8+ siyah veziri c7'yi korumaktan saptırır.",
    "solution": "1. Kxd8+ Vxd8 2. Vxc7 (1. Rxd8+ Qxd8 2. Qxc7)",
    "turn": "w",
    "line": [
      {
        "uci": "d1d8",
        "san": "Rxd8+"
      },
      {
        "uci": "c7d8",
        "san": "Qxd8"
      },
      {
        "uci": "c2c7",
        "san": "Qxc7"
      }
    ]
  },
  {
    "topic": "tactics_advanced",
    "topic_label": "2. Saptırma, Ara Hamle ve Feda",
    "difficulty": "Orta",
    "elo": 1350,
    "title": "Savunmasız Taş ve Açarak Şah",
    "prompt": "Beyaz oynar, açarak şah ile savunmasız veziri alır.",
    "fen": "4k3/8/7q/4N3/8/8/5PPP/4R1K1 w - - 0 1",
    "best_uci": "e5f7",
    "solution_tr": "1. Af7+",
    "solution_en": "1. Nf7+",
    "explanation": "At e5'ten ayrılarak e1 kalesinin şah çekmesini sağlar ve korumasız h6 vezirine saldırır.",
    "solution": "1. Af7+ (1. Nf7+)",
    "turn": "w",
    "line": [
      {
        "uci": "e5f7",
        "san": "Nf7+"
      }
    ]
  },
  {
    "topic": "tactics_advanced",
    "topic_label": "2. Saptırma, Ara Hamle ve Feda",
    "difficulty": "Orta",
    "elo": 1450,
    "title": "Ara Hamle (Zwischenzug)",
    "prompt": "Beyaz oynar, açık e-hattından ara şah çekerek tempo kazanır.",
    "fen": "r2qk2r/ppp2ppp/2n5/3p4/3P4/2B5/PPP2PPP/R2Q1RK1 w kq - 0 1",
    "best_uci": "f1e1",
    "solution_tr": "1. Ke1+",
    "solution_en": "1. Re1+",
    "explanation": "Açık hattan şah çekerek rakibi savunmaya zorlamak ve inisiyatif almak ara hamle tekniğidir.",
    "solution": "1. Ke1+ (1. Re1+)",
    "turn": "w",
    "line": [
      {
        "uci": "f1e1",
        "san": "Re1+"
      }
    ]
  },
  {
    "topic": "tactics_advanced",
    "topic_label": "2. Saptırma, Ara Hamle ve Feda",
    "difficulty": "Zor",
    "elo": 1600,
    "title": "Kalite Fedası (Kale vs Fil/At)",
    "prompt": "Beyaz oynar. Şah kanadını parçalamak için hangi kalite fedasını yapar?",
    "fen": "2r2rk1/1p3ppp/p2p4/4p3/4P3/2N2R2/PPP3PP/2Q3K1 w - - 0 1",
    "options": [
      "A) 1. Kf6 ile g7 piyonuna ve şah kanadına baskı kurmak",
      "B) 1. Kf1 ile geri çekilmek",
      "C) 1. h3 oynamak",
      "D) 1. a3 oynamak"
    ],
    "correct_option": "A",
    "best_uci": "",
    "solution_tr": "Doğru Şık: A",
    "solution_en": "Correct: A",
    "explanation": "Kaleyi fil veya ata feda ederek rakip şahın önündeki piyon siperini yıkmaya kalite fedası denir.",
    "solution": "Doğru Şık: A (Correct: A)",
    "turn": "w",
    "line": []
  },
  {
    "topic": "openings_principles",
    "topic_label": "3. Açılış İlkeleri & Repertuvar",
    "difficulty": "Kolay",
    "elo": 900,
    "title": "Açılışın Üç Temel Hedefi",
    "prompt": "Satranç açılışında uyulması gereken üç temel prensip hangisidir?",
    "fen": "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1",
    "options": [
      "A) Veziri erken çıkmak, kenar piyonlarını sürmek, rok atmamak",
      "B) Merkezi kontrol etmek, taşları geliştirmek, şahı güvene almak (rok)",
      "C) Sadece atlarla oynamak, fillerden vazgeçmek, merkezden kaçmak",
      "D) Tüm piyonları 4. yataya dizmek"
    ],
    "correct_option": "B",
    "best_uci": "",
    "solution_tr": "Doğru Şık: B",
    "solution_en": "Correct: B",
    "explanation": "Açılışın 3 altın kuralı: Merkez kontrolü (e4/d4/e5/d5), hafif taşların hızlı gelişimi ve erken rok.",
    "solution": "Doğru Şık: B (Correct: B)",
    "turn": "b",
    "line": []
  },
  {
    "topic": "openings_principles",
    "topic_label": "3. Açılış İlkeleri & Repertuvar",
    "difficulty": "Kolay",
    "elo": 1050,
    "title": "İspanyol Açılışı (Ruy Lopez)",
    "prompt": "1.e4 e5 2.Af3 Ac6 3.Fb5 a6 — Beyaz fil nasıl devam etmelidir?",
    "fen": "r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4",
    "best_uci": "b5a4",
    "solution_tr": "4. Fa4",
    "solution_en": "4. Ba4",
    "explanation": "Morphy Savunması'na karşı fili a4'e çekmek açmaz baskısını korur.",
    "solution": "4. Fa4 (4. Ba4)",
    "turn": "w",
    "line": [
      {
        "uci": "b5a4",
        "san": "Ba4"
      }
    ]
  },
  {
    "topic": "openings_principles",
    "topic_label": "3. Açılış İlkeleri & Repertuvar",
    "difficulty": "Kolay",
    "elo": 1050,
    "title": "Sicilya Savunması (Yarı Açık Oyun)",
    "prompt": "1.e4 c5 2.Af3 d6 — Beyaz merkez için hangi hamleyi yapmalıdır?",
    "fen": "rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3",
    "best_uci": "d2d4",
    "solution_tr": "3. d4",
    "solution_en": "3. d4",
    "explanation": "Açık Sicilya'da 3. d4 hamlesiyle merkez açılır.",
    "solution": "3. d4 (3. d4)",
    "turn": "w",
    "line": [
      {
        "uci": "d2d4",
        "san": "d4"
      }
    ]
  },
  {
    "topic": "openings_principles",
    "topic_label": "3. Açılış İlkeleri & Repertuvar",
    "difficulty": "Kolay",
    "elo": 1050,
    "title": "Fransız Savunması",
    "prompt": "1.e4 e6 2.d4 d5 3.e5 — Siyahın merkez piyon zincirine karşı ana hamlesi nedir?",
    "fen": "rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3",
    "best_uci": "c7c5",
    "solution_tr": "3... c5",
    "solution_en": "3... c5",
    "explanation": "3... c5 hamlesi beyazın d4 piyonuna saldırarak merkezde karşı oyun başlatır.",
    "solution": "3... c5 (3... c5)",
    "turn": "b",
    "line": [
      {
        "uci": "c7c5",
        "san": "c5"
      }
    ]
  },
  {
    "topic": "openings_principles",
    "topic_label": "3. Açılış İlkeleri & Repertuvar",
    "difficulty": "Orta",
    "elo": 1250,
    "title": "İngiliz Açılışı ve Hint Savunmaları",
    "prompt": "1.c4 veya 1.d4 Af6 2.c4 g6 ile başlayan sistemler hangi açılış grubuna girer?",
    "fen": "rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3",
    "options": [
      "A) Açık oyunlar (1.e4 e5)",
      "B) Kapalı / Hint Savunmaları (Şah Hint, Grünfeld) ve Kanat Açılışları",
      "C) Yarı açık Sicilya varyantları",
      "D) Çoban matı sistemleri"
    ],
    "correct_option": "B",
    "best_uci": "",
    "solution_tr": "Doğru Şık: B",
    "solution_en": "Correct: B",
    "explanation": "1.d4 Af6 ile başlayan sistemler Hint Savunmaları, 1.c4 ise İngiliz Açılışı olarak adlandırılır.",
    "solution": "Doğru Şık: B (Correct: B)",
    "turn": "w",
    "line": []
  },
  {
    "topic": "openings_traps",
    "topic_label": "3. Açılış Tuzakları & Erken Saldırılar",
    "difficulty": "Orta",
    "elo": 1350,
    "title": "Légal Tuzağı",
    "prompt": "1.e4 e5 2.Af3 Ac6 3.Fc4 d6 4.Ac3 Fg4 5.h3 Fh5? — Beyaz oynar, kazanç elde eder!",
    "fen": "r2qkbnr/ppp2ppp/2np4/4p2b/2B1P3/2N2N1P/PPPP1PP1/R1BQK2R w KQkq - 1 6",
    "best_uci": "f3e5",
    "solution_tr": "6. Axe5! Fxd1 7. Fxf7+ Şe7 8. Ad5#",
    "solution_en": "6. Nxe5! Bxd1 7. Bxf7+ Ke7 8. Nd5#",
    "explanation": "Vezir fedası sonrası 3 hamlede güzel bir açılış matı gerçekleşir.",
    "solution": "6. Axe5! Fxd1 7. Fxf7+ Şe7 8. Ad5# (6. Nxe5! Bxd1 7. Bxf7+ Ke7 8. Nd5#)",
    "turn": "w",
    "line": [
      {
        "uci": "f3e5",
        "san": "Nxe5"
      }
    ]
  },
  {
    "topic": "openings_traps",
    "topic_label": "3. Açılış Tuzakları & Erken Saldırılar",
    "difficulty": "Orta",
    "elo": 1350,
    "title": "Damiano Savunması Tuzağı",
    "prompt": "1.e4 e5 2.Af3 f6? — Beyaz siyahın zayıflayan şah kanadını nasıl cezalandırır?",
    "fen": "rnbqkbnr/pppp2pp/5p2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 3",
    "best_uci": "f3e5",
    "solution_tr": "3. Axe5! fxe5 4. Vh5+",
    "solution_en": "3. Nxe5! fxe5 4. Qh5+",
    "explanation": "f6 piyonu sürüldüğü için 3. Axe5! feda hamlesi yıkıcı bir şah saldırısı başlatır.",
    "solution": "3. Axe5! fxe5 4. Vh5+ (3. Nxe5! fxe5 4. Qh5+)",
    "turn": "w",
    "line": [
      {
        "uci": "f3e5",
        "san": "Nxe5"
      }
    ]
  },
  {
    "topic": "openings_traps",
    "topic_label": "3. Açılış Tuzakları & Erken Saldırılar",
    "difficulty": "Orta",
    "elo": 1400,
    "title": "Vezir Gambiti Tuzağı",
    "prompt": "1.d4 d5 2.c4 e6 3.Ac3 Af6 4.Fg5 Abd7 5.cxd5 exd5 6.Axd5? — Siyah nasıl cezalandırır?",
    "fen": "r1bqkb1r/pppn1ppp/5n2/3N2B1/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 6",
    "best_uci": "f6d5",
    "solution_tr": "6... Axd5! 7. Fxd8 Fb4+",
    "solution_en": "6... Nxd5! 7. Bxd8 Bb4+",
    "explanation": "6... Axd5! sonrası 7... Fb4+ şahıyla siyah veziri geri alır ve bir taş önde kalır.",
    "solution": "6... Axd5! 7. Fxd8 Fb4+ (6... Nxd5! 7. Bxd8 Bb4+)",
    "turn": "b",
    "line": [
      {
        "uci": "f6d5",
        "san": "Nxd5"
      }
    ]
  },
  {
    "topic": "openings_traps",
    "topic_label": "3. Açılış Tuzakları & Erken Saldırılar",
    "difficulty": "Zor",
    "elo": 1550,
    "title": "Nuh'un Gemisi Tuzağı (Noah's Ark)",
    "prompt": "İspanyol Açılışı'nda beyaz vezir d4'teyken siyah b3 filini nasıl düşürür?",
    "fen": "r1bqkbnr/2p2ppp/p2p4/1p6/3QP3/1B6/PPP2PPP/RNB1K2R b KQkq - 0 8",
    "best_uci": "c7c5",
    "solution_tr": "8... c5! 9. Vd5 Fe6 10. Vc6+ Fd7 11. Vd5 c4",
    "solution_en": "8... c5! 9. Qd5 Be6",
    "explanation": "c5-c4 sürüşü beyaz fili tuzağa düşürür.",
    "solution": "8... c5! 9. Vd5 Fe6 10. Vc6+ Fd7 11. Vd5 c4 (8... c5! 9. Qd5 Be6)",
    "turn": "b",
    "line": [
      {
        "uci": "c7c5",
        "san": "c5"
      }
    ]
  },
  {
    "topic": "middlegame_pawns",
    "topic_label": "4. Piyon Yapısı & Zayıf Kareler",
    "difficulty": "Orta",
    "elo": 1350,
    "title": "İzole Piyon ve Karakol (Outpost)",
    "prompt": "Siyahın d5'te izole piyonu var. Beyaz d4 karesini nasıl kullanmalıdır?",
    "fen": "r2q1rk1/pp3ppp/2n1pn2/3p4/8/2N1PN2/PP2BPPP/R2Q1RK1 w - - 0 1",
    "options": [
      "A) d4 karesine bir at veya taş yerleştirerek güçlü bir karakol kurmak",
      "B) d4 karesini boş bırakmak",
      "C) Şahı d4'e yürütmek",
      "D) Tüm taşları değişmeden oyunu bitirmek"
    ],
    "correct_option": "A",
    "best_uci": "",
    "solution_tr": "Doğru Şık: A",
    "solution_en": "Correct: A",
    "explanation": "İzole piyonun önündeki kare (d4) rakip piyonlarca kovulamayacağı için mükemmel bir karakoldur.",
    "solution": "Doğru Şık: A (Correct: A)",
    "turn": "w",
    "line": []
  },
  {
    "topic": "middlegame_pawns",
    "topic_label": "4. Piyon Yapısı & Zayıf Kareler",
    "difficulty": "Orta",
    "elo": 1400,
    "title": "Azınlık Hücumu & Geri Kalmış Piyon",
    "prompt": "Carlsbad yapısında beyazın b2-b4-b5 sürüşünün temel amacı nedir?",
    "fen": "r2q1rk1/pp1nbppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R w KQ - 0 1",
    "options": [
      "A) Siyahın c6 piyonunda geri kalmış/zayıf piyon oluşturmak",
      "B) Merkez piyonlarını kapatmak",
      "C) Veziri h5'e götürmek",
      "D) Kendi a2 piyonunu zayıflatmak"
    ],
    "correct_option": "A",
    "best_uci": "",
    "solution_tr": "Doğru Şık: A",
    "solution_en": "Correct: A",
    "explanation": "Azınlık hücumu c6'da zayıf piyon veya açık c hattı yaratır.",
    "solution": "Doğru Şık: A (Correct: A)",
    "turn": "w",
    "line": []
  },
  {
    "topic": "middlegame_pawns",
    "topic_label": "4. Piyon Yapısı & Zayıf Kareler",
    "difficulty": "Kolay",
    "elo": 1150,
    "title": "Çift Piyon ve Piyon Zinciri",
    "prompt": "Bir piyon zincirine saldırırken en etkili yöntem hangisidir?",
    "fen": "4k3/pp3ppp/2p5/3p4/3P4/4P3/PP3PPP/4K3 w - - 0 1",
    "options": [
      "A) Zincirin en ucundaki (en ileri) piyonuna saldırmak",
      "B) Zincirin tabanına (en gerideki destek piyonuna) saldırmak",
      "C) Piyonlara hiç dokunmamak",
      "D) Şahı kenara çekmek"
    ],
    "correct_option": "B",
    "best_uci": "",
    "solution_tr": "Doğru Şık: B",
    "solution_en": "Correct: B",
    "explanation": "Nimzowitsch kuralı: Piyon zincirine daima tabanından saldırılır.",
    "solution": "Doğru Şık: B (Correct: B)",
    "turn": "w",
    "line": []
  },
  {
    "topic": "middlegame_strategy",
    "topic_label": "4. Oyun Ortası Plan & Taş Aktivitesi",
    "difficulty": "Orta",
    "elo": 1350,
    "title": "Açık Hat ve 7. Yatay Hakimiyeti",
    "prompt": "Açık hatta yerleştirilen kale bir sonraki aşamada nereye sızmayı hedefler?",
    "fen": "3r2k1/1R3ppp/8/8/8/8/5PPP/6K1 w - - 0 1",
    "options": [
      "A) 1. yataya geri dönmeyi",
      "B) 7. yataya (siyah için 2. yataya) inip piyon ve şaha saldırmayı",
      "C) 4. yatayda beklemeyi",
      "D) a1 köşesine saklanmayı"
    ],
    "correct_option": "B",
    "best_uci": "",
    "solution_tr": "Doğru Şık: B",
    "solution_en": "Correct: B",
    "explanation": "7. yataydaki kale rakip piyonları toplar ve şahı arka yataya hapseder.",
    "solution": "Doğru Şık: B (Correct: B)",
    "turn": "w",
    "line": []
  },
  {
    "topic": "middlegame_strategy",
    "topic_label": "4. Oyun Ortası Plan & Taş Aktivitesi",
    "difficulty": "Kolay",
    "elo": 1150,
    "title": "Fil Çifti ve İyi / Kötü Fil",
    "prompt": "Merkez piyonları beyaz karelerde kilitlenmişse, beyazın elindeki hangi taş daha değerlidir?",
    "fen": "4k3/pp3ppp/2p1p3/3pP3/3P4/2P2N2/PP3PPP/4K1B1 w - - 0 1",
    "options": [
      "A) Kendi piyonlarının arkasında sıkışmış kötü fil",
      "B) Piyonların üzerinden atlayabilen aktif f3 atı",
      "C) a2 piyonu",
      "D) Şahı köşeye kaçırmak"
    ],
    "correct_option": "B",
    "best_uci": "",
    "solution_tr": "Doğru Şık: B",
    "solution_en": "Correct: B",
    "explanation": "Kilitli yapılarda atlar kötü file göre üstündür; açık pozisyonlarda ise fil çifti üstündür.",
    "solution": "Doğru Şık: B (Correct: B)",
    "turn": "w",
    "line": []
  },
  {
    "topic": "middlegame_strategy",
    "topic_label": "4. Oyun Ortası Plan & Taş Aktivitesi",
    "difficulty": "Orta",
    "elo": 1400,
    "title": "Tempo ve İnisiyatif",
    "prompt": "Satrançta 'inisiyatife sahip olmak' ne anlama gelir?",
    "fen": "r1bq1rk1/ppp2ppp/2n2n2/3pp3/1bP1P3/2N2N2/PP1PBPPP/R1BQ1RK1 w - - 0 1",
    "options": [
      "A) Sürekli savunmada kalıp rakibin hamlesini beklemek",
      "B) Tehditler üreterek rakibi savunma hamleleri yapmaya zorlamak",
      "C) Hiç taş değişmemek",
      "D) Süreyi tüketmek"
    ],
    "correct_option": "B",
    "best_uci": "",
    "solution_tr": "Doğru Şık: B",
    "solution_en": "Correct: B",
    "explanation": "İnisiyatif, oyunun yönünü belirleyen ve rakibi sürekli tepki vermeye zorlayan aktif durumdur.",
    "solution": "Doğru Şık: B (Correct: B)",
    "turn": "w",
    "line": []
  },
  {
    "topic": "endgame_kp",
    "topic_label": "5. Temel Şah ve Piyon Sonları",
    "difficulty": "Kolay",
    "elo": 1000,
    "title": "Kare Kuralı",
    "prompt": "Beyaz oynar. Piyon terfi edebilir mi?",
    "fen": "8/8/8/P7/8/8/4k3/7K w - - 0 1",
    "best_uci": "a5a6",
    "solution_tr": "1. a6!",
    "solution_en": "1. a6!",
    "explanation": "Siyah şah 1. a6 sonrası terfi karesine yetişemediği için piyon vezir çıkar.",
    "solution": "1. a6! (1. a6!)",
    "turn": "w",
    "line": [
      {
        "uci": "a5a6",
        "san": "a6"
      }
    ]
  },
  {
    "topic": "endgame_kp",
    "topic_label": "5. Temel Şah ve Piyon Sonları",
    "difficulty": "Orta",
    "elo": 1300,
    "title": "Opozisyon (Karşı Karşıya Gelme)",
    "prompt": "Beyaz oynar, kazanmak için hangi şah hamlesini yapmalıdır?",
    "fen": "4k3/8/4K3/4P3/8/8/8/8 w - - 0 1",
    "best_uci": "e6d6",
    "solution_tr": "1. Şd6 (veya 1. Şf6)",
    "solution_en": "1. Kd6",
    "explanation": "Şah piyonun önündeki kilit kareleri kontrol ederek siyah şahı geri iter.",
    "solution": "1. Şd6 (veya 1. Şf6) (1. Kd6)",
    "turn": "w",
    "line": [
      {
        "uci": "e6d6",
        "san": "Kd6"
      }
    ]
  },
  {
    "topic": "endgame_kp",
    "topic_label": "5. Temel Şah ve Piyon Sonları",
    "difficulty": "Zor",
    "elo": 1550,
    "title": "Uzak Geçer Piyon",
    "prompt": "Beyaz oynar, siyah şahı kanada çekerek nasıl kazanır?",
    "fen": "8/p7/8/1P6/8/5k2/5P2/6K1 w - - 0 1",
    "best_uci": "b5b6",
    "solution_tr": "1. b6! axb6",
    "solution_en": "1. b6! axb6",
    "explanation": "Uzak geçer piyon fedası siyah şahı uzaklaştırır, beyaz şah diğer kanatta kazanır.",
    "solution": "1. b6! axb6 (1. b6! axb6)",
    "turn": "w",
    "line": [
      {
        "uci": "b5b6",
        "san": "b6"
      }
    ]
  },
  {
    "topic": "endgame_pieces",
    "topic_label": "5. Kale, Fil, At ve Vezir Sonları",
    "difficulty": "Zor",
    "elo": 1650,
    "title": "Lucena Pozisyonu (Köprü Kurma)",
    "prompt": "Beyaz oynar, e7 piyonunu terfi ettirmek için hangi kale hamlesini yapar?",
    "fen": "1K6/4P3/8/8/8/8/2rk4/5R2 w - - 0 1",
    "best_uci": "f1f4",
    "solution_tr": "1. Kf4!",
    "solution_en": "1. Rf4!",
    "explanation": "Kale 4. yataya çıkarak siyah kalenin şahlarını kesecek köprüyü kurar.",
    "solution": "1. Kf4! (1. Rf4!)",
    "turn": "w",
    "line": [
      {
        "uci": "f1f4",
        "san": "Rf4"
      }
    ]
  },
  {
    "topic": "endgame_pieces",
    "topic_label": "5. Kale, Fil, At ve Vezir Sonları",
    "difficulty": "Orta",
    "elo": 1450,
    "title": "Philidor Savunması (Kale Finali)",
    "prompt": "Siyah oynar, kale finalinde berabere kalmak için kalesini 6. (3.) yataya getirir.",
    "fen": "8/8/4k3/4P3/8/4K3/r7/5R2 b - - 0 1",
    "best_uci": "a2a6",
    "solution_tr": "1... Ka6",
    "solution_en": "1... Ra6",
    "explanation": "Philidor tekniğinde savunan kale 3./6. yatayda bekleyerek rakip şahın ilerlemesini engeller.",
    "solution": "1... Ka6 (1... Ra6)",
    "turn": "b",
    "line": [
      {
        "uci": "a2a6",
        "san": "Ra6"
      }
    ]
  },
  {
    "topic": "endgame_pieces",
    "topic_label": "5. Kale, Fil, At ve Vezir Sonları",
    "difficulty": "Orta",
    "elo": 1350,
    "title": "Farklı Renkli Filler Sonu",
    "prompt": "Oyun sonunda 1-2 piyon geride kalan taraf için farklı renkli fillerin özelliği nedir?",
    "fen": "8/5k2/4p3/4P3/3B4/8/2b5/4K3 w - - 0 1",
    "options": [
      "A) En yüksek beraberlik şansı sunan oyun sonlarından biridir",
      "B) Her zaman piyon önde olan kesin kazanır",
      "C) Şahlar oynayamaz",
      "D) Filler birbirini alır"
    ],
    "correct_option": "A",
    "best_uci": "",
    "solution_tr": "Doğru Şık: A",
    "solution_en": "Correct: A",
    "explanation": "Farklı renkli filler birbirinin karelerini kontrol edemediği için savunan taraf kolayca blokaj kurup berabere kalabilir.",
    "solution": "Doğru Şık: A (Correct: A)",
    "turn": "w",
    "line": []
  },
  {
    "topic": "endgame_pieces",
    "topic_label": "5. Kale, Fil, At ve Vezir Sonları",
    "difficulty": "Kolay",
    "elo": 1000,
    "title": "Az Taşla Mat (Tek Kale ve Şah)",
    "prompt": "Beyaz oynar. Siyah şahı kenarda tek kale ile mat etmek için doğru hamleyi yapın.",
    "fen": "3k4/8/3K4/8/8/8/8/R7 w - - 0 1",
    "best_uci": "a1a8",
    "solution_tr": "1. Ka8#",
    "solution_en": "1. Ra8#",
    "explanation": "Şahlar opozisyonda karşı karşıyayken kale 8. yataydan tek hamlede mat eder.",
    "solution": "1. Ka8# (1. Ra8#)",
    "turn": "w",
    "line": [
      {
        "uci": "a1a8",
        "san": "Ra8#"
      }
    ]
  },
  {
    "topic": "rules_basics",
    "topic_label": "1. Temel Kurallar & Özel Hamleler",
    "difficulty": "Kolay",
    "elo": 850,
    "title": "Üç Hamle Tekrarı ve 50 Hamle Kuralı",
    "prompt": "Aynı pozisyon tahtada 3 kez tekrarlandığında veya 50 hamle boyunca taş alınmaz/piyon sürülmezse ne olur?",
    "fen": "6k1/5ppp/8/8/8/8/5PPP/6K1 w - - 0 1",
    "options": [
      "A) Beyaz hükmen kazanır",
      "B) Oyuncular beraberlik talep edebilir / oyun berabere biter",
      "C) Süre sıfırlanır",
      "D) Piyonlar geri gider"
    ],
    "correct_option": "B",
    "best_uci": "",
    "solution_tr": "Doğru Şık: B",
    "solution_en": "Correct: B",
    "explanation": "Üç kez aynı konum tekrarı ve 50 hamle kuralı satrançta temel beraberlik kurallarıdır.",
    "solution": "Doğru Şık: B (Correct: B)",
    "turn": "w",
    "line": []
  },
  {
    "topic": "tactics_advanced",
    "topic_label": "2. Saptırma, Ara Hamle ve Feda",
    "difficulty": "Orta",
    "elo": 1450,
    "title": "Aşırı Yükleme (Overloading)",
    "prompt": "Siyah vezir hem d8 kalesini hem f7'yi savunuyor. Beyaz aşırı yüklemeden nasıl yararlanır?",
    "fen": "3r2k1/2q2ppp/8/8/8/8/3Q1PPP/3R2K1 w - - 0 1",
    "best_uci": "d2d8",
    "solution_tr": "1. Vxd8+ Vxd8 2. Kxd8#",
    "solution_en": "1. Qxd8+ Qxd8 2. Rxd8#",
    "explanation": "Siyah vezir tek başına arka yatayı savunmaya aşırı yüklenmiştir; d8'de değişimle mat gelir.",
    "solution": "1. Vxd8+ Vxd8 2. Kxd8# (1. Qxd8+ Qxd8 2. Rxd8#)",
    "turn": "w",
    "line": [
      {
        "uci": "d2d8",
        "san": "Qxd8+"
      },
      {
        "uci": "c7d8",
        "san": "Qxd8"
      },
      {
        "uci": "d1d8",
        "san": "Rxd8#"
      }
    ]
  },
  {
    "topic": "tactics_advanced",
    "topic_label": "2. Saptırma, Ara Hamle ve Feda",
    "difficulty": "Zor",
    "elo": 1600,
    "title": "X-Ray (Röntgen) Saldırısı",
    "prompt": "Beyaz vezir siyah kalenin arkasındaki d8 karesini röntgenliyor. Kazandıran hamle nedir?",
    "fen": "3r2k1/5ppp/8/8/8/3Q4/5PPP/4R1K1 w - - 0 1",
    "best_uci": "d3d8",
    "solution_tr": "1. Vxd8#",
    "solution_en": "1. Qxd8#",
    "explanation": "Vezir doğrudan d8 kalesini alarak arka yataydan mat eder.",
    "solution": "1. Vxd8# (1. Qxd8#)",
    "turn": "w",
    "line": [
      {
        "uci": "d3d8",
        "san": "Qxd8#"
      }
    ]
  },
  {
    "topic": "tactics_fork_skewer",
    "topic_label": "2. Çatal, Şiş ve Açmaz",
    "difficulty": "Orta",
    "elo": 1300,
    "title": "Taş Düşürme (Trapped Piece)",
    "prompt": "Siyah at kenarda sıkıştı. Beyaz oynar, atı düşürür.",
    "fen": "4k3/8/8/8/7n/5P2/6P1/4K3 w - - 0 1",
    "best_uci": "g2g3",
    "solution_tr": "1. g3 (veya 1. Şf2 — h4 atının kaçacak karesi yok)",
    "solution_en": "1. g3",
    "explanation": "h4'teki at f3 ve g2 piyonları yüzünden tüm kaçış karelerini kaybetmiştir.",
    "solution": "1. g3 (veya 1. Şf2 — h4 atının kaçacak karesi yok) (1. g3)",
    "turn": "w",
    "line": [
      {
        "uci": "g2g3",
        "san": "g3"
      }
    ]
  },
  {
    "topic": "mate_patterns",
    "topic_label": "2. Temel Mat Kalıpları",
    "difficulty": "Orta",
    "elo": 1450,
    "title": "Yunan Hediyesi (Greek Gift) Başlangıcı",
    "prompt": "Beyaz oynar, h7 karesine klasik fil fedasıyla mat atağı başlatır.",
    "fen": "r1bq1rk1/ppp2ppp/2n1pn2/3p4/2PP4/2NBPN2/PP3PPP/R1BQK2R w KQ - 0 1",
    "best_uci": "d3h7",
    "solution_tr": "1. Fxh7+ Şxh7 2. Ag5+",
    "solution_en": "1. Bxh7+ Kxh7 2. Ng5+",
    "explanation": "Klasik Yunan Hediyesi fedası (Fxh7+) siyah şahı açığa çıkararak yıkıcı bir saldırı başlatır.",
    "solution": "1. Fxh7+ Şxh7 2. Ag5+ (1. Bxh7+ Kxh7 2. Ng5+)",
    "turn": "w",
    "line": [
      {
        "uci": "d3h7",
        "san": "Bxh7+"
      },
      {
        "uci": "g8h7",
        "san": "Kxh7"
      },
      {
        "uci": "f3g5",
        "san": "Ng5+"
      }
    ]
  },
  {
    "topic": "openings_traps",
    "topic_label": "3. Açılış Tuzakları & Erken Saldırılar",
    "difficulty": "Kolay",
    "elo": 1150,
    "title": "Kızarmış Ciğer Saldırısı (Fried Liver)",
    "prompt": "1.e4 e5 2.Af3 Ac6 3.Fc4 Af6 4.Ag5 d5 5.exd5 Axd5? — Beyazın ünlü fedası nedir?",
    "fen": "r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq - 0 6",
    "best_uci": "g5f7",
    "solution_tr": "6. Axf7! Şxf7 7. Vf3+",
    "solution_en": "6. Nxf7! Kxf7 7. Qf3+",
    "explanation": "6. Axf7! fedası siyah şahı merkeze çekerek vezirle çifte saldırı imkanı verir.",
    "solution": "6. Axf7! Şxf7 7. Vf3+ (6. Nxf7! Kxf7 7. Qf3+)",
    "turn": "w",
    "line": [
      {
        "uci": "g5f7",
        "san": "Nxf7"
      }
    ]
  },
  {
    "topic": "middlegame_pawns",
    "topic_label": "4. Piyon Yapısı & Zayıf Kareler",
    "difficulty": "Orta",
    "elo": 1400,
    "title": "Geçer Piyonun Gücü",
    "prompt": "Beyazın d5'te korumalı geçer piyonu var. Oyun ortasında geçer piyon nasıl değerlendirilmelidir?",
    "fen": "3r2k1/pp3ppp/8/3P4/2P5/8/PP3PPP/3R2K1 w - - 0 1",
    "options": [
      "A) Arkasından kale ile desteklenip ileri sürülmelidir",
      "B) Hemen feda edilmelidir",
      "C) Hiç hareket ettirilmemelidir",
      "D) Önüne kendi şahımızı koymalıyız"
    ],
    "correct_option": "A",
    "best_uci": "",
    "solution_tr": "Doğru Şık: A",
    "solution_en": "Correct: A",
    "explanation": "Nimzowitsch: 'Geçer piyon itilmek ister!' Kaleler geçer piyonun arkasında yer almalıdır.",
    "solution": "Doğru Şık: A (Correct: A)",
    "turn": "w",
    "line": []
  },
  {
    "topic": "middlegame_strategy",
    "topic_label": "4. Oyun Ortası Plan & Aktivite",
    "difficulty": "Zor",
    "elo": 1550,
    "title": "Şah Saldırısı ve Karşı Oyun",
    "prompt": "Ters kanatlara rok atılan pozisyonlarda (Beyaz 0-0-0, Siyah 0-0) en önemli stratejik kural nedir?",
    "fen": "r2q1rk1/ppp2ppp/2np1n2/2b1p3/4P3/2NP1N2/PPPQBPPP/2KR3R w - - 0 1",
    "options": [
      "A) Piyon fırtınasıyla rakip şaha ilk ulaşan taraf büyük avantaj sağlar",
      "B) İki taraf da sadece savunma yapmalıdır",
      "C) Merkez tamamen boşaltılmalıdır",
      "D) Kaleler değişilmelidir"
    ],
    "correct_option": "A",
    "best_uci": "",
    "solution_tr": "Doğru Şık: A",
    "solution_en": "Correct: A",
    "explanation": "Ters kanat roklarında hız (tempo) kritiktir; piyon fırtınasıyla hatları ilk açan taraf saldırıyı kazanır.",
    "solution": "Doğru Şık: A (Correct: A)",
    "turn": "w",
    "line": []
  },
  {
    "topic": "endgame_kp",
    "topic_label": "5. Temel Şah ve Piyon Sonları",
    "difficulty": "Zor",
    "elo": 1650,
    "title": "Zugzwang (Hamle Zorunluluğu)",
    "prompt": "Beyaz oynar, siyahı zugzwang'a sokarak e5 karesini ele geçirir.",
    "fen": "8/8/4k3/4P3/4K3/8/8/8 w - - 0 1",
    "best_uci": "e4d4",
    "solution_tr": "1. Şd4 (veya 1. Şf4 — siyah şah geri çekilmek zorunda kalır)",
    "solution_en": "1. Kd4",
    "explanation": "Zugzwang durumunda siyahın yapacağı her hamle konumunu kötüleştirir.",
    "solution": "1. Şd4 (veya 1. Şf4 — siyah şah geri çekilmek zorunda kalır) (1. Kd4)",
    "turn": "w",
    "line": [
      {
        "uci": "e4d4",
        "san": "Kd4"
      }
    ]
  }
];
