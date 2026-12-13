export interface SlideCue {
  startPct: number;
  endPct: number;
  targetId: string;
  label: string;
  hint: string;
}

export interface LessonSlide {
  id: string;
  order: number;
  shortTitle: string;
  tag: string;
  title: string;
  subtitle: string;
  accent: 'teal' | 'blue' | 'gold' | 'coral';
  audioMain: string;
  audioSimple: string;
  /** Optional natural midpoint pause percentage (at a clean sentence break) to check student comprehension live */
  midCheckpointPct?: number;
  midCheckQuestion?: string;
  mainSpeech: string;
  simpleSpeech: string;
  simpleAnalogyTitle: string;
  simpleAnalogyPoints: string[];
  checkQuestion: string;
  /** Interactive mini-question asked at end/mid to test understanding actively */
  quickQuiz?: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
  cues: SlideCue[];
}

export interface SystemAudioItem {
  id: string;
  filename: string;
  speech: string;
}

export const SYSTEM_AUDIO: Record<string, SystemAudioItem> = {
  intro: {
    id: 'intro',
    filename: 'audio/intro-welcome.mp3',
    speech:
      'Habari yako rafiki yangu! Karibu sana katika darasa letu maalum la Data Analysis. Mimi naitwa Mr. Michael Jibulika, mwanafunzi wa Shahada ya Kwanza ya Hisabati na Takwimu, yaani Bachelor of Science in Mathematics and Statistics, katika Chuo Kikuu cha Dodoma, UDOM, na pia mwanzilishi wa DAMIC Global Services. Nimekuandalia mwongozo huu wa kisasa kwa mtindo wa picha na mifano halisi ya maisha yetu ili kukutoa hatua ya mwanzo kabisa hadi uwe mchambuzi bora wa data anayeaminika popote duniani. Lakini kabla hatujaanza somo letu, naomba nifahamu jina lako kwanza! Jaza jina lako hapo kwenye skrini ili tuweze kushirikiana vizuri darasani na nisije nikakuacha nyuma. Karibu sana!'
  },
  ready: {
    id: 'ready',
    filename: 'audio/ready-to-start.mp3',
    speech:
      'Asante sana rafiki yangu, nimefurahi sana kukufahamu! Sasa tuko tayari kabisa kuanza safari yetu ya kuwa wachambuzi mahiri wa data. Naomba ukae vizuri, uwe na daftari na kalamu pembeni kwa sababu tutachora pamoja kama tuko ubaoni. Sikiliza kwa makini na fuatilia alama za mwanga zinazokuonyesha sehemu ninayoielezea. Twende moja kwa moja kwenye somo la kwanza!'
  },
  check: {
    id: 'check',
    filename: 'audio/check-understood.mp3',
    speech:
      'Mpaka hapo tuliposimama, je umelipata somo hili vizuri na kulielewa kwa undani, au kuna sehemu bado ina ukungu kidogo? Usione aibu hata kidogo rafiki yangu, chagua hapo chini kama tuendelee mbele au nirudie kukuelezea kwa mfano mwepesi zaidi wa maisha yetu ya kila siku.'
  },
  praise: {
    id: 'praise',
    filename: 'audio/praise-continue.mp3',
    speech:
      'Hongera sana! Hiyo ndiyo roho ya mchambuzi makini wa data. Umefanya vizuri sana. Sasa tuendelee hatua inayofuata!'
  }
};

