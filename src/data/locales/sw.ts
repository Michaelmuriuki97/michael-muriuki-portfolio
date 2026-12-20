import { LocalizedPortfolioContent } from '../portfolioTypes';

export const SW_PORTFOLIO_CONTENT: LocalizedPortfolioContent = {
  navItems: [
    { id: 'home', label: 'Mwanzo' },
    { id: 'about', label: 'Kuhusu' },
    { id: 'expertise', label: 'Utaalamu' },
    { id: 'trading', label: 'Masoko' },
    { id: 'projects', label: 'Miradi' },
    { id: 'journey', label: 'Safari' },
    { id: 'development', label: 'Mafunzo' },
    { id: 'insights', label: 'Makala' },
    { id: 'contact', label: 'Wasiliana' },
  ],
  navCta: 'Shirikiana',
  hero: {
    kicker: 'Wasifu Binafsi na Utambulisho wa Kidijitali',
    headline: 'Kujenga Mawazo. Kuunda Uwezekano. Kuleta Matokeo.',
    subheadline:
      'Kuchunguza makutano ya teknolojia, afya, akili bandia, ubunifu na uwezo wa binadamu.',
    primaryCta: 'Tazama Miradi',
    secondaryCta: 'Wasiliana na Michael',
    stageLabel: 'Fursa za Kimataifa katika Vituo 20',
    stageAction: 'Lenga Kenya',
    globeResetKenyaBtn: 'Onyesha Kenya',
    kenyaRegionTag: 'Asili na Makazi, Afrika Mashariki',
    kenyaTitle: 'Kenya',
    kenyaLocation: 'Nairobi, 1.29° S, 36.82° E',
    kenyaCaption: 'Kutoka Kenya, tukiunganisha vipaji vya nyumbani na ubunifu wa kliniki na fursa za kimataifa.',
    pillars: [
      { label: 'Uhandisi', value: 'Mifumo Kamili ya Programu' },
      { label: 'Akili Bandia', value: 'AI na Mifumo ya Kiotomatiki' },
      { label: 'Afya', value: 'Sayansi ya Famasia' },
      { label: 'Mwelekeo', value: 'Matokeo Yenye Manufaa' },
    ],
  },
  discoverFilm: {
    eyebrow: 'Filamu ya Wasifu',
    heading: 'Gundua Safari Yangu',
    subtitle: 'Teknolojia. Akili Bandia. Sayansi ya Famasia.',
    playLabel: 'Cheza filamu ya wasifu',
    captionLabel: 'Mwonekano wa Kisinema',
    durationLabel: '01:48 HD',
    loadingLabel: 'Inapakia filamu...',
    videoAriaLabel: 'Gundua Safari Yangu, Filamu ya Wasifu wa Michael Muriuki',
    errorFallback: 'Imeshindikana kucheza video moja kwa moja hapa. Fungua kiungo hapa chini.',
    openDirectLabel: 'Tazama Filamu Moja kwa Moja',
  },
  about: {
    sectionLabel: 'Kuhusu Michael Muriuki',
    heading:
      'Utaalamu mtambuka unaounganisha programu, akili bandia na huduma ya kitabibu.',
    scopeTag: 'Teknolojia, AI na Sayansi ya Famasia',
    paragraphs: [
      'Michael Muriuki anafanya kazi katika makutano ya uhandisi wa programu, akili bandia na sayansi ya famasia, akiunganisha umakini wa kisayansi wa afya ya kliniki na usanifu wa kisasa wa bidhaa za kidijitali.',
      'Akiongozwa na kiu ya kujifunza daima na ubunifu wa kijasiriamali, kazi zake hulenga kutafsiri changamoto changamano kuwa majukwaa imara ya kidijitali, mifumo ya usaidizi wa maamuzi ya kitabibu na mtiririko bora wa kazi.',
    ],
    philosophyLabel: 'Falsafa Binafsi',
    philosophyQuote:
      'Uhandisi wenye maana huanza na uwazi wa lengo: kubuni mifumo ambapo umakini wa kitabibu, programu janja na heshima ya binadamu vinaimarishana.',
    explorationsLabel: 'Maeneo Makuu ya Uchunguzi',
    disciplines: [
      'Teknolojia na Uhandisi wa Programu',
      'Akili Bandia na Uotomatishaji',
      'Afya na Sayansi ya Famasia',
      'Ubunifu na Ujasiriamali',
      'Utatuzi wa Changamoto za Mifumo',
      'Ukuaji Endelevu',
    ],
    portraitCaptionRole: 'Sayansi ya Famasia, Programu na AI',
    cvDownloadBtn: 'Pakua Wasifu (CV)',
    cvRequestBtn: 'Omba Wasifu (CV)',
    cvPrefillSubject: 'Ombi la Wasifu (CV): Michael Muriuki',
  },
  expertise: {
    sectionLabel: 'Utaalamu na Uwezo',
    heading: 'Uzoefu wa kina katika programu, AI na sayansi ya kliniki.',
    allLabel: 'Nyanja Zote',
    categories: [
      {
        id: 'technology',
        title: 'Teknolojia',
        subtitle:
          'Mifumo kamili iliyoundwa kwa uwazi, kasi na uimara wa muda mrefu',
        focusArea: 'Uhandisi wa Programu',
        skills: [
          'Uundaji wa tovuti',
          'Uhandisi wa mwonekano (Frontend)',
          'Uhandisi wa seva (Backend)',
          'Usimamizi wa hifadhidata',
          'Uunganishaji wa API',
          'Usanifu wa mifumo ya programu',
        ],
      },
      {
        id: 'ai',
        title: 'Akili Bandia (AI)',
        subtitle: 'Akili tumizi iliyofungamanishwa na kazi halisi za binadamu',
        focusArea: 'Mifumo Janja',
        skills: [
          'Uotomatishaji kwa AI',
          'Programu zinazotumia AI',
          'Uunganishaji wa mifumo ya LLM',
          'Mifumo ya kiakili',
          'Uboreshaji wa mtiririko wa kazi',
        ],
      },
      {
        id: 'healthcare',
        title: 'Afya na Sayansi ya Famasia',
        subtitle: 'Uchambuzi wa kitabibu unaozingatia ushahidi na usalama wa dawa',
        focusArea: 'Utaalamu wa Kliniki',
        skills: [
          'Famasia ya kliniki',
          'Famokolojia (Pharmacology)',
          'Utafiti wa dawa',
          'Usaidizi wa maamuzi ya kitabibu',
          'Usalama wa matumizi ya dawa',
        ],
      },
      {
        id: 'professional',
        title: 'Ubunifu na Utafiti',
        subtitle:
          'Utekelezaji wenye mpangilio kuanzia utafiti wa msingi hadi ukamilishaji',
        focusArea: 'Utafiti na Ubunifu',
        skills: [
          'Fikra tunduizi',
          'Utafiti',
          'Utatuzi wa matatizo',
          'Usimamizi wa miradi',
          'Ubunifu',
        ],
      },
    ],
  },
  trading: {
    sectionLabel: 'Biashara na Masoko ya Fedha',
    heading:
      'Kuelewa masoko kupitia uchambuzi wa kiufundi, usimamizi makini wa hatari na kujifunza endelevu.',
    subtitle:
      'Kuelewa masoko kupitia uchambuzi wa kiufundi, usimamizi makini wa hatari na kujifunza endelevu.',
    intro:
      'Sambamba na uhandisi wa programu na sayansi ya kliniki, ninajifunza na kufuatilia kwa karibu masoko ya fedha duniani, hususan sarafu za kigeni (Forex) na Dhahabu (XAUUSD). Mwelekeo wangu unazingatia kusoma muundo wa bei kwa uwazi, kulinda mtaji kupitia ukokotoaji wa ukubwa wa nafasi, na kubuni zana za uchambuzi wa masoko.',
    allFilterLabel: 'Nyanja Zote',
    chart: {
      symbol: 'XAUUSD',
      timeframe: 'Muundo wa H1',
      illustrativeTag: 'Uchambuzi wa Mfano wa Soko',
      disclaimer:
        'Mchoro huu ni wa mafunzo na mfano wa muundo wa soko la XAUUSD pekee, si bei halisi ya soko la sasa au matokeo yaliyothibitishwa ya biashara.',
      hoverPrompt: 'Gusa au pitisha kishale kwenye mshumaa wowote kuona bei ya OHLC na muktadha',
      openLabel: 'Fungua',
      highLabel: 'Juu',
      lowLabel: 'Chini',
      closeLabel: 'Funga',
      sessionLabel: 'Kipindi',
      entryLabel: 'Kuingia',
      stopLossLabel: 'Stop Loss',
      takeProfitLabel: 'Take Profit',
      riskRewardLabel: 'Uwiano wa Mpango',
      riskGuidelineLabel: 'Mwongozo wa Kujifunza: Hatari ya 1–2% kwa biashara',
      toggles: {
        bos: 'BOS',
        choch: 'CHoCH',
        ob: 'Order Blocks',
        fvg: 'FVG',
        liquidity: 'Ukwasi',
        setup: 'S/R na Mpango',
      },
    },
    featuredJournal: {
      eyebrow: 'Teknolojia Maalum ya Biashara',
      category: 'Teknolojia ya Biashara na Ufuatiliaji wa Utendaji',
      title: "Michael's Trading Journal",
      description:
        'Jukwaa binafsi la jarida la biashara lililoundwa kupanga shughuli za biashara, kuweka kumbukumbu za maamuzi, kufuatilia utendaji na kusaidia uboreshaji endelevu.',
      connectionNote:
        'Uchambuzi wa chati za XAUUSD na Forex huunganishwa moja kwa moja na mfumo huu wa jarida la MT5 ili kunasa sababu za kuingia sokoni, mpango wa hatari, na tathmini ya baada ya biashara.',
      focusLabel: 'Mwelekeo wa Teknolojia',
      focusItems: [
        'Uchanganuzi wa biashara',
        'Ufuatiliaji wa biashara',
        'Ufuatiliaji wa utendaji',
        'Uhifadhi wa kumbukumbu kwa mpangilio',
      ],
      ctaLabel: 'Explore Trading Journal',
      previewBadge: 'Muonekano wa Kielelezo',
      previewUrl: 'https://trading-journal-kappa-six.vercel.app/',
      previewPortalLabel: 'MT5 TRADING PORTFOLIO',
      previewHeadline: 'PIP MINIMALIST',
      previewTagline: 'Your trades. Your data. Your journal.',
      previewActionLabel: 'Open Portfolio',
      previewAccessNote: 'Mfumo binafsi ulio na uthibitishaji wa MT5',
      previewModules: [
        'Orodha ya Biashara',
        'Maelezo ya Maamuzi',
        'Vigezo vya Hatari',
        'Tathmini ya Kipindi',
      ],
    },
    pillars: [
      {
        id: 'analysis',
        title: 'Uchambuzi wa Kiufundi wa Soko',
        subtitle: 'Kusoma mtiririko wa maagizo, mabadiliko ya muundo na mapengo ya bei',
        focusArea: 'Muundo wa Bei na SMC',
        points: [
          'Smart Money Concepts (SMC)',
          'Break of Structure (BOS)',
          'Change of Character (CHoCH)',
          'Order Blocks (OB)',
          'Fair Value Gaps (FVG)',
          'Utambuzi wa ukwasi na mifyonzo ya ukwasi',
          'Usaidizi na Upinzani (Support & Resistance)',
          'Muundo wa soko na mwendo wa bei',
        ],
      },
      {
        id: 'markets',
        title: 'Masoko ya Fedha',
        subtitle: 'Uchambuzi makini katika jozi za sarafu na dhahabu',
        focusArea: 'Forex na Dhahabu (XAUUSD)',
        points: [
          'Uchambuzi wa soko la Forex',
          'Biashara ya Dhahabu (XAUUSD)',
          'Kuelewa mabadiliko ya kasi ya soko',
          'Vipindi vya biashara vya London na New York',
          'Uchambuzi wa vipindi vingi vya muda',
        ],
      },
      {
        id: 'risk',
        title: 'Usimamizi wa Hatari',
        subtitle: 'Ulinzi wa mtaji wenye nidhamu na mipango thabiti ya hatari',
        focusArea: 'Ulinzi wa Mtaji',
        points: [
          'Uchambuzi wa uwiano wa hatari na faida',
          'Ukokotoaji wa ukubwa wa nafasi na lot-size',
          'Tathmini ya kasi ya bei kupitia ATR',
          'Upangaji wa Stop-Loss na Take-Profit',
          'Ulinzi wa mtaji',
          'Nidhamu ya hatari ya 1–2% kwa biashara kama mwongozo wa kujifunza, si ahadi ya matokeo',
        ],
      },
      {
        id: 'technology',
        title: 'Teknolojia ya Biashara',
        subtitle: 'Kuunda mifumo ya kumbukumbu za biashara na zana za uchambuzi',
        focusArea: 'Mifumo na Zana',
        points: [
          'MetaTrader 5 (MT5)',
          'Uundaji wa jarida la biashara',
          'Uchambuzi na ufuatiliaji wa mwenendo wa biashara',
          'Majaribio ya viashiria vya kiufundi',
          'Ubunifu wa zana binafsi ikiwemo dhana ya Michael SMC High-Probability Range Engine',
        ],
      },
    ],
  },
  projects: {
    sectionLabel: 'Kazi Teule',
    heading: 'Miradi Teule',
    intro:
      'Mkusanyiko wa miradi inayochunguza teknolojia, ubunifu wa afya, masoko ya fedha na uotomatishaji janja.',
    exploreProjectLabel: 'Tazama mradi',
    viewProjectBtn: 'Maelezo ya Mradi',
    liveWebsiteBtn: 'Tovuti Halisi',
    livePreviewLabel: 'Mwonekano wa Programu',
    spatialConceptLabel: 'Taswira ya Anga',
    modalProblemHeading: 'Tatizo Linaloshughulikiwa',
    modalObjectivesHeading: 'Malengo ya Mradi',
    modalFeaturesHeading: 'Vipengele Muhimu',
    modalProcessHeading: 'Mbinu na Mchakato',
    modalArchitectureHeading: 'Usanifu wa Mfumo',
    modalAccomplishmentsHeading: 'Matokeo Halisi',
    modalTechHeading: 'Teknolojia Husika',
    modalStatusHeading: 'Hali ya Sasa ya Mradi',
    modalDiscussBtn: 'Jadili Mradi Huu',
    modalDiscussSubjectPrefix: 'Swali la Mradi:',
    items: [
      {
        id: 'trading-financial-markets',
        index: '01',
        title: 'Trading & Financial Markets',
        fullTitle:
          "Michael's Trading Journal (PIP MINIMALIST) na Uchambuzi wa XAUUSD",
        tagline:
          'Jarida binafsi la MT5, chati ya kielelezo ya XAUUSD, na usimamizi makini wa hatari katika masoko ya Forex na Dhahabu.',
        domain: 'Teknolojia ya Biashara na Masoko ya Fedha',
        stage: 'Jarida Halisi Mtandaoni · Chati ya Kielelezo ya XAUUSD',
        liveUrl: 'https://trading-journal-kappa-six.vercel.app/',
        image: '/assets/photos/trading-workstation.jpg',
        imageAlt:
          'Ukumbi wa biashara wa Soko la Hisa la Frankfurt wenye vituo vya skrini nyingi na chati za soko za moja kwa moja',
        summary:
          "Muunganiko wa uzoefu wangu wa kiutendaji katika masoko ya Forex na Dhahabu (XAUUSD) pamoja na Michael's Trading Journal (PIP MINIMALIST)—jukwaa la MT5 lililoundwa kupanga shughuli za biashara, kuweka kumbukumbu za maamuzi, kufuatilia utendaji na kusaidia uboreshaji endelevu.",
        problemStatement:
          'Uchambuzi wa soko hukosa uthabiti iwapo maamuzi ya kuingia sokoni, vigezo vya hatari na tathmini ya baada ya biashara havihifadhiwi katika mfumo mmoja uliopangwa.',
        objectives: [
          'Kuchambua Forex na Dhahabu (XAUUSD) kwa Smart Money Concepts (BOS, CHoCH, Order Blocks, Fair Value Gaps, Liquidity sweeps) na Support/Resistance.',
          'Kulinda mtaji kwa ukubwa sahihi wa nafasi, tathmini ya mtikisiko wa ATR, na mwongozo wa kujifunza wa hatari ya 1–2% kwa biashara.',
          "Kuhifadhi kumbukumbu za biashara na maelezo ya maamuzi ndani ya Michael's Trading Journal (PIP MINIMALIST) kwa ajili ya MT5.",
        ],
        highlights: [
          {
            label: "Michael's Trading Journal",
            detail:
              'Programu ya mtandaoni ya MT5 inayopanga biashara, sababu za maamuzi, na tathmini ya baada ya biashara.',
          },
          {
            label: 'XAUUSD na Muundo wa Soko',
            detail:
              'Uchambuzi wa vipindi vya London na New York kwa kuzingatia ukwasi, mabadiliko ya muundo, na uwiano wa hatari kwa faida.',
          },
          {
            label: 'Nidhamu ya Usimamizi wa Hatari',
            detail:
              'Mpango wa stop-loss, take-profit, ukubwa wa lot, na mwongozo wa kuhifadhi mtaji wa 1–2%.',
          },
          {
            label: 'Dhana ya Range Engine',
            detail:
              'Majaribio endelevu ya zana ikijumuisha dhana ya Michael SMC High-Probability Range Engine.',
          },
        ],
        developmentProcess: [
          'Kuchunguza XAUUSD na jozi kuu za Forex katika vipindi vya London na New York kupitia uchambuzi wa vipindi vingi vya muda.',
          'Kupanga kila fursa kwa vigezo vilivyo wazi vya entry, stop-loss, take-profit na ATR.',
          'Kujenga PIP MINIMALIST (trading-journal-kappa-six.vercel.app) kama jarida binafsi la MT5 lililo na uthibitishaji.',
          'Kuunganisha tathmini ya baada ya biashara na uchambuzi wa muundo wa soko.',
        ],
        architectureNotes: [
          'Kiolesura cha wavuti chenye uthibitishaji cha jarida la MT5 (PIP MINIMALIST) kwenye Vercel',
          'Chati ya kielelezo ya XAUUSD H1 (CHoCH, BOS, OB, FVG, Ukwasi na Mpango)',
          'Ubunifu wa dhana ya zana: Michael SMC High-Probability Range Engine',
        ],
        accomplishments: [
          "Kuchapisha Michael's Trading Journal (PIP MINIMALIST) mtandaoni kwenye trading-journal-kappa-six.vercel.app.",
          'Kuunganisha uchambuzi wa kiufundi, nidhamu ya hatari, na teknolojia ya ufuatiliaji wa biashara.',
          'Kuweka mipaka ya uwazi wa kielimu bila kubuni takwimu za faida au salio.',
        ],
        technologies: [
          'MetaTrader 5 (MT5)',
          'XAUUSD · Forex',
          'Smart Money Concepts',
          'Trading Analytics',
          'Risk Management',
          'Vercel',
        ],
      },
      {
        id: 'polypharm-ade',
        index: '02',
        title: 'Polypharm ADE',
        fullTitle:
          'Smart Clinical Support System for Preventing Adverse Drug Events Among Elderly Patients on Polypharmacy.',
        tagline:
          'Mfumo Janja wa Usaidizi wa Kitabibu wa Kuzuia Madhara ya Dawa kwa Wazee Wanaotumia Dawa Nyingi.',
        domain: 'Usaidizi wa Maamuzi ya Kitabibu na Tiba ya Wazee',
        stage: 'Mfumo wa Kliniki Mtandaoni',
        liveUrl: 'https://polypharm-ade.vercel.app/',
        image: '/assets/photos/pharma-research-lab.jpg',
        imageAlt:
          'Taswira ya kisayansi ya 3D ya lenzi za kioo na vifaa vya uwiano wa kitabibu',
        screenshot: '/assets/aistudio/Screenshot_2026_1129_090418_ea49bee7.jpg',
        screenshotAlt:
          'Mwonekano wa simu wa mfumo wa kliniki wa Polypharm ADE',
        summary:
          'Mradi wa usaidizi wa maamuzi ya kitabibu unaolenga kuimarisha usalama wa dawa kwa wazee kupitia tathmini ya hatari za matumizi ya dawa nyingi (polypharmacy) na akili ya kliniki.',
        problemStatement:
          'Wazee wanaotumia dawa nyingi kwa wakati mmoja hukabiliwa na hatari kubwa ya madhara yanayoweza kuepukika endapo ukaguzi wa dawa unafanyika kwa njia za kawaida pekee.',
        objectives: [
          'Kusaidia kuzuia madhara ya dawa (ADEs) yanayoweza kuepukika kwa wazee wanaotumia dawa nyingi kwa wakati mmoja.',
          'Kubadilisha miongozo ya kitabibu ya AGS Beers Criteria na STOPP/START kuwa mtiririko wa kidijitali wa ukaguzi.',
          'Kutoa tahadhari zilizo wazi na zinazofuatiliwa ili kumsaidia mtaalamu wa afya kufanya maamuzi salama.',
        ],
        highlights: [
          {
            label: 'Usaidizi wa Kliniki na Kuzuia Madhara ya Dawa',
            detail:
              'Mtiririko wa ukaguzi wa dawa unaosaidia kuzuia madhara ya dawa (ADEs) na kubaini maagizo hatarishi.',
          },
          {
            label: 'Vigezo vya Beers na STOPP/START',
            detail:
              'Mantiki ya kitabibu inayozingatia viwango vya kimataifa vya Beers Criteria na STOPP/START.',
          },
          {
            label: 'Usalama wa Dawa na Tiba ya Wazee',
            detail:
              'Umakini katika mwingiliano wa dawa, tathmini ya hatari kwa wazee na kupunguza dawa zisizo za lazima.',
          },
          {
            label: 'Akili ya Kliniki',
            detail:
              'Imeundwa kuongeza uwezo wa mtaalamu wa afya kwa hoja zilizo wazi na zinazoweza kufuatiliwa.',
          },
        ],
        developmentProcess: [
          'Kuchambua miongozo ya tiba ya wazee na kupanga kanuni za Beers Criteria na STOPP/START kwa tathmini ya kimfumo.',
          'Kutenganisha mantiki ya sheria za kifamasia na kiolesura cha mtumiaji kwa uhakiki mwepesi.',
          'Kubuni kiolesura kinachoweza kusakinishwa kama programu (PWA) kwa ukaguzi wa haraka.',
          'Kuchapisha mfumo wa majaribio ya kliniki mtandaoni kupitia Vercel.',
        ],
        architectureNotes: [
          'Injini ya tathmini ya sheria za kifamasia za Beers na STOPP/START',
          'Kiolesura kilichopangwa cha kuingiza orodha ya dawa na kuonyesha tahadhari za ADE',
          'Utenganishaji safi wa kanuni za kitabibu na mwonekano wa mtumiaji',
        ],
        accomplishments: [
          'Kuchapisha mfumo wa usaidizi wa kliniki mtandaoni kwenye polypharm-ade.vercel.app.',
          'Kuunganisha sayansi ya famasia na uhandisi wa programu katika zana ya usalama wa dawa kwa wazee.',
          'Kuwezesha usakinishaji wa programu (PWA) na mwonekano safi kwenye simu na kompyuta.',
        ],
        technologies: [
          'Clinical Pharmacy',
          'Beers Criteria',
          'STOPP/START',
          'Medication Safety',
          'Python',
          'FastAPI',
          'React',
          'Vercel',
        ],
      },
      {
        id: 'opportunity-bridge',
        index: '03',
        title: 'OpportunityBridge',
        tagline:
          'Jukwaa la kidijitali linalowaunganisha watu na fursa kupitia uzoefu wa kisasa na rahisi kufikiwa.',
        domain: 'Usanifu wa Jukwaa na Ugunduzi wa Fursa',
        stage: 'Programu Inayotumika Mtandaoni',
        liveUrl: 'https://theopportunitybridge.vercel.app/',
        image: '/assets/photos/university-library.jpg',
        imageAlt:
          'Taswira ya 3D ya daraja la kioo linalounganisha majukwaa mawili yenye mwanga',
        screenshot: '/assets/aistudio/Screenshot_2026_1129_090317_0ddf86b1.jpg',
        screenshotAlt:
          'Mwonekano wa simu wa tovuti halisi ya OpportunityBridge',
        summary:
          'OpportunityBridge ni jukwaa la kidijitali linalorahisisha upatikanaji wa udhamini wa masomo, ajira za kimataifa, ruzuku, mafunzo kwa vitendo na fursa za kujifunza kupitia kiolesura cha kisasa.',
        problemStatement:
          'Fursa muhimu za masomo, ajira na ruzuku zimetawanyika katika tovuti nyingi zisizo na mpangilio mzuri kwa watumiaji wa simu.',
        objectives: [
          'Kukusanya fursa za masomo, ajira, ruzuku na mafunzo katika lango moja lenye mpangilio rahisi.',
          'Kupunguza usumbufu wa utafutaji kwa kuweka makundi yaliyo wazi na njia ya haraka ya kufungua akaunti.',
          'Kuhakikisha kiolesura kinasomeka kwa urahisi kwenye simu na kompyuta.',
        ],
        highlights: [
          {
            label: 'Dhana ya Jukwaa',
            detail:
              'Mtiririko wa ugunduzi uliopangwa kwa uwazi, umuhimu na usawa wa kufikia fursa.',
          },
          {
            label: 'Bidhaa na Uzoefu wa Mtumiaji',
            detail:
              'Mwonekano tulivu wa kisasa ulioundwa kwa urahisi wa matumizi kwenye kompyuta na simu.',
          },
          {
            label: 'Usanifu wa Kiufundi na Hifadhidata',
            detail:
              'Tabaka la API linaloshirikiana na hifadhidata ya PostgreSQL kwa uhifadhi na utafutaji wa uhakika.',
          },
          {
            label: 'Upatikanaji Mtandaoni',
            detail:
              'Imechapishwa kwenye Vercel ikiwa na mpangilio rahisi wa fursa kwenye vifaa vyote.',
          },
        ],
        developmentProcess: [
          'Kuchambua changamoto za watafutaji wa fursa na kupanga makundi makuu (Scholarships, Careers, Funding, Learning).',
          'Kubuni lugha ya mwonekano yenye utofauti wa juu na vitufe vilivyo wazi.',
          'Kujenga vipengele vya React na TypeScript vilivyounganishwa na API za FastAPI na hifadhidata ya PostgreSQL.',
          'Kukagua mwonekano wa simu na kuchapisha jukwaa mtandaoni kupitia Vercel.',
        ],
        architectureNotes: [
          'Muundo wa kiolesura cha React na TypeScript unaojitegemea',
          'Ubunifu wa hifadhidata ya uhusiano katika PostgreSQL',
          'Mikataba safi ya API kwa kutumia Python na FastAPI',
        ],
        accomplishments: [
          'Kukamilisha na kuchapisha programu inayotumika mtandaoni kwenye theopportunitybridge.vercel.app.',
          'Kuunganisha ugunduzi wa masomo, ajira za kimataifa, ruzuku na mafunzo katika mfumo mmoja.',
          'Kuwezesha matumizi rahisi kwenye simu na kompyuta pamoja na chaguo la mwonekano wa giza/mwanga.',
        ],
        technologies: [
          'TypeScript',
          'React',
          'Next.js',
          'Python',
          'FastAPI',
          'PostgreSQL',
          'Vercel',
        ],
      },
      {
        id: 'ai-automation-systems',
        index: '04',
        title: 'AI Automation',
        tagline:
          'Mtiririko wa kazi janja, mifumo inayotumia AI, programu za kiagenti na uotomatishaji wa programu—kwa kutenganisha wazi mifumo iliyotekelezwa na majaribio yanayoendelea.',
        domain: 'Uotomatishaji wa AI na Mifumo ya Kiagenti',
        stage: 'Mifumo Iliyotekelezwa · Majaribio na Dhana Zijazo',
        image: '/assets/photos/software-workspace.jpg',
        imageAlt:
          'Prizimu za kioo zilizounganishwa na njia nyembamba za data za fedha juu ya jiwe jeusi',
        summary:
          'Uhandisi na utafiti katika uotomatishaji wa AI na mtiririko wa kazi janja. Kazi zilizotekelezwa ni pamoja na msaidizi wa Gemini wa kutiririsha majibu na uthibitishaji wa API, zikitenganishwa wazi na majaribio ya kiagenti yanayoendelea.',
        problemStatement:
          'Uchambuzi wa taarifa kwa mkono hupunguza kasi ya kazi huku matokeo ya AI yasiyothibitishwa yakihitaji udhibiti mkali kabla ya kutumika.',
        objectives: [
          'Iliyotekelezwa: Kuunganisha uchambuzi wa LLM na ukaguzi thabiti wa muundo wa data na udhibiti wa maombi.',
          'Majaribio Yanayoendelea: Kujaribu mtiririko janja wa kufupisha nyaraka na kugawa kazi.',
          'Dhana Zijazo: Kubuni programu za kiagenti zinazohitaji idhini ya binadamu katika sekta nyeti.',
        ],
        highlights: [
          {
            label: 'Iliyotekelezwa: Mifumo ya AI',
            detail:
              'Huduma ya Gemini SSE inayotiririsha majibu moja kwa moja kwa usalama wa seva na ulinzi wa kiwango cha maombi.',
          },
          {
            label: 'Iliyotekelezwa: Uotomatishaji wa Programu',
            detail:
              'Moduli za Python/FastAPI na TypeScript zinazohakikisha uthabiti wa data kupitia JSON Schema.',
          },
          {
            label: 'Majaribio: Mtiririko Janja wa Kazi',
            detail:
              'Uratibu wa ufupishaji wa nyaraka na uchakataji wa taarifa uliounganishwa na vyanzo halisi.',
          },
          {
            label: 'Dhana Ijayo: Programu za Kiagenti',
            detail:
              'Miundo ya majaribio ya mawakala wanaofanya hatua nyingi kwa uangalizi wa binadamu.',
          },
        ],
        developmentProcess: [
          'Iliyotekelezwa: Kujenga huduma za API na utiririshaji wa seva kati ya React na miundo ya Gemini.',
          'Iliyotekelezwa: Kuweka mikataba ya JSON Schema na udhibiti wa makosa.',
          'Utafiti Endelevu: Kujaribu mtiririko wa kiagenti wenye hatua ya uthibitisho wa kibinadamu.',
        ],
        architectureNotes: [
          'Iliyotekelezwa: Huduma ya seva ya SSE ya Gemini yenye mikataba ya JSON Schema',
          'Iliyotekelezwa: Moduli za Python, FastAPI na TypeScript',
          'Majaribio/Dhana: Mifumo ya kiagenti yenye uangalizi wa binadamu',
        ],
        accomplishments: [
          'Kutekeleza msaidizi wa AI wa moja kwa moja kwenye tovuti hii kupitia seva salama.',
          'Kutenganisha wazi mifumo iliyokamilika na dhana za baadaye za uotomatishaji.',
        ],
        technologies: [
          'LLM Integrations',
          'AI Workflows',
          'Python',
          'FastAPI',
          'TypeScript',
          'Software Automation',
        ],
      },
    ],
  },
  journey: {
    sectionLabel: 'Safari Yangu',
    heading:
      'Mwelekeo unaokua kutoka sayansi ya kliniki hadi mifumo janja.',
    focusAreasLabel: 'Maeneo Makuu ya Msisitizo',
    milestones: [
      {
        id: 'foundation',
        phase: 'Hatua 01',
        discipline: 'Sayansi ya Famasia',
        title: 'Msingi wa Kliniki na Famokolojia',
        summary:
          'Alijenga msingi thabiti katika famokolojia, famasia ya kliniki, usalama wa dawa na mbinu za utafiti wa kisayansi.',
        focusPoints: [
          'Famokolojia',
          'Famasia ya Kliniki',
          'Utafiti wa Dawa',
        ],
      },
      {
        id: 'engineering',
        phase: 'Hatua 02',
        discipline: 'Uhandisi wa Programu',
        title: 'Usanifu wa Tovuti na Mifumo Kamili',
        summary:
          'Alipanua ujuzi katika uhandisi wa frontend, usanifu wa API, hifadhidata za uhusiano na mifumo imara ya wavuti.',
        focusPoints: [
          'Mifumo ya Frontend na UI',
          'Backend APIs',
          'Usanifu wa Hifadhidata',
        ],
      },
      {
        id: 'intelligence',
        phase: 'Hatua 03',
        discipline: 'Akili Bandia',
        title: 'Mifumo ya AI na Uotomatishaji Janja',
        summary:
          'Alichunguza uunganishaji wa LLM, uotomatishaji wa kazi na mifumo inayolenga binadamu kutatua changamoto halisi.',
        focusPoints: [
          'Uunganishaji wa LLM',
          'Uotomatishaji wa Kazi',
          'Mifumo ya Data',
        ],
      },
      {
        id: 'ventures',
        phase: 'Hatua 04',
        discipline: 'Ubunifu wa Bidhaa na Afya',
        title: 'OpportunityBridge na Polypharm ADE',
        summary:
          'Aliunganisha teknolojia na utaalamu wa kikoa kuunda miradi kinara ya upatikanaji wa fursa na usalama wa dawa kwa wazee.',
        focusPoints: [
          'OpportunityBridge',
          'Polypharm ADE',
          'Usaidizi wa Kliniki',
        ],
      },
      {
        id: 'horizon',
        phase: 'Hatua 05',
        discipline: 'Matarajio ya Baadaye',
        title: 'Kuendeleza Afya, AI na Uwezo wa Binadamu',
        summary:
          'Kuendelea kubuni majukwaa yenye tija na mifumo ya akili ya kitabibu inayopanua ubora wa maisha na ufanisi halisi.',
        focusPoints: [
          'Ubunifu wa HealthTech',
          'Miingiliano ya Anga',
          'Ushirikiano wa Utafiti',
        ],
      },
    ],
  },
  stack: {
    sectionLabel: 'Zana za Teknolojia',
    heading: 'Lugha kuu, mifumo na majukwaa ya ujenzi.',
    filters: [
      { id: 'All', label: 'Zote' },
      { id: 'Frontend', label: 'Frontend' },
      { id: 'Backend & Data', label: 'Backend na Data' },
      { id: 'Systems & AI', label: 'Mifumo na AI' },
      { id: 'Delivery', label: 'Usambazaji' },
    ],
    items: [
      { id: 'html5', name: 'HTML5', category: 'Frontend', role: 'Muundo wa Nyaraka za Wavuti' },
      { id: 'css3', name: 'CSS3', category: 'Frontend', role: 'Mpangilio na Mwendo wa Anga' },
      { id: 'javascript', name: 'JavaScript', category: 'Frontend', role: 'Mwingiliano wa Wavuti' },
      { id: 'typescript', name: 'TypeScript', category: 'Frontend', role: 'Uhandisi Wenye Usalama wa Aina' },
      { id: 'react', name: 'React', category: 'Frontend', role: 'Usanifu wa Vipengele' },
      { id: 'nextjs', name: 'Next.js', category: 'Frontend', role: 'Mfumo Kamili wa Wavuti' },
      { id: 'python', name: 'Python', category: 'Backend & Data', role: 'Mantiki ya Seva na Kliniki' },
      { id: 'fastapi', name: 'FastAPI', category: 'Backend & Data', role: 'API za Kasi na Uhakika' },
      { id: 'postgresql', name: 'PostgreSQL', category: 'Backend & Data', role: 'Uadilifu wa Hifadhidata' },
      { id: 'github', name: 'GitHub', category: 'Delivery', role: 'Udhibiti wa Toleo na Kazi' },
      { id: 'vercel', name: 'Vercel', category: 'Delivery', role: 'Usambazaji wa Haraka Mtandaoni' },
      { id: 'ai-tools', name: 'Zana za AI', category: 'Systems & AI', role: 'LLMs na Mifumo Janja' },
    ],
  },
  codeShowcase: {
    sectionLabel: 'Usanifu wa Msimbo',
    heading: 'Mifano halisi ya msimbo kwa mifumo ya kliniki na akili bandia.',
    subheading:
      'Sehemu halisi za msimbo zinazoonyesha usalama wa dawa kliniki, ugunduzi wa fursa duniani na mifumo ya AI yenye uthibitisho.',
    copyBtn: 'Nakili Msimbo',
    copiedBtn: 'Imenakiliwa',
    activeLinePrefix: 'Mistari Hai',
    samples: [
      {
        id: 'polypharm-engine',
        filename: 'polypharm_ade.py',
        language: 'Python / FastAPI',
        domain: 'Tiba ya Wazee',
        code: `from dataclasses import dataclass
from typing import List

@dataclass(frozen=True)
class RegimenRisk:
  medication: str
  criterion: str
  severity: str
  recommendation: str

def evaluate_polypharmacy(medications: List[str], patient_age: int) -> List[RegimenRisk]:
  if patient_age < 65:
      return []

  flags: List[RegimenRisk] = []
  normalized = {drug.strip().lower() for drug in medications}

  if {"amitriptyline", "diphenhydramine"} & normalized:
      flags.append(RegimenRisk(
          medication="Anticholinergic Burden",
          criterion="AGS Beers 2023",
          severity="HIGH",
          recommendation="Evaluate safer non-anticholinergic alternative."
      ))

  if {"warfarin", "ibuprofen"}.issubset(normalized):
      flags.append(RegimenRisk(
          medication="Warfarin + NSAID",
          criterion="STOPP/START",
          severity="CRITICAL",
          recommendation="High GI bleeding risk; review analgesic regimen."
      ))
  return flags`,
        steps: [
          {
            id: 'typed-model',
            stepLabel: 'Hatua 01',
            title: 'Muundo Thabiti wa Matokeo ya Kliniki',
            description:
              'Kila tahadhari ya dawa hurejesha rekodi rasmi ya RegimenRisk inayoonyesha chanzo cha mwongozo.',
            startLine: 4,
            endLine: 9,
          },
          {
            id: 'geriatric-guard',
            stepLabel: 'Hatua 02',
            title: 'Ukaguzi wa Umri na Orodha ya Dawa',
            description:
              'Hukagua wagonjwa wazee (65+) na kusawazisha majina ya dawa kabla ya uchambuzi.',
            startLine: 11,
            endLine: 16,
          },
          {
            id: 'beers-check',
            stepLabel: 'Hatua 03',
            title: 'Vigezo vya AGS Beers Criteria',
            description:
              'Hubaini dawa zenye mzigo mkubwa wa anticholinergic zinazoongeza hatari ya madhara.',
            startLine: 18,
            endLine: 24,
          },
          {
            id: 'stopp-interaction',
            stepLabel: 'Hatua 04',
            title: 'Tahadhari ya Mwingiliano (STOPP/START)',
            description:
              'Hutambua mchanganyiko hatarishi wa dawa kama warfarin na NSAIDs kwa mapendekezo ya kitabibu.',
            startLine: 26,
            endLine: 33,
          },
        ],
      },
      {
        id: 'opportunity-query',
        filename: 'opportunity_bridge.ts',
        language: 'TypeScript / React',
        domain: 'Ugunduzi wa Fursa',
        code: `export interface Opportunity {
id: string;
country: string;
category: 'Scholarship' | 'Career' | 'Grant' | 'Internship';
remoteEligible: boolean;
deadlineIso: string;
}

export function matchGlobalPathways(
items: Opportunity[],
targetRegion: string,
category?: Opportunity['category']
): Opportunity[] {
const now = Date.now();
return items
  .filter((item) => Date.parse(item.deadlineIso) > now)
  .filter((item) =>
    targetRegion === 'Global'
      ? true
      : item.country === targetRegion || item.remoteEligible
  )
  .filter((item) => (!category ? true : item.category === category))
  .sort((a, b) => Date.parse(a.deadlineIso) - Date.parse(b.deadlineIso));
}`,
        steps: [
          {
            id: 'opp-contract',
            stepLabel: 'Hatua 01',
            title: 'Mkataba wa Aina za Fursa',
            description:
              'Huainisha fursa kwa makundi, nchi husika, uwezekano wa kazi za mbali na tarehe za mwisho.',
            startLine: 1,
            endLine: 7,
          },
          {
            id: 'deadline-filter',
            stepLabel: 'Hatua 02',
            title: 'Kuchuja Fursa Zilizo Hai',
            description:
              'Huondoa fursa zilizopitwa na muda moja kwa moja ili watumiaji waone fursa zilizo wazi pekee.',
            startLine: 14,
            endLine: 16,
          },
          {
            id: 'region-bridge',
            stepLabel: 'Hatua 03',
            title: 'Muunganiko wa Kenya na Dunia',
            description:
              'Hulinganisha waombaji kutoka Kenya na dunia nzima kwa fursa za ndani na za mtandaoni.',
            startLine: 17,
            endLine: 21,
          },
          {
            id: 'chrono-sort',
            stepLabel: 'Hatua 04',
            title: 'Mpangilio wa Tarehe za Mwisho',
            description:
              'Hupanga fursa kuanzia zile zinazofungwa mapema ili waombaji wasikose nafasi muhimu.',
            startLine: 22,
            endLine: 24,
          },
        ],
      },
      {
        id: 'ai-orchestrator',
        filename: 'clinical_ai_pipeline.ts',
        language: 'TypeScript / Mifumo ya AI',
        domain: 'AI Yenye Uthibitisho',
        code: `export interface SynthesisPacket {
summary: string;
riskSignals: string[];
requiresClinicianSignoff: boolean;
}

export async function runGuardedSynthesis(
rawClinicalNotes: string
): Promise<SynthesisPacket> {
const sanitized = rawClinicalNotes.trim().slice(0, 4000);
const structured = await invokeStructuredModel(sanitized);

if (!Array.isArray(structured.riskSignals)) {
  throw new Error('Schema contract violation: riskSignals missing');
}

return {
  summary: structured.summary,
  riskSignals: structured.riskSignals,
  requiresClinicianSignoff: true,
};
}`,
        steps: [
          {
            id: 'packet-type',
            stepLabel: 'Hatua 01',
            title: 'Udhibiti wa Mtaalamu wa Afya',
            description:
              'Huweka sharti la lazima la uthibitisho wa daktari au mfamasia katika kila matokeo ya AI.',
            startLine: 1,
            endLine: 5,
          },
          {
            id: 'input-bounds',
            stepLabel: 'Hatua 02',
            title: 'Ulinzi wa Taarifa Zinazoingia',
            description:
              'Husafisha na kupunguza urefu wa maelezo kabla ya kutumwa kwenye mfumo wa uchambuzi.',
            startLine: 7,
            endLine: 11,
          },
          {
            id: 'schema-assert',
            stepLabel: 'Hatua 03',
            title: 'Uthibitisho wa Muundo wa Data',
            description:
              'Hukataa matokeo yasiyofuata muundo sahihi kabla hayajafika kwenye kiolesura cha mtumiaji.',
            startLine: 13,
            endLine: 15,
          },
          {
            id: 'safe-handoff',
            stepLabel: 'Hatua 04',
            title: 'Uwasilishaji Salama',
            description:
              'Hurejesha ishara zilizothibitishwa huku binadamu akibaki msimamizi mkuu wa maamuzi.',
            startLine: 17,
            endLine: 22,
          },
        ],
      },
    ],
  },
  beyond: {
    marqueeText:
      'teknolojia | sayansi ya afya | akili bandia | usanifu wa anga | uwezo wa binadamu',
    sectionLabel: 'Zaidi ya Msimbo',
    heading: 'Udadisi wa kiakili, ufundi wa ubunifu na kujifunza daima.',
    photoCaptionTag: 'Mtazamo: Umbo na Kazi',
    photoQuote:
      '“Programu iliyobuniwa kwa uangalifu hubeba utulivu na uimara wa usanifu bora wa majengo.”',
    studioLabel: 'Mwelekeo wa Ubunifu',
    studioTitle: 'Kina cha Kukusudia, Mwanga Sahihi',
    studioTag: 'Maadili ya Studio',
    galleryDisclaimer:
      'Taswira za dhana zinazowakilisha usanifu, sayansi, jiografia na mwanga wa anga.',
    gallery: [
      {
        id: 'kenya-horizons',
        image: '/assets/photos/nairobi-skyline.jpg',
        imageAlt: 'Upeo wa Nairobi jioni ukiwakilisha ubunifu na mtazamo wa Kenya',
        theme: 'Kenya na Mandhari',
        caption: 'Mizizi ya Afrika Mashariki ikichochea ubunifu wa kimataifa.',
      },
      {
        id: 'spatial-architecture',
        image: '/assets/photos/modern-architecture.jpg',
        imageAlt: 'Ndani ya jengo la kisasa jeupe lenye mistari iliyopinda na kioo',
        theme: 'Usanifu na Ubunifu',
        caption: 'Uwiano sahihi, nyuso maridadi na utulivu wa kisanifu.',
      },
      {
        id: 'scientific-inquiry',
        image: '/assets/photos/pharma-research-lab.jpg',
        imageAlt: 'Mfamasia akipanga vidonge vya dawa katika maabara ya kitabibu',
        theme: 'Utafiti wa Kisayansi',
        caption: 'Nidhamu ya famasia ikiongoza usahihi wa mifumo ya programu.',
      },
      {
        id: 'creative-light',
        image: '/assets/photos/beyond-curiosity.jpg',
        imageAlt: 'Dawati la mbao lenye mwanga wa asili, daftari lililo wazi, vitabu, miwani, kahawa, kompyuta kibao na kompyuta mpakato',
        theme: 'Ubunifu wa Anga',
        caption: 'Udhibiti wa mwanga, mazingira tulivu na kina cha kiufundi.',
      },
    ],
    notes: [
      {
        id: 'inquiry',
        title: 'Udadisi wa Misingi Halisi',
        discipline: 'Mtazamo wa Utafiti',
        excerpt:
          'Kuuliza maswali ya kina katika taaluma mbalimbali, iwe ni kuchunguza mwingiliano wa dawa kwa wazee au kubuni mipaka safi ya mifumo.',
      },
      {
        id: 'architecture',
        title: 'Ufundi wa Anga na Mwonekano',
        discipline: 'Hisia za Ubunifu',
        excerpt:
          'Kujifunza uwiano wa usanifu, mwanga na nyuso za kioo ili kufanya zana changamano za kidijitali ziwe tulivu na rahisi kutumia.',
      },
      {
        id: 'growth',
        title: 'Muunganiko wa Maisha Yote',
        discipline: 'Uwezo wa Binadamu',
        excerpt:
          'Kushughulikia kila mradi kama mazoezi ya studio yenye nidhamu yanayochanganya umakini wa kisayansi, ubunifu na maboresho endelevu.',
      },
    ],
  },
  contact: {
    sectionLabel: 'Mawasiliano',
    heading:
      'Una wazo linalostahili kujengwa? Tushirikiane kuunda kitu chenye maana.',
    intro:
      'Niko tayari kwa mazungumzo kuhusu uhandisi wa programu, mifumo ya usaidizi wa maamuzi ya kitabibu, uotomatishaji wa AI na ushirikiano wenye tija.',
    phoneLabel: 'Simu / WhatsApp',
    callBtn: 'Piga Simu',
    emailLabel: 'Barua Pepe (Gmail)',
    copyBtn: 'Nakili Anwani',
    copyPhoneBtn: 'Nakili Nambari',
    copiedBtn: 'Imenakiliwa',
    openMailBtn: 'Fungua Barua Pepe',
    instagramLabel: 'Instagram',
    whatsappLabel: 'WhatsApp',
    githubLabel: 'GitHub',
    prefill: {
      eyebrow: 'Tayari Kutuma',
      description:
        'Mada na ujumbe wa ombi lako vimeandaliwa hapa chini. Tuma moja kwa moja kupitia barua pepe au WhatsApp, au nakili ujumbe.',
      emailBtn: 'Tuma kwa Barua Pepe',
      whatsappBtn: 'Tuma kwa WhatsApp',
      copyMessageBtn: 'Nakili Ujumbe',
      copiedMessageBtn: 'Ujumbe Umenakiliwa',
      dismissLabel: 'Funga ombi lililoandaliwa',
      cvBody:
        'Habari Michael,\n\nNingependa kuomba nakala ya wasifu wako (CV) wa hivi karibuni.\n\nAsante,',
      defaultBodyPrefix: 'Habari Michael,\n\nNinawasiliana kuhusu:',
    },
    form: {
      nameLabel: 'Jina Kamili',
      namePlaceholder: 'Jina lako',
      emailLabel: 'Barua Pepe',
      emailPlaceholder: 'wewe@mfano.com',
      subjectLabel: 'Mada',
      subjectPlaceholder: 'Swali la mradi, ushirikiano, au utafiti',
      messageLabel: 'Ujumbe',
      messagePlaceholder:
        'Eleza kwa ufupi unachojenga au unachotaka tushirikiane...',
      validationHint: 'Uwasilishaji uliothibitishwa na seva',
      submitBtn: 'Tuma Ujumbe',
      submittingBtn: 'Inatuma...',
      errName: 'Tafadhali weka jina lako kamili.',
      errEmail: 'Tafadhali weka anwani sahihi ya barua pepe.',
      errSubject: 'Tafadhali weka mada fupi.',
      errMessage: 'Tafadhali andika ujumbe mfupi (angalau herufi 10).',
      errSummary: 'Tafadhali kagua sehemu zilizoangaziwa kabla ya kutuma.',
      errNetwork: 'Hitilafu ya mtandao wakati wa kutuma. Tafadhali tuma barua pepe moja kwa moja kwenda michaelmuriuki707@gmail.com.',
      successFallback: 'Asante. Ujumbe wako umepokelewa.',
    },
  },
  landing: {
    navLinks: [
      { label: 'Kuhusu', sectionId: 'about' },
      { label: 'Miradi', sectionId: 'projects' },
      { label: 'Wasiliana', sectionId: 'contact' },
    ],
    enterNavCta: 'Wasifu',
    eyebrow: 'Karibu kutoka Nairobi, Kenya',
    headline: 'Kujenga Mawazo. Kuunda Uwezekano. Kuleta Matokeo.',
    supportingText:
      'Mtaalamu wa nyanja mbalimbali anayechunguza makutano ya teknolojia, akili bandia, sayansi ya famasia na ubunifu.',
    primaryCta: 'INGIA KWENYE WASIFU',
    secondaryCta: 'GUNDUA KAZI ZANGU',
    visualTitle: 'Utambulisho wa Anga wa Kimataifa',
    visualCaption:
      'Asili ya Nairobi ikiunganishwa na vituo vya teknolojia na utafiti wa kliniki duniani',
    pillars: [
      'Teknolojia',
      'Akili Bandia',
      'Sayansi ya Famasia',
      'Ubunifu',
    ],
    footerNote: 'Utambulisho wa Kidijitali na Wasifu wa Nyanja Mbalimbali',
    rightsReserved: 'Haki zote zimehifadhiwa.',
  },
  development: {
    sectionLabel: 'Sifa na Ukuaji',
    heading: 'Maendeleo ya Kitaaluma',
    subtitle:
      'Kujifunza kwa kuendelea, ukuaji wa kitaaluma na kutafuta utaalamu wa kina zaidi.',
    filterAriaLabel: 'Chuja maingizo ya maendeleo ya kitaaluma',
    allLabel: 'Zote',
    statusCompleted: 'Imekamilika',
    statusInProgress: 'Inaendelea',
    datePending: 'Tarehe inasubiriwa',
    placeholderTag: 'Inasubiri uthibitisho',
    verificationNote:
      'Maingizo yaliyopo hapa chini ni nafasi za muda zilizotengwa kwa sifa zilizothibitishwa. Hakuna vyeti, tarehe au shahada zisizothibitishwa zilizoonyeshwa.',
    viewCertificateBtn: 'Tazama Cheti',
    categories: {
      academic: 'Sifa za Kitaaluma',
      certifications: 'Vyeti vya Kitaaluma',
      training: 'Mafunzo ya Kiufundi',
      ongoing: 'Kujifunza Kunakoendelea',
    },
  },
  insights: {
    sectionLabel: 'Uandishi na Utafiti',
    heading: 'Mitazamo na Uandishi wa Kiufundi',
    subtitle:
      'Kuchunguza mawazo, kushiriki maarifa na kurekodi mchakato wa kujenga suluhisho zenye maana.',
    filterAriaLabel: 'Chuja makala kwa kategoria',
    allLabel: 'Zote',
    searchLabel: 'Tafuta makala',
    searchPlaceholder: 'Tafuta mada...',
    clearSearchLabel: 'Futa utafutaji',
    clearFiltersBtn: 'Ondoa vichujio',
    emptyState: 'Hakuna makala au rasimu inayolingana na kichujio chako.',
    draftNotice:
      'Maingizo ya sasa ni rasimu za mipango ya makala zinazosubiri uandishi kamili na mapitio kabla ya kuchapishwa.',
    draftDateLabel: 'Rasimu — tarehe bado',
    statusDraft: 'Rasimu',
    statusPublished: 'Imechapishwa',
    readTimeSuffix: 'dakika za kusoma',
    readDraftBtn: 'Soma Mpango',
    readArticleBtn: 'Soma Makala',
    backToListBtn: 'Rudi kwenye Makala',
    closeReaderLabel: 'Funga kisoma makala',
    referencesHeading: 'Marejeleo na Usomaji Zaidi',
    categories: {
      ai: 'AI na Teknolojia Mpya',
      architecture: 'Programu na Usanifu',
      automation: 'Uotomatishaji na Mtiririko',
      healthtech: 'Famasia na Afya ya Kidijitali',
      entrepreneurship: 'Ujasiriamali wa Teknolojia',
      projects: 'Masomo ya Miradi',
      research: 'Utafiti na Ukuaji',
    },
  },
  footer: {
    tagline: 'Kujenga Mawazo. Kuunda Uwezekano. Kuleta Matokeo.',
    rightsReserved: 'Haki zote zimehifadhiwa.',
  },
};
