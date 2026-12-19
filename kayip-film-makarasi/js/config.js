/* =========================================================================
   KAYIP FİLM MAKARASI · FERAH KOY AÇIK HAVA SİNEMASI · CONFIG.JS
   -------------------------------------------------------------------------
   NMED 3203 · Asset-Based Creation (IMA Lab: Montour + Ferah Koy + Characters)
   Premises: Agency (01) × Possibility (05)
   Every tunable speed, lens range, lighting mood, and mission rule lives here
   so it can be edited live during presentation via </> Kod [C].
   ========================================================================= */
const GAME_CONFIG = {
  walkSpeed: 4.4,           // Dedektif yürüme hızı (birim/sn)
  interactRadius: 2.8,      // Karakter/makara etkileşim mesafesi
  lensRevealRadius: 7.5,    // İpucu Lensi [F] açıkken gizli makaraların görünme yarıçapı
  defaultTimeOfDay: 'night',// 'night' (Açık hava sineması gecesi) | 'day' (Gündüz keşfi)
  beamSpeedDeg: 18,         // Deniz feneri ışığı dönüş hızı (derece/sn)
  cameraSmooth: 0.08,       // Kamera geçiş yumuşaklığı

  // Başlangıç konumu (Meydan — Açık Hava Sineması önü)
  startPos: { x: -7.8, z: 1.9 },

  // 3D Açık Hava Sineması konumu (Meydan)
  cinemaPos: { x: -9.6, z: 3.1, rotY: 0.65 },

  // 4 Resmi IMA Lab Karakteri (karakterler.js & sakinler.js tariflerinden)
  npcs: [
    {
      id: 'librarian',
      charId: 'char.librarian',
      name: 'Makinist Kütüphaneci',
      role: 'Açık Hava Sineması',
      pos: { x: -8.6, z: 2.3 },
      rotY: 0.85,
      accent: '#E4B34C',
      greeting: 'Hoş geldin Dedektif! Bu geceki açık hava gösterimi için 3 film makaramız kayboldu. İstersen adalılarla konuşup makaraları ikna yoluyla al, istersen İpucu Lensi [F] ile saklandıkları yerleri kendin bul!',
    },
    {
      id: 'captain',
      charId: 'char.captain',
      name: 'Kaptan',
      role: 'Doğu İskelesi',
      reelId: 'reel1',
      pos: { x: 3.1, z: 3.5 },
      rotY: -0.9,
      accent: '#4BA3C7',
      question: 'İskeledeki fener ışığında parlak bir metal kutu buldum. "Deniz Makarası" galiba. Ama sana vermeden önce sorayım: Bu geceki film adaya ne hissettirmeli?',
      choices: [
        { label: '“Herkesi bir araya getiren sıcak bir köy hatırası.”', reply: 'İşte duymak istediğim cevap! Al bakalım Deniz Makarası senin, makiniste selam söyle.', givesReel: true },
        { label: '“Biraz gizem, biraz fener ışığı ve dalga sesi.”', reply: 'Haha, tam bir dedektif gibi konuştun! Hak ettin, Deniz Makarası senin olsun.', givesReel: true },
      ],
    },
    {
      id: 'traveler',
      charId: 'char.traveler',
      name: 'Gezgin',
      role: 'Koy Kumsalı',
      reelId: 'reel2',
      pos: { x: -3.7, z: 3.9 },
      rotY: 0.4,
      accent: '#E05A47',
      question: 'Kumsalda yürürken eski bir 35mm makara ("Kumsal Makarası") buldum! Koleksiyonuma katacaktım ama gösterim yarım kalmasın. Bana seyahat defterim için tek bir ipucu ver: Film izlemek sence neye benzer?',
      choices: [
        { label: '“Hiç gitmediğin bir şehre bilet kesmeye.”', reply: 'Bunu hemen defterime yazıyorum! Kumsal Makarası artık senin, iyi gösterimler!', givesReel: true },
        { label: '“Karanlıkta başkalarının anılarını ödünç almaya.”', reply: 'Ne güzel bir cümle… Makarayı gururla teslim ediyorum Dedektif!', givesReel: true },
      ],
    },
    {
      id: 'catcoat',
      charId: 'char.catcoat',
      name: 'Kedili Palto',
      role: 'Müzik Köşkü',
      reelId: 'reel3',
      pos: { x: -7.5, z: 6.7 },
      rotY: 2.3,
      accent: '#C97A9E',
      question: 'Müzik köşkünün basamaklarında "Melodi Makarası" unutulmuştu, kedi dostlarım başında nöbet tutuyor. Bizimle bu akşamki ses kuşağı için anlaşalım: Hangi ses sinemayı tamamlar?',
      choices: [
        { label: '“Eski projektörün tıkırtısı ve hafif cırcır böcekleri.”', reply: 'Kediler bile mırladı! Melodi Makarası senin, perdeyi aydınlat bakalım.', givesReel: true },
        { label: '“Koyun rüzgârı ve eski bir plak melodisi.”', reply: 'Harika bir kulak! Makarayı emanet ediyorum, şimdiden iyi seyirler.', givesReel: true },
      ],
    },
  ],

  // 3 Kayıp Film Makarası — HER BİRİNİN 2 FARKLI BULUNMA YOLU VAR (Possibility!)
  reels: [
    {
      id: 'reel1',
      title: 'Makara I · Deniz',
      placeLabel: 'Doğu İskelesi / Fener Yolu',
      npcId: 'captain',
      // Yol B: İpucu Lensi [F] açıldığında parlayan gizli 3D makara konumu
      hiddenPos: { x: 8.6, z: 4.8 },
      hiddenHint: 'İpucu Lensi [F] ile Fener Yolu kıyısındaki parlayan metal makara kutusunu buldun!',
    },
    {
      id: 'reel2',
      title: 'Makara II · Kumsal',
      placeLabel: 'Koy Kumsalı / Orta Yol',
      npcId: 'traveler',
      hiddenPos: { x: -0.6, z: 1.5 },
      hiddenHint: 'İpucu Lensi [F] ile koyun ortasındaki eski projektör sandığından Kumsal Makarası’nı çıkardın!',
    },
    {
      id: 'reel3',
      title: 'Makara III · Melodi',
      placeLabel: 'Müzik Köşkü / Kuzey Sırtı',
      npcId: 'catcoat',
      hiddenPos: { x: 0.4, z: -5.4 },
      hiddenHint: 'İpucu Lensi [F] ile Kuzey Sırtı’ndaki gizli film kutusundan Melodi Makarası’nı kurtardın!',
    },
  ],

  // 3 Farklı Film Finali (Premise 05 · Possibility: nasıl bulduğuna göre değişir!)
  endings: {
    dialogue: {
      code: 'FİNAL A · DİYALOG YOLU',
      title: '“Ferah Koy Sakinlerinin Gecesi”',
      subtitle: 'Sıcak Belgesel Kurgusu',
      desc: 'Tüm makaraları adalılarla sohbet ederek topladığın için perdede köyün sıcak ışıkları, ortak hatıralar ve dostluk temalı belgesel kısa filmi oynuyor!',
      palette: ['#1D2E38', '#F2C166', '#E05A47', '#F4EBDC'],
    },
    lens: {
      code: 'FİNAL B · İPUCU LENSİ YOLU',
      title: '“Geceyarısı Feneri (Film Noir)”',
      subtitle: 'Gizemli Siyah-Beyaz Dedektif Kurgusu',
      desc: 'Makaraları gizli izleri ve İpucu Lensi’ni kullanarak kendi başına keşfettiğin için perdede yağmurlu fener ışıklı nostaljik bir Film Noir dedektif kısa filmi oynuyor!',
      palette: ['#0B0E12', '#D8DDE2', '#7C8A99', '#F5F7FA'],
    },
    hybrid: {
      code: 'FİNAL C · KARMA YOL',
      title: '“Yönetmenin Özel Kurgusu (Director’s Cut)”',
      subtitle: 'Altın Saat Nostaljik Kolaj',
      desc: 'Hem ada sakinlerini dinleyip hem de gizli ipuçlarını lensinle çözdüğün için perdede sinema, deniz ve yıldızlı geceyi harmanlayan özel kurgu oynuyor!',
      palette: ['#1E192D', '#E4B34C', '#62B6CB', '#F4EBDC'],
    },
  },
};
