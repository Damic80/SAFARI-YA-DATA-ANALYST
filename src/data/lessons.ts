export interface SlideCue {
  startPct: number;
  endPct: number;
  targetId: string;
  label: string;
  hint: string;
  audio: string;
  speech: string;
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
  mainSpeech: string;
  simpleSpeech: string;
  simpleAnalogyTitle: string;
  simpleAnalogyPoints: string[];
  checkQuestion: string;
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
      'Asante sana rafiki yangu, nimefurahi sana kukufahamu! Sasa tuko tayari kabisa kuanza safari yetu ya kuwa wachambuzi mahiri wa data. Naomba ukae vizuri, uwe na daftari na kalamu pembeni kwa sababu tutachora pamoja kama tuko ubaoni. Fuatilia alama ya mwanga mwekundu inayokuonyesha sehemu ninayoielezea kwa wakati huo. Twende moja kwa moja kwenye somo la kwanza!'
  },
  check: {
    id: 'check',
    filename: 'audio/check-understood.mp3',
    speech:
      'Mpaka hapo tulipomaliza somo hili, je umelipata vizuri na kulielewa kwa undani, au kuna sehemu bado ina ukungu kidogo? Usione aibu hata kidogo rafiki yangu, chagua hapo chini kama tuendelee sehemu inayofuata au nikufafanulie tena kwa njia nyepesi zaidi na kwa kirefu.'
  },
  checkAfterSimple: {
    id: 'checkAfterSimple',
    filename: 'audio/check-after-simple.mp3',
    speech:
      'Vipi rafiki yangu, baada ya mfano huo mwepesi wa maisha ya kila siku, je sasa somo limekaa vizuri na umeelewa, au bado kuna mahali panakutatiza?'
  },
  contactMichael: {
    id: 'contactMichael',
    filename: 'audio/contact-michael.mp3',
    speech:
      'Usijali kabisa rafiki yangu! Kwa kuwa bado kuna sehemu haijaka vizuri, tafadhali mtafute Michael aweze kukuelezea kwa undani hadharani mpaka uelewe kila kitu bila shaka yoyote. Unaweza kuwasiliana naye kwa simu au WhatsApp namba sifuri saba saba nne, tatu sifuri tatu, mbili tisa nne, au kwa barua pepe jibulikamichael@gmail.com. Asante sana! Sasa endelea sehemu nyingine.'
  },
  praise: {
    id: 'praise',
    filename: 'audio/praise-continue.mp3',
    speech:
      'Hongera sana! Hiyo ndiyo roho ya mchambuzi makini wa data. Umefanya vizuri sana. Sasa tuendelee somo linalofuata!'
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
    mainSpeech: '',
    simpleSpeech:
      'Usijali kabisa rafiki yangu! Hebu tuweke pembeni maneno yote magumu ya kitaalamu na tuchukue muda wetu kuelewa somo hili kwa picha rahisi sana ya maisha yetu ya kila siku pale Dodoma au Dar es Salaam. Fikiria unataka kuanzisha biashara ya usafiri wa bodaboda au bajaji. Katika mfano huu, pikipiki au gari ndiyo zana zako — yaani Excel, SQL, Python na Power BI. Sasa jiulize kwa makini: je, kwenda dukani kununua pikipiki mpya pekee yake kunakufanya uwe dereva bora anayeingiza faida? Hapana kabisa! Unaweza kuwa na pikipiki nzuri kuliko zote mjini, lakini kama hujui ramani ya mitaa, hujui wapi kuna abiria asubuhi na jioni, hujui sheria za usalama barabarani, na hujui kuongea kwa heshima na wateja wako, utapata hasara siku ya kwanza tu! Ndivyo ilivyo katika uchambuzi wa data. Vile vitu saba vinavyomzunguka Data Analyst katikati ya ubao wetu ndivyo vinavyokufanya uwe dereva hodari. Kwanza unajua kuuliza swali sahihi: mteja anataka kujua nini hasa? Pili unajua kutumia akili ya takwimu kupima kama tofauti unayoiona ni ya kweli au ni bahati tu. Tatu unaelewa asili ya data yako na ubora wake. Nne unachora chati safi isiyodanganya macho. Tano unasimulia hadithi fupi inayoeleweka na bosi ndani ya dakika moja. Sita unaelewa biashara unayoichambua, iwe hospitali, duka au kilimo. Na saba unakuwa na maadili na uaminifu wa kutohamisha au kuharibu data za siri. Kwa hiyo rafiki yangu, hata ukianza na Excel peke yake lakini ukajibu swali la biashara kwa uaminifu na uhakika, wewe tayari una thamani kubwa sokoni kuliko mtu anayejua kuandika mistari mia tano ya Python lakini hajui anachokitafuta!',
    simpleAnalogyTitle: 'Mfano wa Kina: Gari na Dereva',
    simpleAnalogyPoints: [
      'Zana (Excel, SQL, Python, Power BI) ni kama gari au bodaboda — ni chombo cha kukufikisha.',
      'Nguzo 7 (Swali, Takwimu, Data, Chati, Hadithi, Biashara, Maadili) ndizo dereva anayejua njia.',
      'Hata kwa Excel pekee, ukijibu swali la biashara kwa uaminifu tayari unatoa thamani kubwa.'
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
        endPct: 20,
        targetId: 'picha-myth',
        label: 'Dhana Potofu vs Ukweli',
        hint: 'Kwa nini coding pekee haitoshi kupata kazi ya uchambuzi',
        audio: 'audio/cues/picha-kubwa-0.mp3',
        speech:
          'Karibu sana kwenye somo letu la kwanza, Picha Kubwa ya Data Analyst! Angalia kwanza boksi hili lenye rangi nyekundu linaloitwa Dhana Potofu dhidi ya Ukweli. Watu wengi sana wanaoanza kujifunza uchambuzi wa data hufanya kosa moja kubwa: wanakimbilia kujifunza kuandika code za Python au R siku ya kwanza, halafu baada ya miezi sita wanashangaa kwa nini hawapati kazi au wakipewa data za kampuni wanashindwa kutoa jibu. Sikiliza ukweli huu muhimu: kampuni na taasisi hazikulipi kwa uzuri wa code zako; zinakulipa kwa majibu sahihi yanayosaidia kufanya maamuzi! Ndiyo maana mtu anayejua kuuliza swali sahihi na kutumia Excel pekee ni bora kuliko mtu anayejua code lakini anafanya uchambuzi usiojibu tatizo.'
      },
      {
        startPct: 20,
        endPct: 44,
        targetId: 'picha-green',
        label: 'Nguzo za Kijani · Kufikiri (S-T-D)',
        hint: 'Kuuliza swali, takwimu na kuelewa data',
        audio: 'audio/cues/picha-kubwa-1.mp3',
        speech:
          'Sasa tazama nguzo tatu za rangi ya kijani upande wa juu na kulia mwa mchoro wetu, ambazo ni nguzo za kufikiri. Ya kwanza ni Kuuliza swali sahihi, yaani Problem Framing — kabla hujashika kompyuta, jua swali la biashara ni lipi. Ya pili ni Fikra za takwimu, yaani Statistical Thinking — uwezo wa kupima kama tofauti unayoiona ni ya kweli au ni bahati mbaya tu. Na ya tatu ni Kuelewa data, yaani Data Literacy — kujua aina za data, mapengo, na ubora wa meza zako kabla ya kufanya hesabu yoyote.'
      },
      {
        startPct: 44,
        endPct: 64,
        targetId: 'picha-blue',
        label: 'Nguzo za Buluu · Kuwasilisha (O-H)',
        hint: 'Kuona kwa chati na kusimulia hadithi',
        audio: 'audio/cues/picha-kubwa-2.mp3',
        speech:
          'Chini ya duara letu la katikati tunaona nguzo mbili za rangi ya buluu zinazohusu kuwasilisha matokeo yako kwa watu wengine. Nguzo ya nne ni Kuona na kuchora chati, yaani Visualization — kuchagua chati safi inayompa mtazamaji jibu ndani ya sekunde tatu bila kelele za rangi. Na nguzo ya tano ni Kusimulia hadithi ya data, yaani Storytelling — kugeuza namba ngumu kuwa ujumbe mfupi na pendekezo ambalo mkurugenzi anaweza kulitekeleza mara moja.'
      },
      {
        startPct: 64,
        endPct: 82,
        targetId: 'picha-gold',
        label: 'Nguzo za Njano · Muktadha & Maadili (F-M)',
        hint: 'Kujua biashara na maadili ya kazi',
        audio: 'audio/cues/picha-kubwa-3.mp3',
        speech:
          'Upande wa kushoto tunaona nguzo mbili za njano zinazohusu muktadha na uadilifu. Nguzo ya sita ni Kujua fani au biashara unayoichambua, yaani Domain Knowledge — ukiwa hospitalini ujue viashiria vya afya, ukiwa benki ujue viashiria vya mikopo. Na nguzo ya saba ni Maadili na nidhamu ya kazi — kulinda faragha ya watu, kutoharibu faili halisi la raw data, na kuandika kila mabadiliko ili kazi yako iweze kukaguliwa na mtu mwingine.'
      },
      {
        startPct: 82,
        endPct: 100,
        targetId: 'picha-tools',
        label: 'Zana ni Gari, Nguzo 7 ni Dereva',
        hint: 'Excel, SQL, Python na Power BI ni vyombo vya kutekeleza',
        audio: 'audio/cues/picha-kubwa-4.mp3',
        speech:
          'Na mwisho tazama pale chini kabisa kwenye boksi la Zana: Excel, SQL, Power BI na Python. Hivi vyote ni vyombo vya kutekeleza mawazo yako tu! Kumbuka msemo huu wa dhahabu kila siku: Zana ni gari, lakini nguzo saba ndizo dereva! Hata ukiwa na gari jipya la kifahari, kama hujui unaenda wapi na hujui sheria za barabarani, utapotea.'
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
    mainSpeech: '',
    simpleSpeech:
      'Sawa rafiki yangu, tuweke pembeni nadharia na tuweke neno SAFARI kwenye mfano halisi kabisa wa maisha ya mtaani: tuseme una duka la nafaka na mchele, halafu unagundua faida mwezi huu imeshuka na hujui kwa nini. Hebu tupite kituo kimoja baada ya kingine bila haraka. Herufi ya kwanza S ni Swali: badala ya kuanza kupekua madaftari bila mpango, unaandika swali moja wazi: ni bidhaa gani ilishuka mauzo wiki tatu zilizopita, na uamuzi gani tutachukua tukipata jibu? Herufi ya pili A ni Angalia data: unafungua daftari lako la mauzo kuona kama tarehe zote zimeandikwa sawa, kama safu ya bei iko kwa shilingi, na kama idadi ya kurasa inalingana na risiti za benki. Herufi ya tatu F ni Fanya usafi: ukikagua vizuri, unagundua karani aliandika debe moja la mchele kwa shilingi elfu mbili badala ya ishirini elfu, pia mauzo ya siku ya Jumanne yaliandikwa mara mbili, na siku moja bei iliachwa wazi. Hapa unarekebisha makosa hayo kwa umakini, lakini hauchani ukurasa wa daftari la zamani — unatengeneza ukurasa mpya safi na kuandika pembeni ulichokirekebisha! Herufi ya nne A ni Analiza: unajumlisha mauzo ya maharagwe, mchele na mahindi kwa kila wiki na kuona mchele ndio ulishuka. Herufi ya tano R ni Rudia na hakiki: unapiga hesabu zako kwa njia ya pili kuhakikisha hujakosea jumla ili usije ukadanganya mwenye duka. Na herufi ya sita I ni Isimulie: unamwambia bosi wako kwa sentensi fupi na chati safi kwamba mauzo ya mchele yalishuka kwa asilimia thelathini kwa sababu bei ya jumla ilipanda, hivyo tupunguze gharama kwa kubadilisha msambazaji. Na kesho tatizo jipya likitokea, SAFARI inaanza tena!',
    simpleAnalogyTitle: 'Mfano wa Kina: Duka la Nafaka Kwa Hatua za SAFARI',
    simpleAnalogyPoints: [
      'S (Swali): Kwa nini faida ya duka imeshuka? Andika swali moja lenye muda na kipimo.',
      'A (Angalia): Kagua daftari la mauzo kama tarehe, bei na safu zote zimekamilika.',
      'F (Fanya usafi): Ondoa nakala zilizojirudia na rekebisha bei iliyokosewa bila kuharibu raw data.',
      'A (Analiza): Linganisha mchele, mahindi na maharagwe kwa vipimo sahihi.',
      'R (Rudia): Hakiki jumla zako zinalingana na risiti za benki.',
      'I (Isimulie): Toa ripoti fupi yenye chati safi na ushauri wa kuchukua hatua.'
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
        endPct: 16,
        targetId: 'safari-s',
        label: 'S · Swali (Mtego: Kuanza bila swali)',
        hint: 'Andika swali moja na uamuzi unaotegemea jibu',
        audio: 'audio/cues/safari-0.mp3',
        speech:
          'Sasa twende kwenye moyo wa mfumo wetu mzima: neno moja fupi lenye herufi sita — SAFARI! Ukikumbuka neno SAFARI, hutapotea kamwe kwenye uchambuzi wowote wa data. Anza kwa kuangalia herufi ya kwanza pale kushoto, S, yaani Swali. Kabla hujafungua Excel au SQL, andika swali moja wazi, tambua uamuzi wa biashara utakaotegemea jibu hilo, na weka dhana zako za awali mapema. Mtego mwekundu unaomuangusha mtu hapa ni kuanza kuchokonoa data bila swali la msingi!'
      },
      {
        startPct: 16,
        endPct: 33,
        targetId: 'safari-a1',
        label: 'A · Angalia Data (Mtego: Kuamini data tu)',
        hint: 'Kagua rows, types na data dictionary',
        audio: 'audio/cues/safari-1.mp3',
        speech:
          'Tukishaandika swali, tunahamia kituo cha pili: herufi A, yaani Angalia data. Hapa unakagua muundo mzima wa jedwali lako: unaangalia idadi ya mistari yaani rows, idadi ya columns, aina za data kama tarehe zimesomwa kama maandishi au tarehe halisi, na kusoma data dictionary ili ujue kila safu inamaanisha nini. Mtego wa hapa ni kuamini data moja kwa moja bila kuikagua!'
      },
      {
        startPct: 33,
        endPct: 52,
        targetId: 'safari-f',
        label: 'F · Fanya Usafi (Mtego: Kufuta outlier halisi)',
        hint: 'Shughulikia missing values, duplicates na outliers kwa umakini',
        audio: 'audio/cues/safari-2.mp3',
        speech:
          'Kituo cha tatu ni herufi F, yaani Fanya usafi. Hapa unakagua data zilizopotea yaani missing values, nakala zinazojirudia yaani duplicates, na namba zisizo za kawaida yaani outliers — kama unavyoona kwenye mfano wa daftari la mauzo la Kariakoo pale chini. Kumbuka mtego mkubwa wa hatua hii: usiwahi kufuta outlier bila kuchunguza, kumbe pengine ni mteja halisi aliyenunua mzigo mkubwa! Na kila marekebisho unayofanya, yaandike kwenye Cleaning Log na usiguse raw data.'
      },
      {
        startPct: 52,
        endPct: 68,
        targetId: 'safari-a2',
        label: 'A · Analiza (Mtego: Test isiyo sahihi)',
        hint: 'Chagua uchambuzi na statistical test sahihi',
        audio: 'audio/cues/safari-3.mp3',
        speech:
          'Data ikiwa safi, tunaingia kwenye kituo cha nne: herufi A ya pili, yaani Analiza. Hapa unafanya uchunguzi wa awali kwa chati na muhtasari wa namba, unakagua masharti ya takwimu yaani assumptions, kisha unafanya test sahihi na kuripoti p-value, Effect Size pamoja na Confidence Interval. Mtego mkubwa hapa ni kuchagua test isiyoendana na aina ya data yako.'
      },
      {
        startPct: 68,
        endPct: 84,
        targetId: 'safari-r',
        label: 'R · Rudia na Hakiki (Mtego: Kutorudia code)',
        hint: 'Thibitisha matokeo kwa njia ya pili na endesha upya',
        audio: 'audio/cues/safari-4.mp3',
        speech:
          'Baada ya kuchambua, usiwe na haraka ya kutuma ripoti! Pitia kituo cha tano: herufi R, yaani Rudia na hakiki. Hapa unafanya sensitivity analysis kuona kama majibu yanabaki palepale ukibadilisha njia au ukiondoa outliers, unakokotoa namba muhimu kwa njia ya pili, na unahakikisha code au fomula zako zinaweza kuendeshwa upya kuanzia mwanzo. Mtego hapa ni kutorudia kuhakiki kazi yako.'
      },
      {
        startPct: 84,
        endPct: 100,
        targetId: 'safari-i',
        label: 'I · Isimulie & Mzunguko (Mtego: Kudai causation ovyo)',
        hint: 'Chati safi, pendekezo, na kuzaliwa kwa swali jipya',
        audio: 'audio/cues/safari-5.mp3',
        speech:
          'Na kituo cha sita cha mwisho ni herufi I, yaani Isimulie. Tengeneza executive summary fupi, chati moja kwa ujumbe mmoja, na pendekezo linalotekelezeka. Mtego hatari hapa ni kudai kuwa kitu kimoja kimesababisha kingine bila ushahidi wa kutosha. Na angalia mshale wa chini unaorudi nyuma: matokeo mazuri huzaa swali jipya, na safari inaanza tena!'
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
    mainSpeech: '',
    simpleSpeech:
      'Rafiki yangu, usichanganye ubongo kwa kujaribu kumeza chakula chote cha wiki moja kwa kijiko kimoja! Fikiri kama unajenga nyumba nzuri ya ghorofa. Huwezi kupanda paa na kupaka rangi sebuleni kabla hujachimba msingi imara, ukamwaga zege, na kuinua kuta za chini! Ndivyo Ngazi ya Wiki 12 inavyokupangia maisha yako kwa utulivu. Kila wiki mbili unashika kitu kimoja tu mpaka ukizoeze. Wiki mbili za kwanza unajifunza kufikiri kama mchambuzi; wiki mbili zinazofuata unashika Excel tu mpaka Pivot Tables zikae mkononi; kisha wiki mbili za SQL, kisha Takwimu, kisha Power BI, na mwisho unafanya mradi wako mwenyewe. Na siri kubwa ya kutokisahau ulichosoma ni kutumia dakika thelathini tu kila siku badala ya kulazimisha saa sita Jumapili pekee! Chora picha kwenye daftari lako bila kuchungulia, na umuelezee rafiki yako kwa mdomo ulichojifunza. Ukiona unashindwa kumuelezea kwa lugha rahisi, basi ujue sehemu hiyo ndiyo ya kurudia kesho!',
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
        hint: 'Aina za data, maswali sahihi, usafishaji na Pivot Tables',
        audio: 'audio/cues/ngazi-12-0.mp3',
        speech:
          'Moja ya sababu kubwa zinazowafanya wanafunzi wakate tamaa mapema ni kujaribu kujifunza Excel, SQL, Python na Takwimu zote kwa wiki moja! Angalia ngazi yetu ya wiki kumi na mbili iliyochorwa ubaoni. Tunaanzia chini kabisa kwenye ngazi ya kwanza na ya pili: Wiki ya kwanza na ya pili unajifunza Misingi ya Data — aina za data, kuunda swali zuri, na takwimu za maelezo kama wastani. Kisha Wiki ya tatu na ya nne unaingia kwenye Excel: kusafisha data chafu, kutumia XLOOKUP, Pivot Tables, na kuchora chati za msingi.'
      },
      {
        startPct: 26,
        endPct: 50,
        targetId: 'ngazi-step-2',
        label: 'Wiki 5–8 · SQL & Takwimu',
        hint: 'Kuuliza database na kupima uthabiti wa matokeo',
        audio: 'audio/cues/ngazi-12-1.mp3',
        speech:
          'Ukimaliza Excel, unapanda ngazi ya tatu na ya nne. Wiki ya tano na ya sita unajifunza SQL ili uweze kuuliza maswali moja kwa moja kwenye database za kampuni kwa kutumia SELECT, WHERE, JOINs na GROUP BY. Baada ya hapo, Wiki ya saba na ya nane unaimarisha Takwimu za Kuthibitisha: Hypothesis tests, p-value, Confidence Intervals, na Effect Size ili usitoe maamuzi ya kubahatisha.'
      },
      {
        startPct: 50,
        endPct: 74,
        targetId: 'ngazi-step-3',
        label: 'Wiki 9–12 · BI & Mradi Kamili',
        hint: 'Dashboards, portfolio na kisha Python/Git',
        audio: 'audio/cues/ngazi-12-2.mp3',
        speech:
          'Sasa tazama kilele cha ngazi zetu: Wiki ya tisa na ya kumi unaingia kwenye Power BI au Tableau — kujenga Star Schema, kuandika DAX, na kutengeneza dashboards zenye hadithi. Na Wiki ya kumi na moja hadi kumi na mbili unafanya Mradi Kamili wa SAFARI na kuuweka kwenye GitHub portfolio yako! Baada ya kumaliza ngazi hizo sita, ndipo unaongeza Python na Git kwa urahisi kabisa.'
      },
      {
        startPct: 74,
        endPct: 100,
        targetId: 'ngazi-memory',
        label: 'Mbinu 5 za Kukumbuka',
        hint: 'Chora, Kifupi, Fundisha tena, Rudia kwa vipindi, Jenga mradi',
        audio: 'audio/cues/ngazi-12-3.mp3',
        speech:
          'Na ili usisahau unayojifunza, angalia kisanduku hiki cha chini chenye Mbinu Tano za Kukumbuka. Kwanza, chora picha na ramani kwenye daftari kwa mkono bila kuchungulia. Pili, tumia vifupi vya SAFARI na S-T-D-O-H-F-M. Tatu, mfundishe mtu mwingine kwa dakika tano bila kusoma notes. Nne, rudia kwa vipindi siku ya kwanza, ya tatu, ya saba na ya kumi na nne. Na tano, jenga mradi halisi wenye data chafu — kosa unalolitatua mwenyewe linabaki kichwani milele!'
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
    mainSpeech: '',
    simpleSpeech:
      'Hebu tufanye nguzo hii ya kwanza iwe nyepesi kama maji! Fikiria unaenda hospitalini kumuona daktari, halafu unamwambia tu: "Daktari, naumwa mwili mzima!" Je, daktari anaweza kukuandikia sindano au vidonge hapo hapo? Hawezi! Lazima alichuje tatizo lako hatua kwa hatua: homa ilianza lini? Inauma kichwani au tumboni? Joto limefika nyuzi ngapi? Ndivyo funeli yetu ya ubaoni inavyofanya kazi kwa Data Analyst! Bosi wako akija ofisini na kusema "Mauzo yetu mabaya sana miezi hii!", hayo ni malalamiko mapana yasiyopimika. Lakini ukigeuza na kusema: "Je, wastani wa mauzo ya vinywaji katika tawi la Mwanza ulishuka kwa kiasi gani kati ya mwezi wa sita na mwezi wa nane, na je tuongeze matangazo au tupunguze bei?" — hapo tayari una kipimo, una mahali, una muda, na una uamuzi wa kuchukua baada ya kupata jibu! Pia kumbuka: kabla ya kupiga hesabu, andika fasili moja ya kila neno — mfano "mteja hai" ni yule aliyenunua ndani ya siku thelathini zilizopita, si mtu aliyefungua akaunti miaka miwili iliyopita akanyamaza!',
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
        hint: 'Kauli pana isiyopimika moja kwa moja',
        audio: 'audio/cues/nguzo-1-0.mp3',
        speech:
          'Tunaanza kuchambua nguzo zetu saba kwa undani. Nguzo ya kwanza ni Kuuliza Swali Sahihi, yaani Problem Framing. Tazama ngazi ya kwanza juu ya funeli yetu ya ubaoni: Tatizo la Biashara. Mara nyingi mkurugenzi au mteja atakufuata na kauli kubwa isiyo na mipaka, kwa mfano: "Mauzo yanashuka na hatujui kwa nini!" Hili bado si swali la data — ni tatizo la jumla ambalo huwezi kuliandikia formula wala SQL query moja kwa moja.'
      },
      {
        startPct: 26,
        endPct: 52,
        targetId: 'funnel-2',
        label: 'Ngazi 2 · Swali la Data (SMART)',
        hint: 'Swali mahususi lenye kulinganisha na muda kamili',
        audio: 'audio/cues/nguzo-1-1.mp3',
        speech:
          'Sasa unashuka ngazi ya pili ya funeli na kulibadilisha lile tatizo kuwa Swali la Data lenye kanuni ya SMART — Specific, Measurable, Achievable, Relevant, na Time-bound. Kwa mfano unauliza: "Je, wastani wa mauzo ya kila wiki katika Mkoa wa Dodoma ulishuka kwa kiasi gani kati ya robo ya pili na robo ya tatu ya mwaka?" Angalia tofauti: sasa kuna eneo maalum, kipimo maalum, na muda kamili wa kulinganisha!'
      },
      {
        startPct: 52,
        endPct: 76,
        targetId: 'funnel-3',
        label: 'Ngazi 3 · Metric & KPI Dictionary',
        hint: 'Kufafanua kipimo halisi na jedwali husika',
        audio: 'audio/cues/nguzo-1-2.mp3',
        speech:
          'Kwenye ngazi ya tatu ya funeli unafafanua Metric na chanzo cha data. Kipimo chetu ni mauzo ya wiki kwa Shilingi za Kitanzania kutoka kwenye jedwali rasmi la mauzo. Pia unatengeneza KPI Dictionary yaani maana moja isiyokanganya: je, mauzo yanajumuisha VAT na marejesho au la? Na je, "mteja hai" maana yake nini? Hapa unazuia mabishano ofisini!'
      },
      {
        startPct: 76,
        endPct: 100,
        targetId: 'funnel-4',
        label: 'Ngazi 4 · Uamuzi wa Hatua',
        hint: 'Kila uchambuzi lazima uongoze maamuzi ya kweli',
        audio: 'audio/cues/nguzo-1-3.mp3',
        speech:
          'Na chini kabisa kwenye ncha ya funeli yetu kuna ngazi ya nne, nayo ndiyo lengo kuu: Uamuzi wa kuchukua hatua! Jiulize: "Tukishapata jibu, je tuongeze matangazo Mkoa wa Dodoma au tubadilishe bei?" Kama swali halina uamuzi wowote unaotegemea jibu lake, usipoteze muda kulichambua — na kamwe usibadilishe swali baada ya kuona matokeo!'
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
    mainSpeech: '',
    simpleSpeech:
      'Tulia kabisa rafiki yangu, usitishwe na maneno ya Kiingereza kama p-value au Confidence Interval! Tuielewe p-value kwa mchezo rahisi wa sarafu ya shilingi mia tano. Fikiria rafiki yako anakwambia sarafu yake ni ya haki kabisa, haina ujanja. Unachukua ile sarafu na kuirusha hewani mara kumi. Ikija kichwa mara tano au sita, huo ni ule mlima wa katikati wa kawaida — huna sababu yoyote ya kumshuku rafiki yako. Lakini fikiria ukiirusha mara kumi na zote kumi zikaja kichwa mfululizo! Hilo ni tukio nadra sana — liko mbali kule kwenye mkia mwekundu wa picha yetu! Ubongo wako utakuambia papo hapo: "Hii sarafu ina hila, si bahati tu!" Hivyo ndivyo p-value inavyofanya kazi: inapima kama matokeo uliyoyaona ni ya kawaida au ni nadra sana kutokea kwa bahati pekee. Na kuhusu Mean dhidi ya Median, fikiria mko watu wanne mnakunywa chai na kila mmoja ana mshahara wa laki tano kwa mwezi. Ghafla akaingia bilionea mmoja mwenye mshahara wa shilingi milioni hamsini! Ukiuliza Mean, yaani wastani wa kawaida, itasema kila mtu mezani ana mshahara wa zaidi ya milioni nane — huo ni uongo mkubwa! Lakini Median, inayopanga namba na kuchukua ya katikati, itasema laki tano na nusu — ukweli mtupu!',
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
        endPct: 28,
        targetId: 'stats-center',
        label: '1. Eneo la Kati (95% · H₀ ni Kweli)',
        hint: 'Matokeo yanayotokea kwa bahati ya kawaida bila tofauti halisi',
        audio: 'audio/cues/nguzo-2-0.mp3',
        speech:
          'Karibu kwenye nguzo ya pili, somo linalonivutia sana kama mwanafunzi wa Mathematics and Statistics pale UDOM: Fikra za Takwimu! Takwimu si kukariri fomula ngumu; ni chombo cha kujibu swali moja kuu: Je, tofauti ninayoiona kwenye data yangu ni ya kweli, au imetokea tu kwa bahati mbaya? Angalia eneo la kati la mkunjo huu wa Normal Distribution ubaoni. Katikati kabisa kuna asilimia tisini na tano ya matokeo ya kawaida ikiwa dhana ya awali — Null Hypothesis H-zero — ni kweli, kwamba hakuna tofauti yoyote.'
      },
      {
        startPct: 28,
        endPct: 58,
        targetId: 'stats-tails',
        label: '2. Mikia ya p-value (< 0.05)',
        hint: 'Matokeo nadra yanayotupa ushahidi wa kukataa H₀',
        audio: 'audio/cues/nguzo-2-1.mp3',
        speech:
          'Sasa tazama mikia miwili myekundu pembeni mwa mkunjo, zaidi ya alama ya plus au minus moja nukta tisa sita, ambapo kila mkia una asilimia mbili nukta tano. Matokeo yako yakianguka mbali kwenye mkia mwekundu — kama nukta yetu ya zed sawa na mbili nukta nne — maana yake p-value ni ndogo chini ya sifuri nukta sifuri tano! Hii inatuambia kuwa ingekuwa nadra sana kupata matokeo haya kama H-zero ingekuwa kweli, hivyo tuna ushahidi wa kukataa H-zero. Lakini tahadhari na p-hacking: usifanye tests ishirini ukachagua ile moja iliyoanguka chini ya sifuri nukta sifuri tano!'
      },
      {
        startPct: 58,
        endPct: 80,
        targetId: 'stats-effect',
        label: '3. Effect Size & 95% Confidence Interval',
        hint: 'Ukubwa halisi wa athari na wigo wa uhakika',
        audio: 'audio/cues/nguzo-2-2.mp3',
        speech:
          'Hapa kwenye kisanduku cha buluu kuna kanuni muhimu inayowashinda wachambuzi wengi: p-value ndogo haimaanishi athari ni kubwa! Ukiwa na sampuli kubwa sana ya watu laki moja, tofauti ndogo ya shilingi hamsini inaweza kutoa p ndogo sana. Ndiyo maana lazima uripoti Effect Size kama Cohen d kuonyesha ukubwa wa faida au tofauti kivitendo, pamoja na wigo wa uhakika yaani 95% Confidence Interval.'
      },
      {
        startPct: 80,
        endPct: 100,
        targetId: 'stats-sandbox',
        label: 'Jaribio Hai: Mean vs Median',
        hint: 'Angalia outlier anavyovuta Mean huku Median ikibaki imara',
        audio: 'audio/cues/nguzo-2-3.mp3',
        speech:
          'Na sasa tazama hapa chini kwenye Jaribio Hai la Mean na Median! Jaribu kubofya kitufe chekundu cha Ongeza Bilionea wa Shilingi Milioni Hamsini uone kitakachotokea: Mean itaruka ghafla juu na kutoa taswira ya uongo kuhusu mishahara ya wafanyakazi wa kawaida, wakati Median itabaki imara katikati na kusema ukweli! Daima kagua histogram au boxplot kabla ya kuchagua wastani gani utumie.'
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
    mainSpeech: '',
    simpleSpeech:
      'Hapa fikiria namba za jezi za wachezaji wa mpira wa miguu uwanjani! Mchezaji mmoja amevaa jezi namba kumi mgongoni, na mwingine amevaa jezi namba tano. Je, unaweza kusema mchezaji namba kumi ana thamani mara mbili ya namba tano, au ukijumlisha namba zao ukagawanya kwa mbili unapata namba saba na nusu? Hapana! Namba ya jezi ni lebo au jina tu — hiyo tunaita Nominal! Sasa fikiria mshindi wa kwanza, wa pili na wa tatu wa mbio: hapo kuna mpangilio wa ubora, hiyo ni Ordinal, lakini pengo kati ya wa kwanza na wa pili linaweza kuwa sekunde moja tu wakati wa tatu yuko mbali kwa dakika moja. Kisha joto la nyuzi joto Celsius ni Interval: pengo kati ya nyuzi ishirini na thelathini ni sawa, lakini sifuri haimaanishi joto limeisha kabisa! Mwisho, tukipima idadi ya magoli au pesa mfukoni, magoli kumi ni mara mbili ya magoli matano, na sifuri maana yake hakuna goli hata moja — hiyo ndiyo Ratio! Ukijua daraja la data yako, huwezi kufanya hesabu za aibu kamwe.',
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
        endPct: 26,
        targetId: 'scale-nominal',
        label: '1. Nominal (Majina / Makundi)',
        hint: 'Kuhesabu, Mode na Chi-square pekee',
        audio: 'audio/cues/nguzo-3-0.mp3',
        speech:
          'Sasa tuangalie nguzo ya tatu: Kuelewa Data, yaani Data Literacy. Aina ya variable ndiyo inayoamua hesabu na test unazoruhusiwa kutumia! Tazama ngazi ya kwanza kwenye mchoro wetu, Nominal. Haya ni majina au makundi yasiyo na mpangilio wowote, kama Mkoa wa Dodoma, Mwanza, Arusha, au Jinsia. Hapa unaruhusiwa kuhesabu idadi tu, kupata Mode, na kutumia Chi-square au Fisher; kamwe huwezi kupiga wastani wa mikoa!'
      },
      {
        startPct: 26,
        endPct: 50,
        targetId: 'scale-ordinal',
        label: '2. Ordinal (Mpangilio / Daraja)',
        hint: 'Median, Mann-Whitney na Spearman',
        audio: 'audio/cues/nguzo-3-1.mp3',
        speech:
          'Ngazi ya pili juu yake ni Ordinal. Hapa data ina mpangilio wa daraja au ngazi, kama Kiwango cha Elimu au maoni ya wateja kutoka moja hadi tano kwenye fomu ya Likert. Unaweza kupanga na kupata Median, na kwa tests unatumia Mann-Whitney au Spearman — lakini uwe mwangalifu kupiga Mean ya kawaida kwa sababu umbali kati ya daraja moja na jingine si lazima uwe sawa.'
      },
      {
        startPct: 50,
        endPct: 74,
        targetId: 'scale-interval',
        label: '3. Interval (Pengo Sawa)',
        hint: 'Mean, SD, t-test na ANOVA (hakuna zero halisi)',
        audio: 'audio/cues/nguzo-3-2.mp3',
        speech:
          'Ngazi ya tatu ni Interval. Hapa pengo kati ya namba mbili zilizofuatana ni sawa kabisa, kama joto la nyuzi joto Celsius au alama za mtihani. Unaweza kujumlisha, kutoa, kupiga Mean na Standard Deviation, na kutumia t-test au ANOVA. Lakini kwa kuwa sifuri si sifuri halisi ya kutokuwepo kitu, huwezi kusema nyuzi ishirini ni joto mara mbili ya nyuzi kumi!'
      },
      {
        startPct: 74,
        endPct: 100,
        targetId: 'scale-ratio',
        label: '4. Ratio, Missing Data & Sampling Bias',
        hint: 'Zero halisi, Data Dictionary, MCAR/MAR/MNAR na Bias',
        audio: 'audio/cues/nguzo-3-3.mp3',
        speech:
          'Ngazi ya nne ya juu kabisa ni Ratio: ina sifuri halisi kama kipato kwa shilingi, umri, au mauzo — sifuri inamaanisha hakuna kabisa, hivyo hesabu zote zinaruhusiwa! Pia tazama visanduku vitatu vya chini: jenga tabia ya kuandika Data Dictionary ya kila safu, chunguza kama data zilizopotea ni MCAR, MAR au MNAR, na jihadhari na Selection Bias na Survivorship Bias — usijudge soko zima kwa kuwauliza wateja wachache tu waliojitokeza dukani!'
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
    mainSpeech: '',
    simpleSpeech:
      'Fikiria chati kama bango au alama ya barabarani! Unapoendesha gari kwa mwendo wa kawaida huna muda wa kusoma gazeti lililoandikwa kwenye bango; unahitaji picha moja safi inayokwambia papo hapo: "Kona Kali Mbele" au "Kivuko cha Watoto"! Hivyo ndivyo chati nzuri inavyopaswa kuwa kwa bosi wako. Ukijiuliza kipi ni kikubwa kati ya mikoa, chora Bar Chart iliyopangwa kutoka kubwa kwenda ndogo. Ukijiuliza mambo yamebadilikaje miezi sita iliyopita, chora Line Chart. Ukijiuliza kama gharama za matangazo zinahusiana na mauzo, chora Scatter Plot. Na ukijiuliza namba zimetawanyikaje, chora Histogram au Boxplot. Epuka kabisa pie chart yenye vipande vingi vya rangi za upinde wa mvua, na kichwa cha chati kisiandike maneno matupu kama "Chati ya Mauzo" — kiandike matokeo yenyewe kama "Mauzo ya Mwanza yalishuka asilimia kumi na nane baada ya Machi"!',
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
        endPct: 24,
        targetId: 'viz-bar',
        label: 'Bar Chart · Linganisha Makundi',
        hint: 'Panga kuanzia kubwa kwenda ndogo na anza na sifuri',
        audio: 'audio/cues/nguzo-4-0.mp3',
        speech:
          'Tunafika kwenye nguzo ya nne: Kuona na Kuchora, yaani Data Visualization. Chati bora inaanza na swali la mtazamaji, si na chati unayoipenda! Angalia kadi ya kwanza: ukijiuliza "Kipi ni kikubwa zaidi kati ya makundi?", tumia Bar Chart iliyopangwa kutoka kubwa kwenda ndogo, na hakikisha axis yake inaanza kwenye sifuri ili usidanganye macho ya msomaji.'
      },
      {
        startPct: 24,
        endPct: 46,
        targetId: 'viz-line',
        label: 'Line Chart · Mwenendo wa Muda',
        hint: 'Inaonyesha kupanda na kushuka kwa wiki, miezi au miaka',
        audio: 'audio/cues/nguzo-4-1.mp3',
        speech:
          'Kadi ya pili inajibu swali la muda: "Hali imebadilikaje kwa wiki, miezi au miaka?" Hapa tumia Line Chart! Weka nukta na namba kwenye mwanzo na mwisho wa mstari ili jicho lione mara moja kama mwenendo unapanda au unashuka.'
      },
      {
        startPct: 46,
        endPct: 72,
        targetId: 'viz-scatter-hist',
        label: 'Scatter Plot & Histogram',
        hint: 'Uhusiano wa numeric mbili na mtawanyiko wa data',
        audio: 'audio/cues/nguzo-4-2.mp3',
        speech:
          'Kadi mbili zinazofuata zinaonyesha uhusiano na mtawanyiko. Ukijiuliza "Je, vitu viwili vya namba vinahusiana?", kama gharama za matangazo na kiasi cha mauzo, tumia Scatter Plot pamoja na trend line. Na ukijiuliza "Data zangu zimetawanyikaje?", kama umri wa wateja au mishahara, tumia Histogram au Boxplot kuona uwingi na outliers.'
      },
      {
        startPct: 72,
        endPct: 100,
        targetId: 'viz-makeover',
        label: 'Chati Mbaya vs Chati Bora (Baraa Standard)',
        hint: 'Kichwa kiseme matokeo na ondoa kelele zisizo za lazima',
        audio: 'audio/cues/nguzo-4-3.mp3',
        speech:
          'Na hapa chini kuna siri ya Data With Baraa: Chati Mbaya dhidi ya Chati Bora! Epuka pie chart yenye vipande kumi na mbili, epuka chati za 3D, epuka kukata axis isianze sifuri, na epuka rangi za upinde wa mvua. Badala yake, andika kichwa kinachosema matokeo moja kwa moja — kama "Mauzo ya Mwanza yalishuka asilimia kumi na nane baada ya Machi" — tumia rangi moja ya kuvuta jicho kwenye ujumbe mkuu, na rangi salama kwa wasioona rangi!'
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
    mainSpeech: '',
    simpleSpeech:
      'Fikiria unamletea taarifa mzazi wako au bosi wako baada ya safari ya lori kutoka Dar es Salaam kuja Dodoma. Huwezi kuanza kumsimulia uliamka saa ngapi, ulikula supu wapi na ulinunua maji shilingi ngapi! Unaanza na jibu kubwa kwanza: "Mzigo umefika salama, lakini matairi ya nyuma yanahitaji kubadilishwa kabla ya safari ya kesho." Hiyo ndiyo nguzo ya tano ya Kusimulia Hadithi! Nguzo ya sita ya Kujua Biashara ni kuelewa lugha ya sekta yako — huwezi kuchambua data za kilimo cha alizeti kama hujui msimu wa mvua ni lini au gunia lina kilo ngapi. Na nguzo ya saba ya Maadili ni uaminifu wako: weka faili halisi la raw data pembeni bila kulibadilisha hata nukta moja, weka folda safi nne, linda siri za majina na namba za simu za wateja, na usidanganye namba ili kumfurahisha mtu!',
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
        hint: 'Muktadha → Tatizo → Ugunduzi → Pendekezo',
        audio: 'audio/cues/nguzo-567-0.mp3',
        speech:
          'Sasa tunaunganisha nguzo tatu za mwisho zinazokamilisha hadhi yako kama mtaalamu wa kweli. Kwanza, Nguzo ya tano ni Kusimulia Hadithi, yaani Storytelling. Tazama mkunjo wa hadithi ubaoni. Mkurugenzi ana sekunde thelathini hadi dakika mbili za kusoma ripoti yako. Usianze kwa kueleza jinsi ulivyosafisha data! Anza na Executive Summary, kisha pitia hatua nne za mkunjo: kwanza Muktadha — tulikuwa wapi; pili Tatizo — nini kilibadilika; tatu Ugunduzi — data inasema nini; na nne Pendekezo — tufanye nini kesho asubuhi?'
      },
      {
        startPct: 38,
        endPct: 68,
        targetId: 'domain-kpis',
        label: 'Nguzo 6 · Kujua Fani / Biashara',
        hint: 'KPIs za Afya, Biashara, Kilimo na Elimu',
        audio: 'audio/cues/nguzo-567-1.mp3',
        speech:
          'Pili, hapa chini kushoto tuna Nguzo ya sita: Kujua Fani au Biashara, yaani Domain Knowledge. Namba bila muktadha wa sekta ni hatari kubwa! Ukiwa kwenye biashara ya rejareja ujue Gross Margin na Stock Turnover; ukiwa hospitalini ujue muda wa kusubiri wagonjwa na Readmission Rate; ukiwa kwenye kilimo au mikopo ujue mavuno kwa ekari na Default Rate. Jifunze misamiati ishirini ya fani unayoichambua na zungumza na wataalamu wake mapema.'
      },
      {
        startPct: 68,
        endPct: 100,
        targetId: 'ethics-folders',
        label: 'Nguzo 7 · Maadili & Folda 4 za Mradi',
        hint: 'raw/ clean/ code/ outputs/, faragha na Cleaning Log',
        audio: 'audio/cues/nguzo-567-2.mp3',
        speech:
          'Na mwisho, Nguzo ya saba ni Maadili na Nidhamu ya Kazi — mtaji mkubwa wa heshima yako! Usiwahi kuhariri faili halisi la raw data. Tenganisha mradi wako katika folda nne: raw kwa data halisi isiyoguswa, clean kwa data safi, code kwa script za SQL au Python, na outputs kwa chati na ripoti. Andika Cleaning Log ya kila mabadiliko, linda faragha kwa kuficha majina na namba za simu za wateja, na usiwahi kuficha matokeo mabaya au mapungufu ya data!'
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
    mainSpeech: '',
    simpleSpeech:
      'Usiogope kabisa kuona majina mengi ya Kiingereza kama Welch, Mann-Whitney, Kruskal-Wallis au Chi-square! Chukua mti huu kama unavyoenda dukani kununua viatu: kwanza muuzaji anakuuliza, "Unataka viatu vya michezo, vya ofisini, au vya mvua?" Ndivyo mti wetu unavyoanzia juu! Uliza kwanza: je, nalinganisha vikundi (mfano mauzo ya Dodoma dhidi ya Arusha), au natafuta uhusiano wa vitu viwili (mfano joto na mauzo ya soda), au natabiri namba ya kesho? Ukishachagua njia yako moja kati ya hizo tatu, unaangalia kama vikundi ni viwili au vitatu au zaidi, na kama data yako ina umbo la kawaida la kengele au ina outliers. Na hapa ubaoni tumekuwekea Mchaguaji wa Test unaojibu papo hapo ukiubofya — jaribu kubofya vitufe vyake uone jinsi unavyokupatia test sahihi bila kubahatisha!',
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
        endPct: 38,
        targetId: 'tree-compare',
        label: 'Tawi 1 · Kulinganisha Vikundi',
        hint: 'Welch t-test, Paired, ANOVA, Kruskal-Wallis & Chi-square',
        audio: 'audio/cues/mti-0.mp3',
        speech:
          'Hapa sasa tunaingia kwenye chombo kinachowaokoa wachambuzi wengi wasikosee takwimu: Mti wa Uamuzi wa Statistical Tests! Angalia juu kabisa ya mchoro wetu, swali ni "Unataka kufanya nini?" Tawi la kwanza kushoto ni Kulinganisha Vikundi. Kama una vikundi viwili vinavyojitegemea — mfano wanafunzi wa Darasa A na Darasa B — tumia Welch t-test kama data ni normal, au Mann-Whitney U kama si normal au ni ordinal. Kumbuka Welch ni chaguo-msingi salama kwa sababu haihitaji variances ziwe sawa! Kama ni watu walewale kabla na baada ya mafunzo, tumia Paired t-test au Wilcoxon. Kama vikundi ni vitatu au zaidi vya namba, tumia ANOVA au Kruskal-Wallis; na kwa makundi ya categorical tumia Chi-square au Fisher.'
      },
      {
        startPct: 38,
        endPct: 62,
        targetId: 'tree-relation',
        label: 'Tawi 2 · Uhusiano wa Variables 2',
        hint: 'Pearson r (linear) vs Spearman ρ (rank/outliers)',
        audio: 'audio/cues/mti-1.mp3',
        speech:
          'Tawi la pili katikati ni kupima Uhusiano wa variables mbili za namba. Kama uhusiano wao ni mstari mnyoofu na data haina outliers wakali, tumia Pearson r — lakini daima chora Scatter Plot kwanza uone kwa macho! Kama data ina mpangilio yaani ordinal au kuna outliers, tumia Spearman rho au Kendall tau.'
      },
      {
        startPct: 62,
        endPct: 82,
        targetId: 'tree-predict',
        label: 'Tawi 3 · Kutabiri Outcome',
        hint: 'Linear, Logistic (Yes/No) na Poisson (Counts)',
        audio: 'audio/cues/mti-2.mp3',
        speech:
          'Tawi la tatu kulia ni Kutabiri outcome! Angalia aina ya kitu unachotaka kutabiri: kama outcome ni namba endelevu kama mauzo kwa shilingi, tumia Linear Regression; kama jibu ni Ndiyo au Hapana kama mteja ataondoka au la, tumia Logistic Regression; na kama unatabiri idadi ya matukio kama idadi ya wateja wanaoingia kwa saa, tumia Poisson au Negative Binomial Regression.'
      },
      {
        startPct: 82,
        endPct: 100,
        targetId: 'tree-rules',
        label: 'Kanuni 3 za Ukaguzi',
        hint: 'Assumptions, Ripoti Kamili (df, p, d, CI) na Multiple Tests',
        audio: 'audio/cues/mti-3.mp3',
        speech:
          'Na chini kabisa ya mti wetu kuna Kanuni Tatu zisizosahaulika kabla ya kutoa ripoti: kwanza kagua assumptions kwa Shapiro-Wilk au Q-Q plot na Levene test; pili ripoti kila kitu kikamilifu — taja statistic, degrees of freedom, p-value, Effect Size, 95% Confidence Interval na ukubwa wa sampuli n; na tatu ukifanya tests nyingi kwa wakati mmoja rekebisha na Holm au Bonferroni, na fanya Post-hoc baada ya ANOVA!'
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
    mainSpeech: '',
    simpleSpeech:
      'Hebu tuelewe somo hili muhimu sana kwa mifano miwili mitamu ya maisha ya kawaida! Kwanza, Boxplot ni kama kuwapanga wanafunzi wote darasani kuanzia mfupi hadi mrefu. Kile kisanduku cha katikati kinaonyesha asilimia hamsini ya wanafunzi wa kawaida — kutoka Q1 hadi Q3 — ule mstari mwekundu katikati ni Median ya mwanafunzi wa kati kabisa, na yule mmoja mrefu kupita kiasi aliyejitenga kule mwisho ndiye outlier! Pili, kuhusu mtego wa Correlation siyo Causation: fikiria wakati wa msimu wa maembe mengi sokoni unaona na wagonjwa wa malaria nao wanaongezeka sana hospitalini. Je, kula maembe ndiko kunakoleta malaria? Hapana kabisa! Kuna kigezo cha tatu kilichojificha nyuma ya pazia — nacho ni Msimu wa Mvua! Mvua ikinyesha, miti ya maembe inazaa sana, na maji yaliyosimama yanazalisha mbu wa malaria! Basi ukitaka kweli kuthibitisha kama kitu A kinasababisha B, fanya A/B Testing: gawa wateja wako nusu kwa nusu kwa bahati nasibu, nusu wape tangazo la zamani, nusu wape tangazo jipya, ulinganishe matokeo kwa haki!',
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
        endPct: 36,
        targetId: 'eda-boxplot',
        label: '1. EDA · Boxplot & Skewness (IQR)',
        hint: 'Q1, Median, Q3, IQR na sheria ya 1.5×IQR',
        audio: 'audio/cues/eda-0.mp3',
        speech:
          'Karibu sana kwenye somo la kumi, linalotofautisha mchambuzi wa kawaida na mtaalamu wa kiwango cha kimataifa! Angalia kwanza upande wa kushoto kwenye mchoro wetu wa EDA, Boxplot na Skewness. Kabla hujafanya test yoyote, kagua umbo la data yako. Boxplot inakuonyesha namba tano kwa mpigo: kiwango cha chini Min, Robo ya Kwanza Q-one yaani asilimia ishirini na tano, Median yaani asilimia hamsini, Robo ya Tatu Q-three yaani asilimia sabini na tano, na kiwango cha juu. Umbali wa sanduku kutoka Q-one hadi Q-three ndio IQR, na namba yoyote inayovuka moja nukta tano mara IQR huonekana kama nukta nyekundu ya outlier! Pia kumbuka: data ikiwa na mkia mrefu kulia kama kipato, tunaita Right-skewed na hapo Mean huwa kubwa kuliko Median.'
      },
      {
        startPct: 36,
        endPct: 70,
        targetId: 'eda-confounder',
        label: '2. Correlation ≠ Causation (Confounder)',
        hint: 'Confounding variables (Joto/Mvua) & Simpson Paradox',
        audio: 'audio/cues/eda-1.mp3',
        speech:
          'Sasa tazama kisanduku chekundu cha kulia: mtego mkubwa kabisa wa kudai kuwa kitu kimoja kimesababisha kingine — Correlation is NOT Causation! Ukiangalia data utaona mauzo ya Ice Cream yanapanda wakati mmoja na matukio ya watu kuzama baharini. Je, Ice Cream inasababisha watu wazame? Hapana! Kuna kigezo cha tatu kilichojificha kinachoitwa Confounding Variable, nacho ni Joto la Kiangazi — joto likipanda, watu wananunua Ice Cream na wengi wanaenda kuogelea! Pia jihadhari na Simpson Paradox, ambapo mwenendo wa jumla unageuka kabisa ukitenganisha makundi madogo kama mkoa au umri.'
      },
      {
        startPct: 70,
        endPct: 100,
        targetId: 'eda-ab',
        label: '3. A/B Testing ya Kitaalamu',
        hint: 'Randomization, Sample Size & Guardrail Metrics',
        audio: 'audio/cues/eda-2.mp3',
        speech:
          'Hapa chini tunaona njia pekee ya kitaalamu ya kuthibitisha kama mabadiliko yamesababisha matokeo: A/B Testing! Pitia nguzo zake nne: kwanza Randomization — gawa watumiaji hamsini kwa hamsini kwa bahati nasibu; pili Control A dhidi ya Treatment B; tatu kokotoa Sample Size mapema na usikatize jaribio katikati kabla muda haujafika; na nne tazama Guardrail Metrics — hata kama watu wanabofya zaidi, kama faida au kasi ya mfumo inashuka, kataa mabadiliko hayo!'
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
    mainSpeech: '',
    simpleSpeech:
      'Fikiria una madaftari mawili makubwa dukani kwako: daftari A ni Orodha ya Wateja wako wote, na daftari B ni Risiti za Waliolipa leo. Ukitumia INNER JOIN, unapata majina ya wateja waliolipa leo pekee. Ukitumia LEFT JOIN kuanzia kwenye Orodha ya Wateja, unapata wateja wako wote — waliolipa leo wataonyesha kiasi walicholipa, na ambao hawajalipa leo wataonyesha patupu, yaani NULL, ili uwapigie simu kuwakumbusha! Na tahadhari kubwa kwenye JOIN: kama mteja mmoja ana namba mbili za simu kwenye daftari la pili, usipochungulia idadi ya mistari kabla na baada, unaweza kujikuta umehesabu mauzo yake mara mbili — hiyo ndiyo Join Explosion! Na kuhusu Window Functions za SQL kama ROW_NUMBER OVER PARTITION BY: fikiria unataka kupanga mshindi wa kwanza, wa pili na wa tatu wa ununuzi ndani ya kila mkoa — Mwanza iwe na namba moja wake, na Dodoma iwe na namba moja wake — bila kufuta risiti hata moja!',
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
        endPct: 26,
        targetId: 'tool-excel',
        label: 'Excel · Fomula 4 za Dhahabu',
        hint: 'TRIM/CLEAN, XLOOKUP, SUMIFS na Pivot Tables',
        audio: 'audio/cues/excel-sql-0.mp3',
        speech:
          'Kwenye somo la kumi na moja tunaingia kwenye Zana Kuu zinazotafutwa kwenye kila tangazo la ajira la Data Analyst: Excel na SQL! Angalia kwanza upande wa kushoto, Excel na fomula nne za dhahabu. Kwanza TRIM, CLEAN na PROPER za kusafisha nafasi chafu na herufi; pili XLOOKUP ya kuunganisha majedwali mawili kwa usalama zaidi kuliko VLOOKUP; tatu SUMIFS ya kujumlisha kwa masharti mengi kwa pamoja; na nne Pivot Tables na Slicers zinazokupa muhtasari wa maelfu ya mistari kwa kubofya tu.'
      },
      {
        startPct: 26,
        endPct: 50,
        targetId: 'tool-sql-order',
        label: 'SQL · Mpangilio wa Utendaji',
        hint: 'FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY',
        audio: 'audio/cues/excel-sql-1.mp3',
        speech:
          'Sasa geukia upande wa kulia kwenye SQL, lugha muhimu ya kuongea na database! Kumbuka siri kubwa ambayo waalimu wengi hawaisemi: wewe unaandika SELECT kwenye mstari wa kwanza, lakini kompyuta huanza kusoma FROM ikifuatiwa na JOIN, kisha WHERE kuchuja mistari, kisha GROUP BY kukusanya makundi, kisha HAVING kuchuja makundi, kisha SELECT kuchagua safu, na mwisho ORDER BY kupanga! Ukijua mpangilio huu wa moja hadi sita, hutachanganya WHERE na HAVING kamwe!'
      },
      {
        startPct: 50,
        endPct: 76,
        targetId: 'tool-sql-joins',
        label: 'Michoro ya Venn & Join Explosion',
        hint: 'INNER, LEFT, RIGHT, FULL JOIN na kukagua row count',
        audio: 'audio/cues/excel-sql-2.mp3',
        speech:
          'Chini tunaona michoro yetu ya Venn ya SQL JOINs tukianzia Wateja kama meza A na Malipo kama meza B. INNER JOIN inachukua tu waliopo pande zote mbili; LEFT JOIN inabeba wote wa A pamoja na mechi za B; RIGHT JOIN wote wa B; na FULL JOIN wote pande zote! Tahadhari muhimu sana: daima kagua idadi ya rows kabla na baada ya JOIN ili kuzuia mtego wa Join Explosion unaozidisha namba zako kimya kimya.'
      },
      {
        startPct: 76,
        endPct: 100,
        targetId: 'tool-sql-pro',
        label: 'SQL Pro · CTEs & Window Functions',
        hint: 'WITH cte AS (...) na ROW_NUMBER() OVER (PARTITION BY mkoa)',
        audio: 'audio/cues/excel-sql-3.mp3',
        speech:
          'Na hapa chini kabisa ni mbinu za SQL ya kiwango cha juu ambazo Data With Baraa hupenda kuzisisitiza: CTE yaani WITH, pamoja na Window Functions! CTE inakuruhusu kugawanya swali kubwa la biashara katika hatua ndogo zinazosomeka vizuri. Na Window Functions kama ROW_NUMBER au SUM OVER PARTITION BY zinakuruhusu kupanga nafasi za washindi au wastani ndani ya kila mkoa bila kufupisha au kufuta mistari ya asili!'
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
    mainSpeech: '',
    simpleSpeech:
      'Fikiria Star Schema kama risiti ya duka na madaftari ya maelezo! Badala ya kuandika jina kamili la mteja, namba yake ya simu, mtaa anaokaa, na historia yote ya bidhaa kwenye kila mstari wa risiti, kwenye risiti unaandika namba ya mteja tu na namba ya bidhaa tu. Maelezo marefu ya mteja yanakaa kwenye daftari moja dogo la Wateja. Hivyo ndivyo Power BI inavyopenda kufanya kazi: kwanza unasafisha madaftari kwenye Power Query, halafu unaweka risiti katikati kama Fact Table, na madaftari ya maelezo pembeni kama Dimension Tables. Na kwenye mpangilio wa dashboard, panga kama herufi ya Z: namba kubwa juu, chati za mwenendo katikati, na majedwali ya undani chini. Na Python ni kama roboti yako yenye nguvu pale faili linapokuwa na mistari milioni mbili ambapo Excel ingezimia au kuganda!',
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
        endPct: 42,
        targetId: 'bi-star-schema',
        label: 'Power Query (ETL) & Star Schema',
        hint: 'Fact Table katikati ikizungukwa na Dimension Tables',
        audio: 'audio/cues/bi-py-0.mp3',
        speech:
          'Karibu kwenye somo la kumi na mbili, linalohusu Power BI na Python! Watu wengi wanafungua Power BI na kuweka jedwali moja kubwa lenye safu hamsini, halafu dashboard inakuwa nzito na namba zinajirudia vibaya. Siri ya wataalamu kama Data With Baraa ni mambo mawili ya mwanzo: kwanza safisha na ubadilishe muundo wa data kwenye Power Query, yaani ETL — Extract, Transform, Load — na pili panga mchoro huu wa Star Schema kushoto! Katikati weka Fact Table yenye matukio na namba za mauzo, na pembeni yake kama nyota unganisha Dimension Tables za Wateja, Bidhaa, Kalenda na Matawi.'
      },
      {
        startPct: 42,
        endPct: 72,
        targetId: 'bi-dax',
        label: 'DAX Filter Context & Z-Pattern Dashboard',
        hint: 'SUM, DIVIDE, CALCULATE, Filter Context & Z-pattern',
        audio: 'audio/cues/bi-py-1.mp3',
        speech:
          'Ukishapanga Star Schema, unahamia hapa kulia kuandika DAX Measures kama SUM, DIVIDE na CALCULATE. Siri ya DAX ni Filter Context — kila kichujio au Slicer anayobonyeza mtumiaji hubadilisha muktadha wa hesabu moja kwa moja! Na unapochora dashboard yako, fuata mpangilio wa herufi Z: weka KPI cards kuu juu, chati za mwenendo katikati, na maelezo ya chini kwa undani ili bosi aelewe ndani ya sekunde tatu.'
      },
      {
        startPct: 72,
        endPct: 100,
        targetId: 'py-pandas',
        label: 'Python & Pandas Workflow',
        hint: 'read_csv → isna → merge → groupby → chati safi',
        audio: 'audio/cues/bi-py-2.mp3',
        speech:
          'Na chini kulia tuna Python na maktaba ya Pandas kwa kazi kubwa ambazo Excel haiwezi kuzibeba! Hatua zake ni nyepesi na safi: pakia faili kwa read_csv, kagua mapengo kwa isna().sum(), unganisha majedwali mawili kwa merge sawa na SQL JOIN, jumlisha makundi kwa groupby(), kisha chora chati kwa matplotlib au seaborn.'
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
    mainSpeech: '',
    simpleSpeech:
      'Rafiki yangu, fikiri GitHub kama duka lako la kioo ambapo waajiri na wateja wanaona ubora wa kazi zako hata ukiwa umelala nyumbani! Ukipamba vizuri kwa kuweka README inayoeleza swali la biashara, picha mbili za chati zako safi, na mapendekezo ya biashara, kila mtu atakayeitembelea atajua huyu mchambuzi ni makini. Pili, ifikirie AI kama kikokotoo cha kisasa: mhasibu hawezi kuamini jibu la kikokotoo bila kuangalia kama alibonyeza namba sahihi! Vivyo hivyo, usiwahi kuweka taarifa za siri za wateja kwenye AI ya bure, na kila mara jaribu code ya AI kwenye data yako halisi. Na mwisho kwenye Interview, ukipewa tatizo la biashara usikimbilie kusema "nitatumia Python!" — anza kwa kusema: "Kabla sijaanza uchambuzi, ningependa kufafanua kama metric hii inajumuisha marejesho au la." Swali hilo moja linamthibitishia mwajiri kuwa wewe ni Data Analyst wa kiwango cha juu!',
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
        label: '1. Git & GitHub Portfolio README',
        hint: 'Muundo wa folda safi, commits na README yenye matokeo',
        audio: 'audio/cues/career-0.mp3',
        speech:
          'Somo hili la kumi na tatu ndilo daraja la mwisho kati ya mwanafunzi wa darasani na mtaalamu anayelipwa vizuri sokoni! Angalia kwanza upande wa kushoto: Git na GitHub Portfolio README. Mwajiri akifungua GitHub yako hapendi kuona mafaili yaliyorundikwa ovyo bila maelezo. Tumia amri za git add, git commit na git push kuhifadhi kazi zako, weka folda safi nne, na andika README yenye sehemu nne: Swali la Biashara, Zana zilizotumika, Picha mbili za matokeo ya chati juu kabisa, na Mapendekezo yako ya biashara!'
      },
      {
        startPct: 36,
        endPct: 68,
        targetId: 'career-ai',
        label: '2. Matumizi Salama ya AI',
        hint: 'Hakikisha data privacy na thibitisha kila output',
        audio: 'audio/cues/career-1.mp3',
        speech:
          'Upande wa kulia ni Sheria za Kutumia AI Kwa Busara katika karne hii. Ruhusa ni kutumia AI kukusaidia kuandika rasimu ya SQL au Pandas, kutafsiri error messages, au kupanga muundo wa ripoti. Lakini ni MARUFUKU kabisa kuweka majina, namba za simu au siri za kampuni kwenye AI ya bure, na usiwahi kukubali query ya AI bila kuihakiki wewe mwenyewe kwenye data halisi — AI ni msaidizi tu, wewe ndiye Data Analyst!'
      },
      {
        startPct: 68,
        endPct: 100,
        targetId: 'career-interview',
        label: '3. Siri za Kufaulu Interview (STAR + SAFARI)',
        hint: 'Uliza maswali ya muktadha, taja ukaguzi & pendekezo la pesa',
        audio: 'audio/cues/career-2.mp3',
        speech:
          'Na hapa chini ni Formula ya Kufaulu Interview na Take-Home Case! Waajiri wanaangalia zaidi jinsi unavyofikiri kuliko kukariri syntax. Ukipewa tatizo la biashara kwenye usaili, pitia hatua nne: kwanza fafanua swali na mipaka ya metric; pili taja vipimo na ukaguzi wa ubora wa data; tatu eleza sababu za mabadiliko kwa makundi yaani segmentation; na nne malizia na pendekezo linalookoa gharama au kuongeza mapato!'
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
    mainSpeech: '',
    simpleSpeech:
      'Rafiki yangu, usisubiri mpaka ujue kila kitu duniani ndipo uanze kufanya mradi! Huo ndio mtego unaowachelewesha vijana wengi. Ukimaliza kujifunza Excel wiki hii, tengeneza ripoti moja fupi ya mauzo ya duka la mtaani au ya matumizi yako ya M-Pesa ya mwezi mzima, safisha majina, weka chati tatu safi, na uandike sentensi tano za hitimisho — hicho tayari ni kitu halisi cha kuwaonyesha waajiri kwenye GitHub au LinkedIn! Na ukijaribu kumfundisha rafiki yako dakika ishirini ulichojifunza leo kwa kutumia ratiba ya saa mbili ya ubaoni, utashangaa jinsi maarifa haya yatakavyokaa kichwani mwako milele!',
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
        hint: 'Excel, SQL, Takwimu na SAFARI Dashboard ya mwisho',
        audio: 'audio/cues/miradi-0.mp3',
        speech:
          'Hongera sana kufika somo la kumi na nne — somo letu la mwisho la kozi hii! Kumbuka: mradi mmoja uliokamilika vizuri una thamani kubwa kuliko vyeti vitano ukutani! Juu tuna miradi minne ya kuanzia. Mradi wa kwanza ni Excel wa mauzo ya duka dogo na Pivot Table; mradi wa pili ni SQL ukiandika query kumi kwenye data ya afya au elimu; mradi wa tatu ni Takwimu ukilinganisha vikundi viwili pamoja na assumptions na Effect Size; na mradi wa nne ni SAFARI nzima kwenye dashboard ya Power BI yenye Executive Summary.'
      },
      {
        startPct: 45,
        endPct: 70,
        targetId: 'proj-sources',
        label: 'Vyanzo vya Data za Umma',
        hint: 'NBS Tanzania, World Bank, Our World in Data, Kaggle',
        audio: 'audio/cues/miradi-1.mp3',
        speech:
          'Usihangaike wapi utapata data halisi za kufanyia mazoezi! Angalia kisanduku hiki cha njano: unaweza kupakua data safi na za bure kutoka Ofisi ya Taifa ya Takwimu Tanzania NBS, Benki ya Dunia yaani World Bank Open Data, Our World in Data, pamoja na Kaggle Datasets — ukihakikisha tu leseni inaruhusu matumizi.'
      },
      {
        startPct: 70,
        endPct: 100,
        targetId: 'proj-session',
        label: 'Mpango wa Kikao cha Saa 2 (Dakika 120)',
        hint: 'Onyesha → Fanya Pamoja → Afanye Mwenyewe → Afundishe Tena',
        audio: 'audio/cues/miradi-2.mp3',
        speech:
          'Na chini kabisa ni ratiba ya Kikao cha Saa Mbili kama nawe unamfundisha mwenzako leo: dakika kumi picha kubwa, dakika ishirini SAFARI na mfano, dakika thelathini mnafanya pamoja, dakika thelathini anafanya mwenyewe, dakika ishirini anakufundisha tena bila kuangalia, na dakika kumi kazi ya nyumbani! Pia pakua notes zako za PowerPoint juu kulia na tumia Mshauri wa SAFARI na Ramani Yako Binafsi. Asante sana kwa kuwa mwanafunzi bora!'
      }
    ]
  }
];