export const LESSON_SLIDES: LessonSlide[] = [
  {
    id: 'picha-kubwa',
    order: 1,
    shortTitle: 'Picha Kubwa',
    tag: 'Somo la 1 · Picha Kubwa',
    title: 'Mchambuzi wa Data Anahitaji Nguzo 7 — Coding ni Zana Tu',
    subtitle:
      'Wengi huanza na Python kisha wanashindwa kazini. Kampuni hazilipi kwa mistari ya code; zinalipa kwa majibu sahihi ya maswali ya biashara.',
    accent: 'teal',
    audioMain: 'audio/slide-01-main.mp3',
    audioSimple: 'audio/slide-01-simple.mp3',
    midCheckpointPct: 48,
    midCheckQuestion: 'Kabla hatujaangalia nguzo za buluu na njano, je, umeelewa kwa nini coding pekee haitoshi na nguzo tatu za kufikiri zinafanya nini?',
    mainSpeech:
      'Karibu sana kwenye somo letu la kwanza! Angalia ubaoni hapo kwenye mchoro wetu wa picha kubwa. Watu wengi sana wanaoanza kujifunza uchambuzi wa data hufanya kosa moja kubwa: wanakimbilia kujifunza kuandika code za Python au R siku ya kwanza, halafu baada ya miezi sita wanashangaa kwa nini hawapati kazi au wanapewa dataset ya kampuni wanashindwa kutoa jibu. Sikiliza ukweli huu muhimu: kampuni na taasisi hazikulipi kwa uzuri wa code zako; zinakulipa kwa majibu sahihi yanayosaidia kufanya maamuzi! Ndiyo maana katikati ya ramani yetu kuna Data Analyst, akizungukwa na nguzo saba kuu. Hebu tuzitazame kwa makini. Nguzo za kijani ni za kufikiri: kwanza ni kuuliza swali sahihi, yaani Problem Framing. Pili ni fikra za takwimu, yaani Statistical Thinking. Tatu ni kuelewa data, yaani Data Literacy. Halafu chini kuna nguzo za buluu za kuwasilisha: ya nne ni kuona na kuchora chati, yaani Visualization, na ya tano ni kusimulia hadithi ya data, yaani Storytelling. Kushoto kuna nguzo za njano za muktadha na uadilifu: ya sita ni kujua fani au biashara unayoichambua, na ya saba ni maadili na nidhamu ya kazi. Na pale chini kabisa kwenye boksi la mistari iliyokatika, ndipo tunapoona zana kama Excel, SQL, Python na Power BI. Kumbuka msemo huu: Zana ni gari, lakini nguzo saba ndizo dereva! Hata ukiwa na gari jipya la kifahari, kama hujui unaenda wapi na hujui sheria za barabarani, utapotea.',
    simpleSpeech:
      'Usijali kabisa rafiki yangu! Hebu tuweke pembeni maneno yote ya kitaalamu na tuifikirie hii picha kama dereva wa bodaboda au gari la abiria pale Dodoma. Ukitaka kufanya biashara ya usafiri, pikipiki au gari ndiyo Excel, SQL na Python. Lakini je, kununua pikipiki peke yake kunakufanya uwe dereva bora? Hapana! Lazima ujue ramani ya mji, ujue wapi kuna wateja, ujue sheria za usalama barabarani, na ujue kuongea vizuri na abiria. Katika Data Analysis, vile vitu vya kufikiri vizuri, kuuliza swali sahihi, kuelewa takwimu, na kuelezea majibu kwa lugha rahisi kwa bosi wako, ndivyo vinavyokufanya uwe mtaalamu wa kweli. Hata ukitumia Excel pekee yake lakini ukajibu swali la biashara kwa uaminifu, wewe tayari ni Data Analyst mzuri kuliko mtu anayejua Python lakini hajui anachokitafuta!',
    simpleAnalogyTitle: 'Mfano Mwepesi: Gari na Dereva',
    simpleAnalogyPoints: [
      'Zana (Excel, SQL, Python, Power BI) ni kama gari au bodaboda — ni chombo cha kukufikisha.',
      'Nguzo 7 (Swali, Takwimu, Data, Chati, Hadithi, Biashara, Maadili) ndizo dereva anayejua njia.',
      'Anza kujenga uwezo wa kufikiri pamoja na zana moja baada ya nyingine.'
    ],
    checkQuestion:
      'Je, umeelewa tofauti kati ya Zana (kama Excel na Python) na Nguzo Saba za Data Analyst?',
    quickQuiz: {
      question: 'Kampuni inakulipa kama Data Analyst kwa ajili ya nini hasa?',
      options: [
        'Kuandika mistari mingi ya code za Python',
        'Kujibu maswali ya biashara kwa usahihi na kusaidia maamuzi',
        'Kuchora chati za 3D zenye rangi nyingi'
      ],
      correctIndex: 1,
      explanation: 'Sahihi! Zana ni gari tu; kampuni inalipa kwa majibu ya uhakika yanayoongoza maamuzi.'
    },
    cues: [
      {
        startPct: 0,
        endPct: 24,
        targetId: 'picha-myth',
        label: 'Dhana Potofu vs Ukweli',
        hint: 'Kwa nini coding pekee haitoshi kupata kazi ya uchambuzi'
      },
      {
        startPct: 24,
        endPct: 48,
        targetId: 'picha-green',
        label: 'Nguzo za Kijani · Kufikiri',
        hint: 'Kuuliza swali, takwimu na kuelewa data'
      },
      {
        startPct: 48,
        endPct: 68,
        targetId: 'picha-blue',
        label: 'Nguzo za Buluu · Kuwasilisha',
        hint: 'Kuona kwa chati na kusimulia hadithi'
      },
      {
        startPct: 68,
        endPct: 84,
        targetId: 'picha-gold',
        label: 'Nguzo za Njano · Muktadha',
        hint: 'Kujua biashara na maadili ya kazi'
      },
      {
        startPct: 84,
        endPct: 100,
        targetId: 'picha-tools',
        label: 'Zana ni Gari, Nguzo ni Dereva',
        hint: 'Excel, SQL, Python na Power BI ni vyombo vya kutekeleza'
      }
    ]
  },
  {
    id: 'safari',
    order: 2,
    shortTitle: 'Mzunguko wa SAFARI',
    tag: 'Somo la 2 · Ramani ya Kila Uchambuzi',
    title: 'SAFARI: Hatua Sita Ambazo Kila Kazi ya Data Inapitia',
    subtitle:
      'Herufi sita zinazokuongoza kuanzia swali la kwanza mpaka ripoti ya mwisho, pamoja na mitego sita ya kuepuka.',
    accent: 'blue',
    audioMain: 'audio/slide-02-main.mp3',
    audioSimple: 'audio/slide-02-simple.mp3',
    midCheckpointPct: 54,
    midCheckQuestion: 'Tumeshamaliza S, A, na F (Swali, Angalia, Fanya Usafi). Je, tuendelee na A, R, I?',
    mainSpeech:
      'Sasa twende kwenye moyo wa mfumo wetu mzima: neno moja fupi lenye herufi sita — SAFARI! Ukikumbuka neno SAFARI, hutapotea kamwe kwenye uchambuzi wowote wa data, uwe mkubwa au mdogo. Hebu tupite kituo kimoja baada ya kingine kwenye mchoro wetu, na uangalie pia visanduku vyekundu vilivyo juu vinavyoitwa Mitego. Herufi ya kwanza S ni Swali. Kabla hujafungua Excel au SQL, andika swali moja wazi na uamuzi unaotegemea jibu hilo. Mtego wake ni kuanza kuchokonoa data bila swali. Herufi ya pili A ni Angalia data. Hapa unakagua muundo wa meza yako, idadi ya mistari yaani rows, aina za columns, na kusoma maana ya kila safu. Mtego ni kuamini data moja kwa moja bila kuikagua. Herufi ya tatu F ni Fanya usafi. Unashughulikia data zilizopotea yaani missing values, nakala zinazojirudia yaani duplicates, na namba zisizo za kawaida yaani outliers. Mtego mkubwa hapa ni kufuta outlier bila kuchunguza, kumbe pengine ni mteja halisi aliyenunua mzigo mkubwa! Herufi ya nne A ni Analiza. Hapa unachora chati za awali, unakagua masharti ya takwimu, na kufanya test sahihi. Mtego ni kuchagua test isiyoendana na aina ya data yako. Herufi ya tano R ni Rudia na hakiki. Angalia kama ukibadilisha njia kidogo majibu yanabaki palepale, na hakikisha code au fomula zako zinaendeshwa upya vizuri. Mtego ni kutorudia uhakiki. Na herufi ya sita I ni Isimulie. Tengeneza chati safi na pendekezo linalotekelezeka. Mtego mkubwa ni kudai kuwa kitu kimoja kimesababisha kingine, yaani causation, bila ushahidi wa kutosha. Na angalia mshale wa chini: matokeo mazuri huzaa swali jipya, na safari inaanza tena!',
    simpleSpeech:
      'Sawa rafiki yangu, tuweke SAFARI kwenye mfano halisi wa kawaida kabisa: tuseme una duka la nafaka na mchele, unataka kujua kwa nini faida mwezi huu imeshuka. S, Swali: unauliza, ni bidhaa gani ilishuka mauzo wiki tatu zilizopita? A, Angalia data: unafungua daftari lako la mauzo kuona kama tarehe zote na bei zimeandikwa. F, Fanya usafi: unagundua karani aliandika debe moja kwa shilingi elfu mbili badala ya ishirini elfu, na siku ya Jumanne iliandikwa mara mbili; unarekebisha na kuandika pembeni ulichokirekebisha. A, Analiza: unajumlisha mauzo ya maharagwe, mchele na mahindi kwa kila wiki kuona wapi palipungua. R, Rudia: unahakikisha hesabu zako kwa kupiga jumla mara ya pili ili usidanganye bosi. I, Isimulie: unamwambia mwenye duka kwa lugha rahisi kwamba mchele ulishuka kwa asilimia thelathini kwa sababu bei ya jumla ilipanda, hivyo tubadilishe msambazaji. Hiyo ndiyo SAFARI yote!',
    simpleAnalogyTitle: 'Mfano wa Duka la Nafaka: SAFARI kwa Vitendo',
    simpleAnalogyPoints: [
      'S (Swali): Kwa nini faida ya duka imeshuka mwezi huu?',
      'A (Angalia): Kagua daftari la mauzo kama tarehe na bei zote zipo.',
      'F (Fanya usafi): Ondoa mauzo yaliyoandikwa mara mbili na rekebisha bei iliyokosewa.',
      'A (Analiza): Linganisha mauzo ya mchele, mahindi na maharagwe.',
      'R (Rudia): Hakiki jumla zako zinalingana na risiti za benki.',
      'I (Isimulie): Toa ripoti fupi yenye ushauri wa kuchukua hatua.'
    ],
    checkQuestion:
      'Je, umeelewa hatua sita za SAFARI na kwa nini kila hatua ina mtego wake?',
    quickQuiz: {
      question: 'Ukikuta namba kubwa sana isiyo ya kawaida (outlier) wakati wa Fanya Usafi, nini hatua sahihi?',
      options: [
        'Kuifuta mara moja ili wastani uwe mzuri',
        'Kuichunguza kwanza kama ni kosa la kuandika au ukweli wa biashara',
        'Kuibadilisha iwe sawa na wastani'
      ],
      correctIndex: 1,
      explanation: 'Mtego wa F ni kufuta outlier bila kuchunguza — huenda akawa mteja mkubwa halali!'
    },
    cues: [
      {
        startPct: 0,
        endPct: 22,
        targetId: 'safari-s',
        label: 'S · Swali (Mtego: Kuanza bila swali)',
        hint: 'Andika swali moja na uamuzi unaotegemea jibu'
      },
      {
        startPct: 22,
        endPct: 37,
        targetId: 'safari-a1',
        label: 'A · Angalia Data',
        hint: 'Kagua rows, types na data dictionary'
      },
      {
        startPct: 37,
        endPct: 54,
        targetId: 'safari-f',
        label: 'F · Fanya Usafi',
        hint: 'Shughulikia missing values, duplicates na outliers kwa umakini'
      },
      {
        startPct: 54,
        endPct: 68,
        targetId: 'safari-a2',
        label: 'A · Analiza',
        hint: 'Chagua uchambuzi na statistical test sahihi'
      },
      {
        startPct: 68,
        endPct: 82,
        targetId: 'safari-r',
        label: 'R · Rudia na Hakiki',
        hint: 'Thibitisha matokeo kwa njia ya pili na endesha upya'
      },
      {
        startPct: 82,
        endPct: 100,
        targetId: 'safari-i',
        label: 'I · Isimulie & Mzunguko',
        hint: 'Chati safi, pendekezo, na kuzaliwa kwa swali jipya'
      }
    ]
  },
  {
    id: 'ngazi-12',
    order: 3,
    shortTitle: 'Ngazi ya Wiki 12',
    tag: 'Somo la 3 · Ratiba & Kukumbuka',
    title: 'Ngazi ya Wiki 12: Ujuzi Mmoja Kwa Wakati + Mbinu 5 za Kukumbuka',
    subtitle:
      'Mtindo wa Data With Baraa: usisome kila kitu kwa pupa. Panda ngazi moja kila wiki mbili, jenga kitu halisi, na tumia mbinu tano za kumbukumbu.',
    accent: 'gold',
    audioMain: 'audio/slide-03-main.mp3',
    audioSimple: 'audio/slide-03-simple.mp3',
    midCheckpointPct: 48,
    midCheckQuestion: 'Umeona ngazi za wiki 1 hadi 8 (Misingi, Excel, SQL, Takwimu). Je, tuendelee na Wiki 9–12 na Mbinu 5 za Kukumbuka?',
    mainSpeech:
      'Moja ya sababu kubwa zinazowafanya wanafunzi wengi wakate tamaa mapema ni kujaribu kujifunza Excel, SQL, Python, Power BI na Takwimu zote kwa wiki moja! Huko ni kuchanganya ubongo. Angalia ngazi yetu ya wiki kumi na mbili iliyopangwa vizuri kama mtindo wa walimu bora duniani kama Data With Baraa. Hatua ya kwanza, Wiki ya kwanza na ya pili, unaanza na Misingi: kuelewa aina za data, kuunda swali zuri, na takwimu za maelezo kama wastani. Hatua ya pili, Wiki ya tatu na ya nne, unaingia kwenye Excel: kusafisha data, kutumia Pivot Tables, na kuchora chati za msingi. Hatua ya tatu, Wiki ya tano na ya sita, unajifunza SQL ili uweze kuuliza maswali moja kwa moja kwenye database za kampuni kwa SELECT, JOIN na GROUP BY. Hatua ya nne, Wiki ya saba na ya nane, unaimarisha Takwimu za Kuthibitisha: Hypothesis tests, Confidence Intervals, na Effect Size. Hatua ya tano, Wiki ya tisa na ya kumi, unaingia kwenye Visualization na Power BI au Tableau kujenga dashboards zenye hadithi. Hatua ya sita, Wiki ya kumi na moja na ya kumi na mbili, unafanya Mradi Kamili wa SAFARI na kuuweka kwenye portfolio yako! Baada ya hapo ndipo unaongeza Python na Git kwa urahisi. Na ili usisahau unayojifunza, tumia mbinu tano za kukumbuka: chora picha ubaoni au daftarini kwa mkono, tumia vifupi vya SAFARI na S-T-D-O-H-F-M, fundisha mtu mwingine kwa dakika tano, rudia siku ya kwanza, ya tatu, ya saba na ya kumi na nne, na jenga mradi halisi wenye data chafu.',
    simpleSpeech:
      'Rafiki yangu, fikiri kama unajenga nyumba ya ghorofa. Huwezi kupaka rangi kabla hujamwaga msingi na kuinua kuta! Ngazi ya wiki kumi na mbili inakupa utaratibu tulivu: wiki mbili za kwanza unazoea kufikiri kama mchambuzi, kisha wiki mbili unashika Excel tu mpaka unaiweza, halafu SQL, halafu Takwimu, halafu Power BI, halafu mradi wako mwenyewe. Kila siku chukua dakika thelathini tu! Rudia ulichosoma jana, fanya zoezi moja dogo, na ukiwa na rafiki yako mwelezee kwa mdomo ulichojifunza. Ukiona huwezi kumuelezea kwa urahisi, hapo ndipo ujue bado panahitaji kurudiwa.',
    simpleAnalogyTitle: 'Kujenga Nyumba Hatua kwa Hatua',
    simpleAnalogyPoints: [
      'Usiruke ngazi: maliza wiki 2 za Excel kabla ya kuhamia SQL.',
      'Dakika 30 kila siku ni bora kuliko kusoma saa 6 siku ya Jumapili pekee.',
      'Chora michoro kwenye daftari na mfundishe rafiki ili ubongo usisahau.'
    ],
    checkQuestion:
      'Je, mpangilio huu wa ngazi ya wiki 12 na mbinu 5 za kukumbuka umekaa sawa akilini mwako?',
    cues: [
      {
        startPct: 0,
        endPct: 26,
        targetId: 'ngazi-step-1',
        label: 'Wiki 1–4 · Misingi & Excel',
        hint: 'Aina za data, maswali sahihi, usafishaji na Pivot Tables'
      },
      {
        startPct: 26,
        endPct: 48,
        targetId: 'ngazi-step-2',
        label: 'Wiki 5–8 · SQL & Takwimu',
        hint: 'Kuuliza database na kupima uthabiti wa matokeo'
      },
      {
        startPct: 48,
        endPct: 72,
        targetId: 'ngazi-step-3',
        label: 'Wiki 9–12 · BI & Mradi Kamili',
        hint: 'Dashboards, portfolio na kisha Python/Git'
      },
      {
        startPct: 72,
        endPct: 100,
        targetId: 'ngazi-memory',
        label: 'Mbinu 5 za Kukumbuka',
        hint: 'Chora, Kifupi, Fundisha tena, Rudia kwa vipindi, Jenga mradi'
      }
    ]
  },
  {
    id: 'nguzo-1-swali',
    order: 4,
    shortTitle: 'Nguzo 1: Swali',
    tag: 'Somo la 4 · Nguzo ya 1 (S)',
    title: 'Kuuliza Swali Sahihi (Problem Framing, SMART & Metrics)',
    subtitle:
      'Kazi ya data huanza kabla ya data. Chuja tatizo kubwa la biashara kupitia funeli hadi lifikie uamuzi unaopimika na KPI isiyokanganya.',
    accent: 'teal',
    audioMain: 'audio/slide-04-main.mp3',
    audioSimple: 'audio/slide-04-simple.mp3',
    midCheckpointPct: 52,
    midCheckQuestion: 'Umeona funeli ya kuchuja tatizo la biashara kuwa Swali la Data. Je, tuendelee kwenye Metric na Uamuzi?',
    mainSpeech:
      'Tunaanza kuchambua nguzo zetu saba moja baada ya nyingine. Nguzo ya kwanza ni Kuuliza Swali Sahihi, yaani Problem Framing. Angalia mchoro wa funeli ubaoni. Mara nyingi bosi au mteja atakufuata na tatizo kubwa lisilo na mipaka, kwa mfano: "Mauzo yanashuka na hatujui kwa nini!" Hili si swali la data bado, ni malalamiko ya biashara. Kazi yako kama Data Analyst ni kulichuja kupitia funeli hii yenye ngazi nne. Ngazi ya kwanza ni Tatizo la Biashara: "Mauzo yanashuka." Ngazi ya pili, unalitafsiri kuwa Swali la Data: "Je, wastani wa mauzo ya kila wiki katika Mkoa wa Dodoma ulishuka kwa kiasi gani kati ya robo ya pili na robo ya tatu ya mwaka?" Hapo sasa kuna mahali, kuna kipimo, na kuna muda! Ngazi ya tatu ni Metric na Data: kipimo chako ni mauzo ya wiki kwa Shilingi za Kitanzania, na data inatoka kwenye jedwali rasmi la mauzo. Ngazi ya nne, na muhimu kuliko zote, ni Uamuzi: "Baada ya kupata jibu, je tuongeze matangazo Mkoa wa Dodoma au tubadilishe bei?" Kumbuka kanuni ya SMART: swali liwe Specific, Measurable, Achievable, Relevant, na Time-bound. Pia hakikisha neno kama "mteja hai" yaani active customer lina maana moja tu isiyokanganya.',
    simpleSpeech:
      'Hebu tufanye iwe rahisi sana. Fikiria unaenda hospitali unamwambia daktari, "Naumwa mwili mzima!" Daktari hawezi kukuandikia dawa hapo hapo. Lazima aulize maswali yenye mipaka: homa ilianza lini? Inauma kichwani au tumboni? Joto limefika nyuzi ngapi? Hiyo ndiyo funeli tunayoiona hapa! "Biashara inadorora" ni sawa na kusema "naumwa". Lakini ukisema "Mauzo ya vinywaji tawi la Mwanza yalishuka kwa asilimia kumi na tano mwezi wa nane ukilinganisha na mwezi wa saba", hapo daktari wa data anaweza kupima na kutoa dawa sahihi!',
    simpleAnalogyTitle: 'Daktari Haandiki Dawa Bila Vipimo',
    simpleAnalogyPoints: [
      'Malalamiko ("Mauzo mabaya") hayapimiki.',
      'Swali la Data lazima liwe na Kipimo (TZS/%), Kundi/Mahali, na Muda.',
      'Kila swali lazima lijibu: "Tukipata jibu, tutachukua hatua gani?"'
    ],
    checkQuestion:
      'Je, umeelewa jinsi ya kugeuza tatizo kubwa la biashara kuwa swali sahihi la data?',
    cues: [
      {
        startPct: 0,
        endPct: 26,
        targetId: 'funnel-1',
        label: 'Ngazi 1 · Tatizo la Biashara',
        hint: 'Kauli pana isiyopimika moja kwa moja'
      },
      {
        startPct: 26,
        endPct: 52,
        targetId: 'funnel-2',
        label: 'Ngazi 2 · Swali la Data (SMART)',
        hint: 'Swali mahususi lenye kulinganisha na muda kamili'
      },
      {
        startPct: 52,
        endPct: 75,
        targetId: 'funnel-3',
        label: 'Ngazi 3 · Metric na Data',
        hint: 'Kufafanua kipimo halisi na jedwali husika'
      },
      {
        startPct: 75,
        endPct: 100,
        targetId: 'funnel-4',
        label: 'Ngazi 4 · Uamuzi wa Hatua',
        hint: 'Kila uchambuzi lazima uongoze maamuzi ya kweli'
      }
    ]
  },
  {
    id: 'nguzo-2-takwimu',
    order: 5,
    shortTitle: 'Nguzo 2: Takwimu',
    tag: 'Somo la 5 · Nguzo ya 2 (T)',
    title: 'Fikra za Takwimu: Bahati au Ukweli? (p-value, CI & Effect Size)',
    subtitle:
      'Takwimu si kukariri fomula tu; ni uwezo wa kutofautisha tofauti halisi na kubahatisha, na kuelewa athari ya outliers.',
    accent: 'teal',
    audioMain: 'audio/slide-05-main.mp3',
    audioSimple: 'audio/slide-05-simple.mp3',
    midCheckpointPct: 58,
    midCheckQuestion: 'Umeelewa eneo la 95% na mikia ya p-value kwenye mchoro? Je, tuingie kwenye Effect Size na Jaribio la Bilionea?',
    mainSpeech:
      'Karibu kwenye nguzo ya pili, somo linalonivutia sana kama mwanafunzi wa Mathematics and Statistics pale UDOM: Fikra za Takwimu! Watu wengi wanaogopa takwimu kwa sababu wanadhani ni kukariri fomula ngumu. Hapana! Takwimu ni chombo cha kujibu swali moja kuu: Je, tofauti ninayoiona kwenye data yangu ni ya kweli, au imetokea tu kwa bahati mbaya? Angalia mkunjo huu wa Normal Distribution ubaoni. Katikati kabisa kuna eneo jeupe lenye asilimia tisini na tano ya matokeo ya kawaida ikiwa dhana ya awali, yaani Null Hypothesis H-zero, ni kweli — kwamba hakuna tofauti. Sasa tazama mikia miwili myekundu pembeni, zaidi ya alama ya plus au minus moja nukta tisa sita. Kila mkia una asilimia mbili nukta tano. Matokeo yako yakianguka mbali kwenye mkia mwekundu, kama nukta yetu ya zed sawa na mbili nukta nne, maana yake p-value ni ndogo chini ya sifuri nukta sifuri tano! Hii inatuambia kuwa ingekuwa nadra sana kupata matokeo haya kama H-zero ingekuwa kweli, hivyo tunakataa H-zero. Lakini tahadhari kubwa: p-value ndogo haimaanishi athari ni kubwa! Ukiwa na sampuli kubwa sana, tofauti ndogo ya shilingi mia moja inaweza kutoa p ndogo. Ndiyo maana lazima uripoti Effect Size ili kuonyesha ukubwa wa tofauti, pamoja na Confidence Interval. Pia chini kwenye kisanduku cha majaribio, jaribu kuongeza outlier mmoja mkubwa uone jinsi Mean inavyovutwa juu huku Median ikibaki imara!',
    simpleSpeech:
      'Tulia rafiki yangu, tuielewe p-value kwa mchezo wa sarafu ya shilingi mia tano! Fikiria rafiki yako anakwambia sarafu yake ni ya haki. Unairusha mara kumi; ikija kichwa mara tano au sita, huo ni ule mlima wa katikati wa kawaida — huna shaka. Lakini fikiria ukiirusha mara kumi na zote kumi zikaja kichwa! Hilo ni tukio nadra sana liko kule kwenye mkia mwekundu. Utashuku kuwa hii sarafu ina hila! Ndivyo p-value inavyofanya kazi: inapima kama matokeo uliyoyaona ni ya kawaida au ni nadra sana kutokea kwa bahati. Na kuhusu Mean na Median: ukikaa na watu wanne wenye mshahara wa laki tano kila mmoja, halafu akaingia bilionea mmoja mwenye bilioni moja, wastani wa Mean utasema kila mtu ana milioni mia mbili — huo ni uongo! Median ndiyo inayobaki katikati na kusema ukweli.',
    simpleAnalogyTitle: 'Sarafu ya Haki & Bilionea Kwenye Kikundi',
    simpleAnalogyPoints: [
      'p-value ndogo (< 0.05) = matokeo ni nadra kutokea kwa bahati pekee.',
      'Effect Size = je, tofauti hiyo ina uzito na maana kivitendo?',
      'Median hailaghaiwi na namba moja kubwa kupita kiasi (outlier) kama Mean.'
    ],
    checkQuestion:
      'Je, sasa unaona maana halisi ya p-value, Effect Size, na tofauti ya Mean vs Median?',
    quickQuiz: {
      question: 'Ikiwa una p = 0.001 lakini tofauti ya mauzo ni shilingi 50 tu kwa mwezi, nini maana yake?',
      options: [
        'Tofauti ina uhakika wa kitakwimu, lakini Effect Size (athari kivitendo) ni ndogo sana',
        'Kuna asilimia 99.9 kuwa mauzo yataongezeka mara mbili',
        'Lazima ufute data zote uanze upya'
      ],
      correctIndex: 0,
      explanation: 'Statistically significant haimaanishi practically significant — daima angalia Effect Size!'
    },
    cues: [
      {
        startPct: 0,
        endPct: 30,
        targetId: 'stats-center',
        label: '95% ya Kawaida (H₀ ni Kweli)',
        hint: 'Matokeo yanayotokea kwa bahati ya kawaida bila tofauti halisi'
      },
      {
        startPct: 30,
        endPct: 60,
        targetId: 'stats-tails',
        label: 'Mikia ya p-value (< 0.05)',
        hint: 'Matokeo nadra yanayotupa ushahidi wa kukataa H₀'
      },
      {
        startPct: 60,
        endPct: 82,
        targetId: 'stats-effect',
        label: 'Effect Size & Confidence Interval',
        hint: 'Ukubwa halisi wa athari na wigo wa uhakika'
      },
      {
        startPct: 82,
        endPct: 100,
        targetId: 'stats-sandbox',
        label: 'Jaribio Hai: Mean vs Median',
        hint: 'Angalia outlier anavyovuta Mean huku Median ikibaki imara'
      }
    ]
  },
  {
    id: 'nguzo-3-data',
    order: 6,
    shortTitle: 'Nguzo 3: Kuelewa Data',
    tag: 'Somo la 6 · Nguzo ya 3 (D)',
    title: 'Kuelewa Data: Ngazi 4 za Variables, Sampling Bias & Missing Data',
    subtitle:
      'Aina ya variable inaamua hesabu na test unazoruhusiwa kutumia. Usijaribu kupiga wastani wa mikoa au kudanganywa na Survivorship Bias!',
    accent: 'teal',
    audioMain: 'audio/slide-06-main.mp3',
    audioSimple: 'audio/slide-06-simple.mp3',
    midCheckpointPct: 50,
    midCheckQuestion: 'Umepata tofauti kati ya Nominal na Ordinal? Je, tuendelee na Interval, Ratio na ubora wa data?',
    mainSpeech:
      'Sasa tuangalie nguzo ya tatu: Kuelewa Data, yaani Data Literacy. Hapa ndipo wachambuzi wengi hufanya makosa ya aibu kwa kutumia fomula ya hisabati kwenye data isiyoruhusu hesabu hiyo! Tazama ngazi nne za variables zilizopanda kutoka kushoto kwenda kulia. Ngazi ya kwanza ni Nominal: haya ni majina au makundi yasiyo na mpangilio, kama Mkoa wa Dodoma, Mwanza, Arusha, au Jinsia. Hapa unaruhusiwa kuhesabu tu na kupata Mode au kutumia Chi-square; huwezi kusema Dodoma jumlisha Mwanza ugawanye kwa mbili! Ngazi ya pili ni Ordinal: kuna mpangilio wa daraja, kama Kiwango cha Elimu au maoni ya Likert kutoka moja hadi tano. Hapa unaweza kupanga na kupata Median, na kutumia Mann-Whitney au Spearman. Ngazi ya tatu ni Interval: pengo kati ya namba ni sawa lakini hakuna sifuri halisi ya kutokuwepo kitu, kama joto la nyuzi joto Celsius. Hapa unaruhusiwa kutoa na kupata Mean na SD. Ngazi ya nne ya juu kabisa ni Ratio: ina sifuri halisi, kama kipato kwa shilingi, umri, au uzito. Sifuri inamaanisha hakuna kabisa, hivyo unaweza kugawanya na kusema huyu ana kipato mara mbili ya yule! Zaidi ya hayo, jifunze kutengeneza Data Dictionary ya kila column, chunguza aina tatu za data zilizopotea — MCAR, MAR na MNAR — na usiwahi kufuta outlier kabla hujachunguza kama ni kosa la kuandika au ukweli wa biashara.',
    simpleSpeech:
      'Hapa fikiria namba za jezi za wachezaji wa mpira wa miguu uwanjani! Mchezaji mmoja amevaa namba kumi, na mwingine amevaa namba tano. Je, unaweza kusema mchezaji namba kumi ana thamani mara mbili ya namba tano? Hapana, hiyo ni Nominal — ni lebo tu! Lakini tukipima idadi ya magoli waliyofunga msimu huu, magoli kumi ni mara mbili ya magoli matano, na magoli sifuri maana yake hajafunga goli hata moja — hiyo ndiyo Ratio! Ukijua daraja la data yako, huwezi kuchagua hesabu mbaya kamwe.',
    simpleAnalogyTitle: 'Namba ya Jezi vs Idadi ya Magoli',
    simpleAnalogyPoints: [
      'Nominal (Namba ya jezi, Mkoa): Ni jina tu, hesabu pekee ni kuhesabu idadi.',
      'Ordinal (Daraja la 1, 2, 3): Ina mpangilio, lakini pengo kati yake si lazima liwe sawa.',
      'Interval (Joto °C): Pengo ni sawa, lakini 0°C haimaanishi hakuna joto.',
      'Ratio (Pesa, Umri, Magoli): 0 ni hakuna kabisa, hesabu zote zinaruhusiwa.'
    ],
    checkQuestion:
      'Je, umeelewa ngazi nne za data (Nominal, Ordinal, Interval, Ratio) na tahadhari ya data zilizopotea?',
    cues: [
      {
        startPct: 0,
        endPct: 28,
        targetId: 'scale-nominal',
        label: '1. Nominal (Majina / Makundi)',
        hint: 'Kuhesabu, Mode na Chi-square pekee'
      },
      {
        startPct: 28,
        endPct: 50,
        targetId: 'scale-ordinal',
        label: '2. Ordinal (Mpangilio / Daraja)',
        hint: 'Median, Mann-Whitney na Spearman'
      },
      {
        startPct: 50,
        endPct: 72,
        targetId: 'scale-interval',
        label: '3. Interval (Pengo Sawa)',
        hint: 'Mean, SD, t-test na ANOVA (hakuna zero halisi)'
      },
      {
        startPct: 72,
        endPct: 100,
        targetId: 'scale-ratio',
        label: '4. Ratio & Ubora wa Data',
        hint: 'Zero halisi, uwiano, Data Dictionary na Missingness'
      }
    ]
  },
  {
    id: 'nguzo-4-visual',
    order: 7,
    shortTitle: 'Nguzo 4: Visualization',
    tag: 'Somo la 7 · Nguzo ya 4 (O)',
    title: 'Kuona na Kuchora: Chati Sahihi kwa Swali Sahihi',
    subtitle:
      'Mtindo wa Data With Baraa: usianze na chati unayoipenda au pie chart ya 3D. Anza na swali la mtazamaji na ondoa kelele zote.',
    accent: 'blue',
    audioMain: 'audio/slide-07-main.mp3',
    audioSimple: 'audio/slide-07-simple.mp3',
    midCheckpointPct: 45,
    midCheckQuestion: 'Umeona chati gani inatumika kulinganisha makundi na mwenendo wa muda? Je, tuendelee na Scatter, Histogram na Chati Bora?',
    mainSpeech:
      'Tunafika kwenye nguzo ya nne: Kuona na Kuchora, yaani Data Visualization. Kosa la wanaoanza ni kuchora chati ya rangi za upinde wa mvua au pie chart yenye vipande ishirini vya 3D ili mradi tu ionekane ya kupendeza! Chati bora ni ile inayojibu swali moja ndani ya sekunde tatu. Angalia kadi nne ubaoni. Kwanza, ukijiuliza "Kipi ni kikubwa zaidi kati ya makundi?", tumia Bar Chart iliyopangwa kutoka kubwa kwenda ndogo, na hakikisha axis yake inaanza kwenye sifuri ili usidanganye macho. Pili, ukijiuliza "Hali imebadilikaje kwa muda?", tumia Line Chart na weka alama ya namba kwenye nukta muhimu. Tatu, ukijiuliza "Je, vitu viwili vya namba vinahusiana?", kama gharama za matangazo na mauzo, tumia Scatter Plot pamoja na trend line. Nne, ukijiuliza "Data zangu zimetawanyikaje?", tumia Histogram au Boxplot. Sasa angalia chini uone mfano wa Data With Baraa: upande wa kushoto kuna chati mbaya yenye kelele, mstari uliokatwa katikati ya axis, na rangi nyingi zisizo na maana. Upande wa kulia kuna chati bora yenye kichwa kinachosema matokeo moja kwa moja — "Mauzo ya Mwanza yalishuka 18% baada ya Machi" — ikiwa na rangi moja kuu ya kuvuta jicho kwenye ujumbe!',
    simpleSpeech:
      'Fikiria chati kama ishara ya barabarani! Unapoendesha gari huna muda wa kusoma gazeti lililoandikwa kwenye bango la barabarani; unahitaji alama moja safi inayokwambia "Kona Kali" au "Simama". Hivyo ndivyo chati inavyopaswa kuwa: kulinganisha bidhaa tumia Bar Chart; kuonyesha miezi tumia Line Chart; kuonyesha uhusiano wa vitu viwili tumia Scatter Plot; kuonyesha mtawanyiko tumia Histogram. Na kichwa cha chati kisiandike tu "Chati ya Mauzo", kiandike matokeo yenyewe kama "Mahindi yaliongoza kwa mauzo ya TZS Milioni 45".',
    simpleAnalogyTitle: 'Chati Kama Bango la Barabarani',
    simpleAnalogyPoints: [
      'Swali: Kipi kikubwa? → Bar chart iliyopangwa (ianze sifuri!).',
      'Swali: Mwenendo wa muda? → Line chart.',
      'Swali: Vinahusiana? → Scatter plot.',
      'Swali: Mtawanyiko upoje? → Histogram / Boxplot.'
    ],
    checkQuestion:
      'Je, umeelewa namna ya kuchagua chati sahihi kulingana na swali na kuepuka chati zenye kelele?',
    cues: [
      {
        startPct: 0,
        endPct: 26,
        targetId: 'viz-bar',
        label: 'Bar Chart · Linganisha Makundi',
        hint: 'Panga kuanzia kubwa kwenda ndogo na anza na sifuri'
      },
      {
        startPct: 26,
        endPct: 45,
        targetId: 'viz-line',
        label: 'Line Chart · Mwenendo wa Muda',
        hint: 'Inaonyesha kupanda na kushuka kwa wiki, miezi au miaka'
      },
      {
        startPct: 45,
        endPct: 68,
        targetId: 'viz-scatter-hist',
        label: 'Scatter & Histogram',
        hint: 'Uhusiano wa numeric mbili na mtawanyiko wa data'
      },
      {
        startPct: 68,
        endPct: 100,
        targetId: 'viz-makeover',
        label: 'Chati Mbaya vs Chati Bora',
        hint: 'Kichwa kiseme matokeo na ondoa kelele zisizo za lazima'
      }
    ]
  },
  {
    id: 'nguzo-5-6-7',
    order: 8,
    shortTitle: 'Hadithi, Fani & Maadili',
    tag: 'Somo la 8 · Nguzo ya 5, 6 & 7 (H-F-M)',
    title: 'Kusimulia Hadithi, Kujua Biashara na Maadili ya Kazi',
    subtitle:
      'Mkurugenzi hasomi namba zako zote. Anza na jibu, zungumza lugha ya fani yake, na linda faragha na uhalisia wa data.',
    accent: 'gold',
    audioMain: 'audio/slide-08-main.mp3',
    audioSimple: 'audio/slide-08-simple.mp3',
    midCheckpointPct: 42,
    midCheckQuestion: 'Tumemaliza Mkunjo wa Hadithi (Storytelling). Je, twende kwenye Kujua Biashara na Maadili ya Kazi?',
    mainSpeech:
      'Sasa tunaunganisha nguzo tatu za mwisho zinazokamilisha hadhi yako kama mtaalamu wa kweli: Hadithi, Fani na Maadili. Kwanza, Nguzo ya tano ni Kusimulia Hadithi, yaani Storytelling. Tazama mkunjo wa hadithi ubaoni. Mkurugenzi ana dakika mbili tu za kusikiliza ripoti yako. Usianze kwa kuelezea mchakato wote wa kusafisha data! Anza na Executive Summary, kisha pitia hatua nne: Muktadha — tulikuwa wapi; Tatizo — nini kilibadilika; Ugunduzi — data inasema nini; na Pendekezo — tufanye nini kesho asubuhi? Pili, Nguzo ya sita ni Kujua Fani au Biashara, yaani Domain Knowledge. Namba bila muktadha wa biashara ni hatari! Kama unachambua data za hospitali, lazima ujue KPIs kama muda wa kusubiri wagonjwa. Kama ni duka la rejareja, ujue faida halisi na mzunguko wa bidhaa. Tatu, Nguzo ya saba ni Maadili na Nidhamu. Usiwahi kuhariri faili halisi la raw data! Tenganisha folda zako nne: raw kwa data halisi isiyoguswa, clean kwa data safi, code kwa script zako, na outputs kwa ripoti na chati. Andika Cleaning Log ya kila mabadiliko, ficha taarifa binafsi za wateja kama majina na namba za simu kwa anonymization, na usifiche matokeo mabaya ili kumfurahisha mtu.',
    simpleSpeech:
      'Fikiria unampa taarifa mzazi wako au bosi wako baada ya safari. Huanzi kwa kusimulia uliamka saa ngapi na ulinunua maji wapi; unaanza na ujumbe mkuu: "Mzigo umefika salama, lakini gari la mbele lilipata pancha." Hiyo ndiyo Storytelling! Kujua Fani ni kujua mazingira ya kazi yako — huwezi kuchambua data za kilimo cha alizeti Dodoma kama hujui msimu wa mvua ni lini. Na Maadili ni uaminifu wako: weka nakala ya asili ya data mahali salama bila kuichezea, na usidanganye namba hata siku moja. Heshima yako sokoni ndiyo mtaji wako mkubwa!',
    simpleAnalogyTitle: 'Ujumbe Mkuu Kwanza & Folda 4 za Nidhamu',
    simpleAnalogyPoints: [
      'Storytelling: Muktadha → Tatizo → Ugunduzi → Pendekezo.',
      'Domain Knowledge: Jifunze KPIs 5 kuu na maneno 20 ya sekta unayoichambua.',
      'Nidhamu ya Kazi: raw/ (usiguse), clean/, code/, outputs/ + Cleaning Log.'
    ],
    checkQuestion:
      'Je, umeelewa namna ya kusimulia hadithi kwa mkurugenzi, umuhimu wa kujua biashara, na nidhamu ya folda nne?',
    cues: [
      {
        startPct: 0,
        endPct: 38,
        targetId: 'story-arc',
        label: 'Nguzo 5 · Mkunjo wa Hadithi',
        hint: 'Muktadha → Tatizo → Ugunduzi → Pendekezo'
      },
      {
        startPct: 38,
        endPct: 68,
        targetId: 'domain-kpis',
        label: 'Nguzo 6 · Kujua Fani / Biashara',
        hint: 'KPIs za Afya, Biashara, Kilimo na Elimu'
      },
      {
        startPct: 68,
        endPct: 100,
        targetId: 'ethics-folders',
        label: 'Nguzo 7 · Maadili & Folda 4',
        hint: 'raw/ clean/ code/ outputs/, faragha na Cleaning Log'
      }
    ]
  },
  {
    id: 'mti-wa-test',
    order: 9,
    shortTitle: 'Mti wa Test',
    tag: 'Somo la 9 · Kuchagua Test Bila Kukosea',
    title: 'Mti wa Uamuzi wa Statistical Tests & Ukaguzi wa Assumptions',
    subtitle:
      'Maswali matatu pekee yanatosha kuchagua test sahihi: lengo lako ni nini, vikundi vingapi, na vinajitegemea au la.',
    accent: 'teal',
    audioMain: 'audio/slide-09-main.mp3',
    audioSimple: 'audio/slide-09-simple.mp3',
    midCheckpointPct: 45,
    midCheckQuestion: 'Umeelewa tawi la Kulinganisha Vikundi? Je, tuendelee kwenye Uhusiano, Kutabiri na Kanuni 3 za Ukaguzi?',
    mainSpeech:
      'Hapa sasa tunaingia kwenye chombo cha kipekee kinachowaokoa wachambuzi wengi wasikosee takwimu: Mti wa Uamuzi wa Statistical Tests! Angalia juu kabisa ya mti wetu: swali la kwanza ni "Unataka kufanya nini?" Una njia kuu tatu. Njia ya kwanza ni Kulinganisha Vikundi. Kama una vikundi viwili vinavyojitegemea — mfano wanafunzi wa Darasa A na Darasa B — tumia Welch t-test kama data ni normal, au Mann-Whitney U kama si normal au ni ordinal. Kumbuka Welch t-test ni chaguo salama kwa sababu haihitaji variances ziwe sawa! Kama ni watu walewale kabla na baada ya mafunzo, tumia Paired t-test au Wilcoxon. Kama vikundi ni vitatu au zaidi vya namba, tumia ANOVA au Kruskal-Wallis. Kama unalinganisha counts au makundi mawili ya categorical, tumia Chi-square au Fisher exact test. Njia ya pili kuu ni kupima Uhusiano wa variables mbili za namba: tumia Pearson r kama uhusiano ni mstari mnyoofu, au Spearman rho kama kuna outliers au mpangilio. Njia ya tatu kuu ni Kutabiri outcome: outcome ikiwa namba kamili tumia Linear Regression; ikiwa Ndiyo au Hapana tumia Logistic Regression; na ikiwa ni idadi ya matukio kama idadi ya wateja kwa saa tumia Poisson Regression. Na usisahau sheria tatu za chini: kagua assumptions kwa Shapiro-Wilk na Levene, ripoti kila kitu kikamilifu pamoja na Effect Size na 95% Confidence Interval, na kama unafanya tests nyingi rekebisha na Holm au Bonferroni!',
    simpleSpeech:
      'Usihofu kabisa kuona majina mengi ya Kiingereza kama Welch, Mann-Whitney au Chi-square! Chukua kama unavyoenda dukani kununua viatu: kwanza unauliza, ni viatu vya michezo, vya ofisini, au vya mvua? Ndivyo mti huu unavyofanya! Kwanza uliza: je, nalinganisha vikundi (mfano duka la Dodoma na duka la Arusha), au natafuta uhusiano (mfano joto na mauzo ya soda), au natabiri kesho? Ukishaona njia yako, unaangalia idadi ya vikundi na kama data ni ya kawaida. Jaribu kubofya vitufe vya Mshauri wa Test kwenye ubao huu kuona anavyokuchagulia test moja kwa moja!',
    simpleAnalogyTitle: 'Maswali 3 Yanayoongoza Mti Mzima',
    simpleAnalogyPoints: [
      '1. Lengo: Linganisha vikundi? Pima uhusiano? Au Tabiri?',
      '2. Vikundi vingapi? Viwili (t-test/Mann-Whitney) au 3+ (ANOVA/Kruskal)?',
      '3. Kabla ya kuamini jibu: Kagua normality (Shapiro-Wilk) na variance (Levene).'
    ],
    checkQuestion:
      'Je, umeelewa namna ya kufuata Mti wa Uamuzi kuchagua statistical test sahihi?',
    cues: [
      {
        startPct: 0,
        endPct: 42,
        targetId: 'tree-compare',
        label: 'Tawi 1 · Kulinganisha Vikundi',
        hint: 'Welch t-test, Paired, ANOVA, Kruskal-Wallis & Chi-square'
      },
      {
        startPct: 42,
        endPct: 65,
        targetId: 'tree-relation',
        label: 'Tawi 2 · Uhusiano wa Variables 2',
        hint: 'Pearson r (linear) vs Spearman ρ (rank/outliers)'
      },
      {
        startPct: 65,
        endPct: 84,
        targetId: 'tree-predict',
        label: 'Tawi 3 · Kutabiri Outcome',
        hint: 'Linear, Logistic (Yes/No) na Poisson (Counts)'
      },
      {
        startPct: 84,
        endPct: 100,
        targetId: 'tree-rules',
        label: 'Kanuni 3 za Ukaguzi',
        hint: 'Assumptions, Ripoti Kamili (df, p, d, CI) na Multiple Tests'
      }
    ]
  },
  {
    id: 'eda-ab-testing',
    order: 10,
    shortTitle: 'EDA, Mitego & A/B Test',
    tag: 'Somo la 10 · Kuchunguza Data & Majaribio',
    title: 'EDA (Boxplot & Skewness), Correlation ≠ Causation & A/B Testing',
    subtitle:
      'Jifunze jinsi wachambuzi wa kiwango cha kimataifa wanavyokagua data kabla ya kuhukumu, kuepuka vigezo siri (Confounders), na kufanya A/B Tests.',
    accent: 'coral',
    audioMain: 'audio/slide-eda-main.mp3',
    audioSimple: 'audio/slide-eda-simple.mp3',
    midCheckpointPct: 42,
    midCheckQuestion: 'Umeelewa Boxplot (IQR & Outliers) kabla hatujaingia kwenye mtego wa Correlation vs Causation na A/B Testing?',
    mainSpeech:
      'Karibu sana kwenye somo hili muhimu sana ambalo hutofautisha mchambuzi wa kawaida na mchambuzi wa kiwango cha kimataifa: EDA, yaani Exploratory Data Analysis, mtego wa Correlation na Causation, pamoja na A/B Testing! Angalia kwanza upande wa kushoto kwenye mchoro wetu wa Boxplot na Skewness. Kabla hujakimbilia kufanya test yoyote, tazama umbo la data yako. Boxplot inakupa namba tano za dhahabu kwa mpigo: kiwango cha chini, Robo ya Kwanza Q-one, Median katikati, Robo ya Tatu Q-three, na kiwango cha juu. Umbali kati ya Q-one na Q-three ndio tunauita IQR, na namba yoyote inayovuka moja nukta tano mara IQR ndiyo inayoonekana kama nukta ya outlier! Pia angalia mwelekeo: data ikiwa na mkia mrefu upande wa kulia, kama kipato au bei za nyumba, tunaita Right Skewed, na hapo Mean huwa kubwa kuliko Median. Sasa angalia sehemu ya katikati: mtego mkubwa kabisa duniani wa kudai kuwa kitu kimoja kimesababisha kingine — Correlation is NOT Causation! Ukiangalia data za mwaka mzima utaona mauzo ya Ice Cream yanapanda wakati mmoja na matukio ya watu kuzama baharini. Je, Ice Cream inasababisha watu wazame? Hapana! Kuna kigezo cha tatu kilichojificha kinachoitwa Confounding Variable, nacho ni Joto la Kiangazi: joto likipanda, watu wananunua Ice Cream na wengi wanaenda kuogelea! Pia tahadhari na Simpson Paradox, ambapo mwenendo wa jumla unageuka kabisa ukitenganisha makundi. Na mwisho, upande wa kulia, ili kuthibitisha kuwa kitu A kimesababisha B, fanya A/B Testing ya kitaalamu: gawa wateja kwa bahati nasibu katika kundi la kawaida Control A na kundi la mabadiliko Treatment B, pima sample size mapema, angalia guardrail metrics ili usiharibu faida, na epuka kumaliza jaribio mapema kabla ya muda!',
    simpleSpeech:
      'Hebu tuelewe somo hili kwa mifano miwili mitamu sana ya mtaani! Kwanza, Boxplot ni kama kupima urefu wa wanafunzi darasani: unawaweka kwenye mstari kuanzia mfupi hadi mrefu, unaangalia katikati kabisa ambapo wengi wamekaa — hilo ndilo sanduku la katikati — na yule mrefu sana kuliko wote aliyejitenga nje ndiye outlier! Pili, kuhusu Correlation na Causation: ukiona wakati wa msimu wa maembe malaria nayo inaongezeka sana, je maembe yanaleta malaria? Hapana! Ni msimu wa mvua — mvua ndiyo inayootesha maembe na ndiyo inayozalisha mbu wa malaria! Kama unataka kujua kweli dawa mpya au tangazo jipya linafanya kazi, tumia A/B Testing: wape nusu ya wateja tangazo la zamani, na nusu nyingine tangazo jipya kwa bahati nasibu, kisha ulinganishe matokeo!',
    simpleAnalogyTitle: 'Msimu wa Maembe & Malaria (Confounder) + A/B Testing',
    simpleAnalogyPoints: [
      'Boxplot & IQR: Inaonyesha katikati ya data, mtawanyiko (Q1–Q3) na outliers kwa picha moja.',
      'Correlation ≠ Causation: Mvua (Confounder) huleta maembe na mbu kwa wakati mmoja.',
      'A/B Testing: Gawa vikundi viwili kwa bahati nasibu (Randomization) ndipo uthibitishe athari.'
    ],
    checkQuestion:
      'Je, umeelewa jinsi ya kusoma Boxplot, kuepuka mtego wa Confounding Variables, na umuhimu wa A/B Testing?',
    quickQuiz: {
      question: 'Mauzo ya miavuli na ajali za barabarani yanaongezeka pamoja. Hii ni mfano wa nini?',
      options: [
        'Miavuli inasababisha ajali barabarani (Causation)',
        'Kigezo cha tatu (Mvua — Confounding Variable) kinasababisha vyote viwili',
        'A/B Testing imeshindwa'
      ],
      correctIndex: 1,
      explanation: 'Mvua ndiyo Confounder! Daima tafuta vigezo vilivyojificha kabla ya kudai jambo moja limesababisha jingine.'
    },
    cues: [
      {
        startPct: 0,
        endPct: 42,
        targetId: 'eda-boxplot',
        label: 'EDA · Boxplot & Skewness',
        hint: 'Q1, Median, Q3, IQR na sheria ya 1.5×IQR'
      },
      {
        startPct: 42,
        endPct: 72,
        targetId: 'eda-confounder',
        label: 'Correlation ≠ Causation',
        hint: 'Confounding variables (Joto/Mvua) & Simpson Paradox'
      },
      {
        startPct: 72,
        endPct: 100,
        targetId: 'eda-ab',
        label: 'A/B Testing ya Kitaalamu',
        hint: 'Control vs Treatment, Randomization & Guardrail Metrics'
      }
    ]
  },
  {
    id: 'zana-excel-sql',
    order: 11,
    shortTitle: 'Excel & SQL Pro',
    tag: 'Somo la 11 · Zana Kuu za Kazi (Sehemu ya 1)',
    title: 'Excel & SQL Kwa Vitendo: Fomula, JOINs, CTEs & Window Functions',
    subtitle:
      'Kama Data With Baraa anavyosisitiza: SQL ndiyo lugha ya kuongea na database. Elewa mpangilio wa query, michoro ya Venn, CTEs na Window Functions.',
    accent: 'blue',
    audioMain: 'audio/slide-10-main.mp3',
    audioSimple: 'audio/slide-10-simple.mp3',
    midCheckpointPct: 48,
    midCheckQuestion: 'Umeelewa Excel na mpangilio wa SQL query? Je, tuendelee kwenye michoro ya Venn JOINs, CTEs na Window Functions?',
    mainSpeech:
      'Sasa tuingie kwenye Zana Kuu za Kazi zinazotafutwa kwenye kila tangazo la ajira la Data Analyst duniani: Excel na SQL! Katika Excel, mambo manne yanatosha kukufanya uwe mfalme ofisini: kwanza ni kusafisha maandishi na nafasi chafu kwa TRIM, CLEAN, PROPER na TEXTSPLIT; pili ni kuunganisha majedwali mawili kwa XLOOKUP badala ya VLOOKUP ya zamani; tatu ni kufanya muhtasari wa haraka kwa Pivot Tables na Slicers; na nne ni mantiki za masharti kwa IFS na SUMIFS. Sasa geukia SQL, zana muhimu zaidi ya kuongea na database za makampuni. Kumbuka siri kubwa ambayo waalimu wengi hawaisemi: wewe unaandika SELECT kwanza, lakini kompyuta huanza kusoma FROM, ikifuatiwa na JOIN, kisha WHERE kuchuja mistari, kisha GROUP BY kukusanya makundi, kisha HAVING kuchuja makundi, kisha SELECT, na mwisho ORDER BY kupanga! Angalia pia michoro yetu ya miduara miwili ya Venn kwa SQL JOINs: INNER JOIN inachukua tu waliopo pande zote mbili; LEFT JOIN inabeba wote wa kushoto hata kama hawana manunuzi kulia; RIGHT JOIN wote wa kulia; na FULL JOIN wote pande zote! Tahadhari kubwa ya kitaalamu: unapofanya JOIN, hakikisha hukutanishi safu zinazojirudia bila kujua na kuzidisha idadi ya rows, yaani Join Explosion! Na kwa kiwango cha juu cha kimataifa, tumia CTE yaani WITH kuandika query safi zinazosomeka hatua kwa hatua, pamoja na Window Functions kama ROW_NUMBER, RANK na SUM OVER PARTITION BY ili kupanga nafasi za wateja bora ndani ya kila mkoa bila kufuta mistari ya asili!',
    simpleSpeech:
      'Fikiria una madaftari mawili dukani kwako: daftari la kwanza ni Orodha ya Wateja wako wote, na daftari la pili ni Risiti za Waliolipa leo. Ukitumia INNER JOIN, unapata majina ya wateja waliolipa leo tu. Ukitumia LEFT JOIN kuanzia kwenye Orodha ya Wateja, unapata wateja wako wote — waliolipa leo wataonyesha kiasi walicholipa, na ambao hawajalipa leo wataonyesha patupu, yaani NULL, ili uwafuatilie! Na Window Functions za SQL ni kama kusema: nipangie namba moja, mbili, tatu ya wateja wanaoongoza kwa ununuzi ndani ya kila mkoa — Mwanza iwe na namba moja wake, na Dodoma iwe na namba moja wake — bila kupoteza risiti hata moja!',
    simpleAnalogyTitle: 'Madaftari Mawili & Nafasi za Washindi Kila Mkoa',
    simpleAnalogyPoints: [
      'Excel: TRIM/CLEAN (usafi), XLOOKUP (unganisha meza), Pivot Table (muhtasari).',
      'SQL Order: FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.',
      'LEFT JOIN: Wote wa kushoto + mechi zao. Daima kagua row count baada ya JOIN!',
      'CTE (WITH) & Window Functions (ROW_NUMBER / OVER PARTITION BY) zinakupa hadhi ya Senior Analyst.'
    ],
    checkQuestion:
      'Je, umeelewa fomula kuu za Excel, mpangilio wa SQL, JOINs, CTEs na Window Functions?',
    quickQuiz: {
      question: 'Kwa nini tunakagua idadi ya mistari (row count) kabla na baada ya kufanya SQL JOIN?',
      options: [
        'Ili kuongeza rangi kwenye jedwali',
        'Kuzuia Join Explosion ambapo mechi nyingi huongeza rows na kudanganya jumla ya mauzo',
        'Kwa sababu SQL haikubali WHERE baada ya JOIN'
      ],
      correctIndex: 1,
      explanation: 'Sahihi! Kama mteja ana anwani 2 kwenye meza ya pili, LEFT JOIN itazidisha mauzo yake mara mbili usipokagua!'
    },
    cues: [
      {
        startPct: 0,
        endPct: 34,
        targetId: 'tool-excel',
        label: 'Excel · Fomula 4 za Dhahabu',
        hint: 'TRIM/CLEAN, XLOOKUP, SUMIFS na Pivot Tables'
      },
      {
        startPct: 34,
        endPct: 56,
        targetId: 'tool-sql-order',
        label: 'SQL · Mpangilio wa Utendaji',
        hint: 'FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY'
      },
      {
        startPct: 56,
        endPct: 78,
        targetId: 'tool-sql-joins',
        label: 'Michoro ya Venn & Join Explosion',
        hint: 'INNER, LEFT, RIGHT, FULL JOIN na kukagua row count'
      },
      {
        startPct: 78,
        endPct: 100,
        targetId: 'tool-sql-pro',
        label: 'CTEs & Window Functions',
        hint: 'WITH cte AS (...) na ROW_NUMBER() OVER (PARTITION BY mkoa)'
      }
    ]
  },
  {
    id: 'zana-bi-python',
    order: 12,
    shortTitle: 'Power BI & Python',
    tag: 'Somo la 12 · Zana Kuu za Kazi (Sehemu ya 2)',
    title: 'Power BI (ETL, Star Schema & DAX) pamoja na Python & Pandas',
    subtitle:
      'Jinsi ya kupanga data kwa Power Query na Star Schema kabla ya dashboard, kuelewa Filter Context ya DAX, na kutumia Python/Pandas.',
    accent: 'gold',
    audioMain: 'audio/slide-11-main.mp3',
    audioSimple: 'audio/slide-11-simple.mp3',
    midCheckpointPct: 50,
    midCheckQuestion: 'Umeelewa Star Schema na Power Query kabla ya kuchora dashboard? Je, tuendelee na DAX na Python Pandas?',
    mainSpeech:
      'Karibu kwenye somo la kumi na mbili, linalohusu Power BI na Python! Watu wengi wanafungua Power BI na kuweka jedwali moja kubwa lenye safu hamsini, halafu dashboard inakuwa nzito na namba zinajirudia vibaya. Siri ya wataalamu kama Data With Baraa ni hatua mbili za kwanza kabla ya kuweka chati hata moja: kwanza safisha na ubadilishe muundo wa data kwenye Power Query, yaani ETL — Extract, Transform, Load — na pili panga mchoro huu wa Star Schema unaouona kushoto! Katikati unaweka Fact Table moja tu yenye matukio na namba za vipimo, kama Mauzo, Tarehe na Kiasi. Pembeni yake kama nyota unaunganisha Dimension Tables ndogo zinazoelezea nani, wapi na nini — kama Wateja, Bidhaa, na Kalenda. Ukishapanga Star Schema, ndipo unaandika DAX Measures safi kama SUM, DIVIDE na CALCULATE! Kumbuka siri ya DAX: Filter Context hubadilisha hesabu kulingana na kichujio au Slicer aliyobonyeza mtumiaji. Na kwenye muundo wa dashboard, panga kama herufi ya Z: KPI kuu juu, mwenendo katikati, na maelezo ya chini kwa undani ili bosi aelewe ndani ya sekunde tatu. Upande wa kulia tuna Python na maktaba ya Pandas kwa kazi kubwa ambazo Excel haiwezi kuzibeba: soma faili kwa read_csv, kagua kwa info na describe, tafuta mapengo kwa isna sum, unganisha meza kwa merge, kisha jumlisha kwa groupby!',
    simpleSpeech:
      'Fikiria Star Schema kama risiti ya duka na madaftari ya maelezo! Badala ya kuandika jina kamili la mteja, namba yake ya simu, mtaa anaokaa, na maelezo yote ya bidhaa kwenye kila mstari wa risiti, kwenye risiti unaandika namba ya mteja tu na namba ya bidhaa tu. Maelezo marefu ya mteja yanakaa kwenye daftari moja dogo la Wateja. Hivyo ndivyo Power BI inavyopenda kufanya kazi: risiti katikati kama Fact Table, na madaftari ya maelezo pembeni kama Dimension Tables. Na Python ni kama roboti yako ya kusaidia pale faili linapokuwa na mistari milioni moja ambapo Excel ingeganda!',
    simpleAnalogyTitle: 'Star Schema Kama Risiti na Madaftari ya Maelezo',
    simpleAnalogyPoints: [
      'Power Query (ETL): Safisha majina, tarehe na aina za data kabla ya kuingia kwenye ripoti.',
      'Fact Table (katikati): Ina matukio na namba (Mauzo, Idadi, Faida).',
      'Dimension Tables (pembeni): Zina maelezo (Wateja, Bidhaa, Kalenda, Matawi).',
      'Python / Pandas: Hushughulikia mamilioni ya mistari haraka sana bila kuganda.'
    ],
    checkQuestion:
      'Je, umeelewa mpangilio wa Star Schema katika Power BI, DAX Filter Context na kazi ya Python Pandas?',
    cues: [
      {
        startPct: 0,
        endPct: 45,
        targetId: 'bi-star-schema',
        label: 'Power Query (ETL) & Star Schema',
        hint: 'Fact Table katikati ikizungukwa na Dimension Tables'
      },
      {
        startPct: 45,
        endPct: 72,
        targetId: 'bi-dax',
        label: 'DAX & Muundo wa Dashboard',
        hint: 'SUM, DIVIDE, CALCULATE, Filter Context & Z-pattern'
      },
      {
        startPct: 72,
        endPct: 100,
        targetId: 'py-pandas',
        label: 'Python & Pandas Workflow',
        hint: 'read_csv → isna → merge → groupby → chati safi'
      }
    ]
  },
  {
    id: 'career-git-interview',
    order: 13,
    shortTitle: 'Git, AI & Interview',
    tag: 'Somo la 13 · Ubora wa Kimataifa & Ajira',
    title: 'Git & GitHub, Matumizi Sahihi ya AI, na Siri za Kufaulu Interview',
    subtitle:
      'Jinsi ya kuhifadhi kazi zako kitaalamu kwenye GitHub, kutumia AI kama msaidizi bila kuaminia upofu, na kujibu maswali ya usaili wa Data Analyst.',
    accent: 'teal',
    audioMain: 'audio/slide-career-main.mp3',
    audioSimple: 'audio/slide-career-simple.mp3',
    midCheckpointPct: 48,
    midCheckQuestion: 'Umeona jinsi ya kupanga GitHub README na uhakiki wa AI? Je, tuingie kwenye Siri za Kufaulu Interview?',
    mainSpeech:
      'Somo hili la kumi na tatu ndilo daraja la mwisho kati ya mwanafunzi wa darasani na mtaalamu anayelipwa vizuri sokoni: Git na GitHub, matumizi sahihi ya AI, na siri za kufaulu Interview! Kwanza, kila mradi unaoufanya lazima uwe na nyumba nzuri kwenye GitHub. Mwajiri akifungua GitHub yako hapendi kuona mafaili yaliyorundikwa ovyo bila maelezo; andika README safi yenye sehemu nne: Swali la Biashara, Zana zilizotumika, Picha mbili za matokeo ya chati, na Mapendekezo yako ya biashara! Na tumia Git kuhifadhi historia ya mabadiliko kwa git add, git commit na git push. Pili, kuhusu zana za AI kama ChatGPT au Copilot katika karne hii: AI ni msaidizi mzuri wa kukuandikia mwongozo wa code au kurekebisha makosa madogo ya syntax, lakini AI si Data Analyst! Usiwahi kuweka data za siri za wateja au kampuni kwenye AI ya bure, na USIWAHI kukubali jibu au query ya AI bila kuikagua kwenye data yako halisi. Tatu, unapofika kwenye Interview au Take-home Assessment ya kazi: waajiri wanaangalia zaidi jinsi unavyofikiri kuliko kukariri! Ukipewa tatizo la biashara kwenye usaili, pitia hatua nne za STAR pamoja na SAFARI: uliza maswali ya kufafanua kwanza, eleza ni vipimo gani utatumia, taja ubora wa data unaotaka kuukagua, na malizia na pendekezo la biashara. Kwa utaratibu huu, utaonekana mkomavu kuliko wagombea tisini kati ya mia!',
    simpleSpeech:
      'Rafiki yangu, fikiri GitHub kama duka lako la kioo ambapo wateja wanaona ubora wa kazi zako hata ukiwa umelala! Ukipamba vizuri kwa README inayoeleweka, kila mtu atakayeitembelea atajua huyu si wa kubahatisha. Na AI ifikirie kama kikokotoo cha kisasa: mhasibu hawezi kuamini namba ya kikokotoo bila kuangalia kama alibonyeza namba sahihi! Basi usiamini code ya AI bila kuijaribu na kuhakikisha haijaiba siri za wateja. Na kwenye Interview, usiogope kusema: "Kabla sijaanza uchambuzi, ningependa kufafanua kama metric hii inajumuisha marejesho au la" — swali hilo moja linamwonyesha mwajiri kuwa wewe ni mtaalamu wa kweli!',
    simpleAnalogyTitle: 'GitHub Kama Duka la Kioo & AI Kama Kikokotoo',
    simpleAnalogyPoints: [
      'GitHub README: Swali + Zana + Picha za Chati + Pendekezo la Biashara.',
      'Sheria ya AI: Usiweke data ya siri, na kagua kila mstari wa SQL/Python iliyoandikwa.',
      'Interview Formula: Fafanua Swali kwanza → Chagua Metric → Taja Ukaguzi wa Data → Toa Pendekezo.'
    ],
    checkQuestion:
      'Je, umeelewa umuhimu wa GitHub README, mipaka salama ya AI, na mbinu ya kufaulu Interview?',
    cues: [
      {
        startPct: 0,
        endPct: 36,
        targetId: 'career-git',
        label: 'Git & GitHub Portfolio README',
        hint: 'Muundo wa folda safi, commits na README yenye matokeo'
      },
      {
        startPct: 36,
        endPct: 68,
        targetId: 'career-ai',
        label: 'Matumizi Salama ya AI',
        hint: 'Hakikisha data privacy na thibitisha kila output'
      },
      {
        startPct: 68,
        endPct: 100,
        targetId: 'career-interview',
        label: 'Siri za Kufaulu Interview',
        hint: 'Uliza maswali ya muktadha, tumia STAR & SAFARI'
      }
    ]
  },
  {
    id: 'miradi-kikao',
    order: 14,
    shortTitle: 'Miradi & Kikao',
    tag: 'Somo la 14 · Portfolio & Mwalimu',
    title: 'Miradi 4 ya Portfolio & Mpango wa Kikao cha Saa 2 (Dakika 120)',
    subtitle:
      'Mradi mmoja uliokamilika una thamani kuliko vyeti vitano. Jenga ushahidi wa kazi zako na tumia mpango huu kuwafundisha wengine.',
    accent: 'coral',
    audioMain: 'audio/slide-12-main.mp3',
    audioSimple: 'audio/slide-12-simple.mp3',
    midCheckpointPct: 50,
    midCheckQuestion: 'Umeona miradi minne ya kuanzia? Je, twende kwenye ratiba ya Kikao cha Saa 2 ya kumfundisha mtu mwingine?',
    mainSpeech:
      'Hongera sana kufika somo la kumi na nne — somo letu la mwisho la kozi hii! Hapa tunabadilisha maarifa yote kuwa ushahidi halisi unaokupatia kazi au wateja. Kumbuka: mradi mmoja uliokamilika vizuri una thamani kubwa kuliko vyeti vitano ukutani! Tuna miradi minne ya kuanzia. Mradi wa kwanza ni Excel: chukua mauzo ya duka dogo, safisha data, tengeneza Pivot Table na chati tatu kujibu bidhaa ipi huleta faida kubwa. Mradi wa pili ni SQL: pakua data za umma za afya au elimu kutoka NBS Tanzania, Benki ya Dunia au Our World in Data, andika query kumi zenye maelezo. Mradi wa tatu ni Takwimu: linganisha vikundi viwili, kagua assumptions za Shapiro-Wilk na Levene, ripoti Effect Size na Confidence Interval. Mradi wa nne wa mwisho ni SAFARI nzima kwenye dashboard ya Power BI au Tableau ukiweka na Executive Summary. Na hapa chini kuna ratiba ya kikao cha saa mbili kama wewe nawe unataka kumfundisha mwenzako leo: dakika kumi picha kubwa, dakika ishirini mfano wa SAFARI, dakika thelathini mnafanya pamoja, dakika thelathini anafanya mwenyewe, dakika ishirini anakufundisha tena, na dakika kumi kazi ya nyumbani! Pia usisahau unaweza kupakua notes zote hizi kama PowerPoint, na kufanya mazoezi kwenye Mshauri wa SAFARI na Ramani Yako Binafsi. Asante sana kwa kuwa mwanafunzi bora!',
    simpleSpeech:
      'Rafiki yangu, usisubiri mpaka ujue kila kitu duniani ndipo uanze kufanya mradi! Ukimaliza kujifunza Excel wiki hii, tengeneza ripoti moja fupi ya mauzo ya duka la mtaani au ya matumizi yako ya M-Pesa ya mwezi mzima, weka chati tatu safi, na andika sentensi tano za hitimisho. Hicho tayari ni kitu halisi cha kuwaonyesha waajiri kwenye GitHub au LinkedIn! Na ukijaribu kumfundisha rafiki yako dakika ishirini ulichojifunza leo, utashangaa jinsi kitakavyokaa kichwani mwako milele.',
    simpleAnalogyTitle: 'Anza na Mradi Mdogo Leo, Usisubiri Ukamilifu',
    simpleAnalogyPoints: [
      'Tumia data halisi za bure: NBS Tanzania, World Bank, Our World in Data, Kaggle.',
      'Kila mradi uwe na: Swali, Usafishaji, Uchambuzi, Chati na Hitimisho la ukurasa 1.',
      'Kufundisha mwenzako ndio mtihani bora wa kujua kama umeelewa.'
    ],
    checkQuestion:
      'Je, uko tayari kupakua notes zako za PowerPoint na kuanza kutumia Mshauri wa SAFARI na Ramani Yako?',
    cues: [
      {
        startPct: 0,
        endPct: 45,
        targetId: 'proj-4',
        label: 'Miradi 4 ya Portfolio',
        hint: 'Excel, SQL, Takwimu na SAFARI Dashboard ya mwisho'
      },
      {
        startPct: 45,
        endPct: 68,
        targetId: 'proj-sources',
        label: 'Vyanzo vya Data za Umma',
        hint: 'NBS Tanzania, World Bank, Our World in Data, Kaggle'
      },
      {
        startPct: 68,
        endPct: 100,
        targetId: 'proj-session',
        label: 'Mpango wa Kikao cha Saa 2',
        hint: 'Onyesha → Fanya Pamoja → Afanye Mwenyewe → Afundishe Tena'
      }
    ]
  }
];
