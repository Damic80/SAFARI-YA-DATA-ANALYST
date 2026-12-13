import PptxGenJS from 'pptxgenjs';

const TOTAL_PAGES = 20;

const COLORS = {
  bg: 'F4F7F7',
  surface: 'FFFFFF',
  ink: '0F242B',
  muted: '4B626A',
  teal: '0A6B63',
  tealSoft: 'D9EFEB',
  blue: '225EA8',
  blueSoft: 'DCE9F8',
  gold: 'B47400',
  goldSoft: 'FBECC7',
  coral: 'C43F36',
  coralSoft: 'FCE3E0',
  line: 'CBD9DD'
};

function addSlideHeader(
  slide: PptxGenJS.Slide,
  kicker: string,
  title: string,
  slideNum: number
) {
  slide.background = { color: COLORS.bg };
  slide.addShape('rect', {
    x: 0,
    y: 0,
    w: 13.33,
    h: 0.12,
    fill: { color: COLORS.teal }
  });

  slide.addText(kicker, {
    x: 0.6,
    y: 0.22,
    w: 10.5,
    h: 0.28,
    fontSize: 10.5,
    bold: true,
    color: COLORS.teal,
    fontFace: 'Segoe UI'
  });

  slide.addText(title, {
    x: 0.6,
    y: 0.48,
    w: 12.13,
    h: 0.54,
    fontSize: 20,
    bold: true,
    color: COLORS.ink,
    fontFace: 'Segoe UI',
    fit: 'shrink'
  });

  slide.addShape('line', {
    x: 0.6,
    y: 1.08,
    w: 12.13,
    h: 0,
    line: { color: COLORS.line, width: 1.5 }
  });

  slide.addText(
    'Safari ya Data Analyst · Mr. Michael Jibulika (UDOM / DAMIC Global Services)',
    {
      x: 0.6,
      y: 7.12,
      w: 10.0,
      h: 0.25,
      fontSize: 9,
      color: COLORS.muted,
      fontFace: 'Segoe UI'
    }
  );
  slide.addText(`Ukurasa ${slideNum} / ${TOTAL_PAGES}`, {
    x: 10.9,
    y: 7.12,
    w: 1.83,
    h: 0.25,
    align: 'right',
    fontSize: 9,
    bold: true,
    color: COLORS.muted,
    fontFace: 'Segoe UI'
  });
}

function addCard(
  slide: PptxGenJS.Slide,
  x: number,
  y: number,
  w: number,
  h: number,
  heading: string,
  bodyLines: string[],
  fillColor: string = COLORS.surface,
  borderColor: string = COLORS.ink,
  headingColor: string = COLORS.ink,
  bodyFontSize: number = 10.5
) {
  slide.addShape('roundRect', {
    x,
    y,
    w,
    h,
    rectRadius: 0.08,
    fill: { color: fillColor },
    line: { color: borderColor, width: 1.5 }
  });

  slide.addText(heading, {
    x: x + 0.16,
    y: y + 0.1,
    w: w - 0.32,
    h: 0.36,
    fontSize: 12.5,
    bold: true,
    color: headingColor,
    fontFace: 'Segoe UI',
    fit: 'shrink'
  });

  const textRuns = bodyLines.map((line) => ({
    text: `• ${line}`,
    options: {
      fontSize: bodyFontSize,
      color: COLORS.ink,
      breakLine: true,
      paraSpaceAfter: 4
    }
  }));

  slide.addText(textRuns, {
    x: x + 0.16,
    y: y + 0.46,
    w: w - 0.32,
    h: h - 0.56,
    valign: 'top',
    fontFace: 'Segoe UI',
    fit: 'shrink'
  });
}

export async function exportSafariNotesPptx(studentName?: string): Promise<void> {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.author = 'Mr. Michael Jibulika — DAMIC Global Services';
  pptx.title = 'Safari ya Data Analyst — Mwongozo Kamili wa Notes';
  pptx.subject = 'Data Analysis Complete Visual Guide (Kiswahili)';

  let page = 0;
  const nextPage = () => {
    page += 1;
    return page;
  };

  // UKURASA 1: Cover
  {
    const p = nextPage();
    const s = pptx.addSlide();
    s.background = { color: COLORS.ink };
    s.addShape('rect', { x: 0, y: 0, w: 0.35, h: 7.5, fill: { color: COLORS.teal } });
    s.addText('MWONGOZO KAMILI WA DATA ANALYSIS', {
      x: 0.9,
      y: 1.05,
      w: 11.2,
      h: 0.4,
      fontSize: 13,
      bold: true,
      color: COLORS.goldSoft,
      fontFace: 'Segoe UI'
    });
    s.addText('Safari ya Data Analyst', {
      x: 0.9,
      y: 1.55,
      w: 11.4,
      h: 1.1,
      fontSize: 44,
      bold: true,
      color: COLORS.surface,
      fontFace: 'Segoe UI'
    });
    s.addText(
      'Kuanzia Mwanzo Hadi Kiwango cha Kimataifa: Nguzo 7 (S-T-D-O-H-F-M), Mzunguko wa SAFARI, Ngazi ya Wiki 12, Mti wa Statistical Tests, EDA & A/B Testing, Excel, SQL, Power BI, Python, Portfolio na Mshauri wa SAFARI.',
      {
        x: 0.9,
        y: 2.75,
        w: 11.2,
        h: 1.1,
        fontSize: 16,
        color: COLORS.tealSoft,
        fontFace: 'Segoe UI',
        fit: 'shrink'
      }
    );

    s.addShape('roundRect', {
      x: 0.9,
      y: 4.25,
      w: 11.4,
      h: 2.25,
      rectRadius: 0.1,
      fill: { color: '172B34' },
      line: { color: COLORS.teal, width: 1.5 }
    });
    s.addText('Mwandaaji & Mwalimu: Mr. Michael Jibulika', {
      x: 1.2,
      y: 4.48,
      w: 10.6,
      h: 0.4,
      fontSize: 18,
      bold: true,
      color: COLORS.surface,
      fontFace: 'Segoe UI'
    });
    s.addText(
      `BSc. in Mathematics & Statistics — Chuo Kikuu cha Dodoma (UDOM)\nMwanzilishi: DAMIC Global Services (Data. Statistics. Insight.)\nSimu / WhatsApp: +255774303294   |   Barua pepe: jibulikamichael@gmail.com${
        studentName ? `\nNakala Maalum ya Mwanafunzi: ${studentName}` : ''
      }`,
      {
        x: 1.2,
        y: 4.95,
        w: 10.6,
        h: 1.35,
        fontSize: 13,
        color: COLORS.tealSoft,
        fontFace: 'Segoe UI',
        fit: 'shrink'
      }
    );
    s.addText(`Ukurasa ${p} / ${TOTAL_PAGES}`, {
      x: 10.9,
      y: 7.12,
      w: 1.83,
      h: 0.25,
      align: 'right',
      fontSize: 9,
      bold: true,
      color: COLORS.tealSoft,
      fontFace: 'Segoe UI'
    });
  }

  // UKURASA 2: Somo 1 — Picha Kubwa
  {
    const s = pptx.addSlide();
    addSlideHeader(
      s,
      'SOMO LA 1 · PICHA KUBWA',
      'Nguzo 7 za Data Analyst (Coding ni Zana Tu)',
      nextPage()
    );
    addCard(
      s,
      0.6,
      1.3,
      3.85,
      2.6,
      'Kufikiri (Kijani · S-T-D)',
      [
        '1. Kuuliza swali sahihi (Problem framing).',
        '2. Fikra za takwimu (Statistical thinking).',
        '3. Kuelewa data (Data literacy & ubora).'
      ],
      COLORS.tealSoft,
      COLORS.teal,
      COLORS.teal
    );

    addCard(
      s,
      4.75,
      1.3,
      3.85,
      2.6,
      'Kuwasilisha (Buluu · O-H)',
      [
        '4. Kuona & kuchora chati (Visualization).',
        '5. Kusimulia hadithi (Storytelling).',
        'Kichwa cha chati kiseme matokeo moja kwa moja.'
      ],
      COLORS.blueSoft,
      COLORS.blue,
      COLORS.blue
    );

    addCard(
      s,
      8.9,
      1.3,
      3.83,
      2.6,
      'Muktadha & Maadili (Njano · F-M)',
      [
        '6. Kujua fani / biashara (Domain knowledge).',
        '7. Maadili & nidhamu (Ethics, documentation).',
        'Kazi inayoweza kurudiwa na mtu mwingine.'
      ],
      COLORS.goldSoft,
      COLORS.gold,
      COLORS.gold
    );

    addCard(
      s,
      0.6,
      4.12,
      5.9,
      2.75,
      'Dhana Potofu vs Ukweli',
      [
        'Potofu: "Nijifunze Python kwanza, kisha nitakuwa analyst."',
        'Ukweli: Kampuni zinalipa kwa majibu sahihi ya biashara, si mistari ya code.',
        'Mtu anayejua kuuliza swali na Excel tu ni bora kuliko mwandishi wa code anayechagua test mbaya.'
      ],
      COLORS.coralSoft,
      COLORS.coral,
      COLORS.coral
    );

    addCard(
      s,
      6.8,
      4.12,
      5.93,
      2.75,
      'Kanuni ya Dhahabu: Zana ni Gari, Nguzo ni Dereva',
      [
        'Zana kuu: Excel · SQL · Power BI / Tableau · Python · Git.',
        'Jifunze nguzo na zana pamoja, ujuzi mmoja kwa wakati.',
        'Kifupi cha kukumbuka nguzo zote 7: S-T-D-O-H-F-M.'
      ],
      COLORS.surface,
      COLORS.ink,
      COLORS.ink
    );
  }

  // UKURASA 3: Somo 2A — Mzunguko wa SAFARI
  {
    const s = pptx.addSlide();
    addSlideHeader(
      s,
      'SOMO LA 2A · MZUNGUKO WA SAFARI',
      'SAFARI: Hatua 6 za Kila Uchambuzi + Mitego 6 & Zao Lake',
      nextPage()
    );
    const items = [
      {
        l: 'S · Swali (Frame)',
        d: [
          'Andika swali moja wazi + uamuzi',
          'Weka H₀, H₁ na α kabla ya data',
          'Zao: Ukurasa 1 wa mpango (SAP)',
          'Mtego: Kuanza bila swali'
        ],
        c: COLORS.tealSoft,
        b: COLORS.teal
      },
      {
        l: 'A · Angalia Data (Audit)',
        d: [
          'Shape, columns, types & data dictionary',
          'Lingana na chanzo & hesabu missing',
          'Zao: Ripoti fupi ya ubora wa awali',
          'Mtego: Kuamini data bila kukagua'
        ],
        c: COLORS.blueSoft,
        b: COLORS.blue
      },
      {
        l: 'F · Fanya Usafi (Clean)',
        d: [
          'Duplicates, tarehe ISO, text & units',
          'Chunguza outliers kabla ya kufuta',
          'Zao: Data safi (kando) + Cleaning Log',
          'Mtego: Kufuta outlier halisi au raw file'
        ],
        c: COLORS.goldSoft,
        b: COLORS.gold
      },
      {
        l: 'A · Analiza (Analyze)',
        d: [
          'Fanya EDA + kagua assumptions',
          'Ripoti statistic, df, p, effect size & CI',
          'Zao: Majibu ya takwimu yaliyokamilika',
          'Mtego: Kuchagua test isiyo sahihi'
        ],
        c: COLORS.tealSoft,
        b: COLORS.teal
      },
      {
        l: 'R · Rudia & Hakiki (Verify)',
        d: [
          'Sensitivity analysis + njia ya pili',
          'Endesha code upya kutoka raw hadi mwisho',
          'Zao: Orodha ya ukaguzi uliofaulu',
          'Mtego: Kutorudia code / data leakage'
        ],
        c: COLORS.blueSoft,
        b: COLORS.blue
      },
      {
        l: 'I · Isimulie (Communicate)',
        d: [
          'Executive summary + chati safi',
          'Taja limitations wazi & pendekezo',
          'Zao: Ripoti/Dashboard ya sekunde 30',
          'Mtego: Kudai causation bila jaribio'
        ],
        c: COLORS.goldSoft,
        b: COLORS.gold
      }
    ];
    items.forEach((it, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      addCard(s, 0.6 + col * 4.1, 1.3 + row * 2.8, 3.9, 2.6, it.l, it.d, it.c, it.b, it.b, 10);
    });
  }

  // UKURASA 4: Somo 2B — Mfano Halisi wa Usafi wa Data (Kariakoo / Dodoma)
  {
    const s = pptx.addSlide();
    addSlideHeader(
      s,
      'SOMO LA 2B · MFANO HALISI WA HATUA F',
      'Daftari la Mauzo Kariakoo / Dodoma: Data Chafu vs Data Safi + Cleaning Log',
      nextPage()
    );

    addCard(
      s,
      0.6,
      1.3,
      5.9,
      3.55,
      'Data Chafu (Raw Data — Usifute Faili Hili!)',
      [
        'Mstari 1: 12/05/26 | "mchele " (herufi ndogo + nafasi) | 2,000 TZS (bei ndogo ya kutiliwa shaka).',
        'Mstari 2: 12/05/26 | "mchele " | 2,000 TZS (DUPLICATE — muamala umeingizwa mara mbili).',
        'Mstari 3: 13-May (muundo tofauti wa tarehe) | Mahindi | NULL (kiasi kimekosekana).'
      ],
      COLORS.coralSoft,
      COLORS.coral,
      COLORS.coral
    );

    addCard(
      s,
      6.8,
      1.3,
      5.93,
      3.55,
      'Data Safi (Clean Data — Nakala Mpya ya Uchambuzi)',
      [
        'Mstari 1: 2026-05-12 (ISO format) | Mchele | 20,000 TZS (imehakikiwa kutoka risiti halisi).',
        'Mstari 2 (duplicate imeondolewa kwa kumbukumbu iliyoandikwa).',
        'Mstari 3: 2026-05-13 | Mahindi | 18,500 TZS (imehakikiwa na karani wa duka).'
      ],
      COLORS.tealSoft,
      COLORS.teal,
      COLORS.teal
    );

    addCard(
      s,
      0.6,
      5.08,
      12.13,
      1.8,
      'Cleaning Log (Kumbukumbu ya Mabadiliko ya Kitaalamu)',
      [
        '1. Tarehe zote zimesanifishwa kwenda YYYY-MM-DD (ISO 8601) · 2. Majina yamesafishwa kwa TRIM/PROPER.',
        '3. Nakala 1 iliyojirudia imeondolewa baada ya kuthibitisha namba ya risiti · 4. Kiasi cha Mchele (20,000) na Mahindi (18,500) vimethibitishwa chanzo.',
        'Kanuni: Kamwe usihariri raw file — mabadiliko yote yawe kwenye nakala safi na yarekodiwe.'
      ],
      COLORS.surface,
      COLORS.ink,
      COLORS.ink
    );
  }

  // UKURASA 5: Somo 3 — Ngazi ya Wiki 12
  {
    const s = pptx.addSlide();
    addSlideHeader(
      s,
      'SOMO LA 3 · RATIBA YA WIKI 12',
      'Ngazi ya Wiki 12 (Data With Baraa Style) & Mbinu 5 za Kukumbuka',
      nextPage()
    );
    addCard(
      s,
      0.6,
      1.3,
      7.6,
      5.55,
      'Ratiba ya Wiki 12 (Hatua 1 Kila Wiki 2)',
      [
        'Wiki 1–2 (Misingi): Aina za data, swali la biashara, mean/median/SD, fikra ya uchambuzi.',
        'Wiki 3–4 (Excel): Usafi wa data, TRIM/CLEAN/PROPER, XLOOKUP, SUMIFS, Pivot Tables, chati.',
        'Wiki 5–6 (SQL): SELECT, WHERE, JOINs (INNER/LEFT), GROUP BY, HAVING, CTEs & Window Functions.',
        'Wiki 7–8 (Takwimu): Hypothesis tests, Shapiro-Wilk, Levene, CI, Effect size, Mti wa Test.',
        'Wiki 9–10 (BI & Viz): Power BI / Tableau, Power Query (ETL), Star Schema, DAX, hadithi.',
        'Wiki 11–12 (Mradi Kamili): SAFARI nzima, ripoti, GitHub portfolio -> kisha Python & Pandas!'
      ],
      COLORS.surface,
      COLORS.ink,
      COLORS.teal
    );

    addCard(
      s,
      8.45,
      1.3,
      4.28,
      5.55,
      'Mbinu 5 za Kukumbuka Kila Kitu',
      [
        '1. Chora kwa Mkono: Chora ramani na SAFARI daftarini bila kuangalia.',
        '2. Kifupi (Acronym): SAFARI & S-T-D-O-H-F-M.',
        '3. Fundisha Tena (Feynman): Eleza kwa rafiki au sauti yako kwa dakika 5.',
        '4. Rudia kwa Vipindi: Siku 1, 3, 7, 14 (dakika 30 kila siku).',
        '5. Jenga Mradi Halisi: Kosa unalolirekebisha mwenyewe linabaki akilini milele.'
      ],
      COLORS.goldSoft,
      COLORS.gold,
      COLORS.gold
    );
  }

  // UKURASA 6: Somo 4 — Nguzo 1 (Swali & KPI Dictionary)
  {
    const s = pptx.addSlide();
    addSlideHeader(
      s,
      'SOMO LA 4 · NGUZO YA 1 (S)',
      'Kuuliza Swali Sahihi: Funeli ya Biashara, SMART & KPI Dictionary',
      nextPage()
    );
    addCard(
      s,
      0.6,
      1.3,
      7.4,
      5.55,
      'Funeli ya Kuchuja Tatizo Hadi Uamuzi (Ngazi 1 -> 4)',
      [
        'Ngazi 1 · Tatizo la Biashara: "Mauzo yanashuka na hatujui kwa nini." (Halipimiki bado).',
        'Ngazi 2 · Swali la Data (SMART): "Wastani wa mauzo ya wiki Dodoma ulishuka kiasi gani kati ya Q2 na Q3?"',
        'Ngazi 3 · Metric & KPI Dictionary (Fasili Moja): Net Revenue = Bei × Idadi − Punguzo · Active Customer = Aliyenunua ndani ya siku ≤ 30.',
        'Ngazi 4 · Uamuzi wa Hatua: "Tuongeze matangazo Mkoa wa Dodoma au tubadilishe bei?"',
        'Kanuni: Kama huwezi kusema ni uamuzi gani utafuata ukipata jibu, rudi tengeneza swali upya!'
      ],
      COLORS.tealSoft,
      COLORS.teal,
      COLORS.teal
    );

    addCard(
      s,
      8.25,
      1.3,
      4.48,
      2.65,
      'Kanuni ya SMART',
      [
        'S — Specific (Mahususi: Mkoa, bidhaa)',
        'M — Measurable (Inapimika kwa namba)',
        'A — Achievable (Data ipo & inawezekana)',
        'R & T — Relevant & Time-bound (Q2 vs Q3)'
      ],
      COLORS.surface,
      COLORS.ink,
      COLORS.blue
    );

    addCard(
      s,
      8.25,
      4.15,
      4.48,
      2.7,
      'Makosa 3 ya Kuepuka (HARKing)',
      [
        'Kuanza uchambuzi bila swali wazi mezani.',
        'Metric yenye tafsiri mbili ("active customer" bila siku 30).',
        'Kubadilisha swali baada ya kuona data (HARKing).'
      ],
      COLORS.coralSoft,
      COLORS.coral,
      COLORS.coral
    );
  }

  // UKURASA 7: Somo 5 — Nguzo 2 (Takwimu)
  {
    const s = pptx.addSlide();
    addSlideHeader(
      s,
      'SOMO LA 5 · NGUZO YA 2 (T)',
      'Fikra za Takwimu: p-value, Effect Size, 95% CI & Mean vs Median',
      nextPage()
    );
    addCard(
      s,
      0.6,
      1.3,
      5.9,
      2.65,
      'Hypothesis Testing & p-value (Normal Curve)',
      [
        'H₀ (Null): Hakuna tofauti (mf. sarafu ya kawaida / hali ya sasa).',
        '95% ya matokeo ya kawaida yapo katikati (±1.96 SD).',
        'p-value < 0.05: Matokeo yako ni nadra sana kutokea kwa bahati pekee.'
      ],
      COLORS.tealSoft,
      COLORS.teal,
      COLORS.teal
    );

    addCard(
      s,
      6.8,
      1.3,
      5.93,
      2.65,
      'Effect Size & 95% Confidence Interval',
      [
        'p-value ndogo haimaanishi athari ni kubwa kivitendo!',
        'Daima ripoti Effect Size (Cohen\'s d, r, R²) + 95% CI (mf. +12% [CI: +5%..+19%]).',
        'Epuka p-hacking (kufanya tests nyingi bila kurekebisha α).'
      ],
      COLORS.blueSoft,
      COLORS.blue,
      COLORS.blue
    );

    addCard(
      s,
      0.6,
      4.18,
      12.13,
      2.68,
      'Mfano Halisi: Outlier Anavyovuta Mean vs Median (Mishahara ya TZS)',
      [
        'Wafanyakazi 5 wa kawaida: 500,000 · 550,000 · 600,000 · 650,000 · 700,000 -> Mean = 600,000 · Median = 600,000.',
        'Akiingia Bilionea 1 (50,000,000): Mean inaruka hadi TZS 8,833,333 (uongo!), wakati Median inabaki TZS 625,000 (ukweli!).',
        'Kanuni: Kagua histogram/boxplot kwanza kabla ya kuchagua Mean (data linganifu) au Median (data yenye skewness/outliers).'
      ],
      COLORS.goldSoft,
      COLORS.gold,
      COLORS.gold
    );
  }

  // UKURASA 8: Somo 6 — Nguzo 3 (Data Literacy & Bias)
  {
    const s = pptx.addSlide();
    addSlideHeader(
      s,
      'SOMO LA 6 · NGUZO YA 3 (D)',
      'Kuelewa Data: Ngazi 4, Missing Data, Bias & Data Dictionary',
      nextPage()
    );
    addCard(
      s,
      0.6,
      1.3,
      5.9,
      5.55,
      'Ngazi 4 za Kipimo (Measurement Scales)',
      [
        '1. Nominal (Majina tu: Mkoa, Jinsia, Namba ya jezi) -> Kuhesabu, Mode, Chi-square.',
        '2. Ordinal (Mpangilio: Elimu, Likert 1–5, Nafasi 1,2,3) -> Median, IQR, Mann-Whitney, Spearman.',
        '3. Interval (Pengo sawa, hakuna 0 halisi: Joto °C, Mwaka) -> Mean, SD, t-test, ANOVA (usigawanye 40°C = mara 2 ya 20°C!).',
        '4. Ratio (Ina 0 halisi: Kipato TZS, Umri, Idadi ya magoli, Mauzo) -> Uwiano na hesabu zote.'
      ],
      COLORS.surface,
      COLORS.ink,
      COLORS.teal
    );

    addCard(
      s,
      6.8,
      1.3,
      5.93,
      2.65,
      'Missing Data (MCAR · MAR · MNAR)',
      [
        'MCAR: Imepotea kwa bahati nasibu kabisa.',
        'MAR: Inategemea variable nyingine iliyorekodiwa (mf. umri).',
        'MNAR: Imefichwa makusudi (mf. matajiri kuficha kipato).'
      ],
      COLORS.blueSoft,
      COLORS.blue,
      COLORS.blue
    );

    addCard(
      s,
      6.8,
      4.18,
      5.93,
      2.68,
      'Sampling/Survivorship Bias & Data Dictionary',
      [
        'Selection/Survivorship Bias: Ukihoji wateja waliopo dukani au biashara hai pekee, unapoteza sababu za walioshindwa!',
        'Data Dictionary & Outliers: Andika unit (TZS, kg) na chunguza outliers (IQR/Z-score) kabla ya kufuta.'
      ],
      COLORS.coralSoft,
      COLORS.coral,
      COLORS.coral
    );
  }

  // UKURASA 9: Somo 7 — Nguzo 4 (Visualization)
  {
    const s = pptx.addSlide();
    addSlideHeader(
      s,
      'SOMO LA 7 · NGUZO YA 4 (O)',
      'Kuona na Kuchora: Chati Sahihi kwa Swali Sahihi (Baraa Standard)',
      nextPage()
    );
    addCard(
      s,
      0.6,
      1.3,
      5.9,
      5.55,
      'Chati 4 za Msingi na Maswali Yake',
      [
        'Kipi ni kikubwa? -> Bar Chart (iliyopangwa kutoka kubwa kwenda ndogo, ianze 0).',
        'Imebadilikaje kwa muda? -> Line Chart (weka alama kwenye mwisho / peak).',
        'Vitu viwili vinahusiana? -> Scatter Plot + trend line (ona mwelekeo na outliers).',
        'Imetawanyikaje? -> Histogram / Boxplot (ona mkia/skewness na pointi halisi).'
      ],
      COLORS.blueSoft,
      COLORS.blue,
      COLORS.blue
    );

    addCard(
      s,
      6.8,
      1.3,
      5.93,
      5.55,
      'Chati Mbaya vs Chati Bora (Baraa Standard)',
      [
        'EPUKA: Pie chart yenye vipande vingi (>3), chati za 3D zinazopotosha, kukata axis ya bar chart isianze sifuri, rangi za rainbow.',
        'FANYA: Kichwa cha chati kiseme matokeo moja kwa moja ("Mauzo yalishuka 18% baada ya Machi").',
        'Tumia rangi moja ya kuvuta jicho (Focal Color) kwa jambo kuu + kijivu hafifu kwa mengine.',
        'Tumia rangi salama kwa wasioona rangi (colorblind-safe) na ongeza chanzo/tarehe (footnote).'
      ],
      COLORS.tealSoft,
      COLORS.teal,
      COLORS.teal
    );
  }

  // UKURASA 10: Somo 8 — Nguzo 5, 6 & 7 (Hadithi, Fani & Maadili)
  {
    const s = pptx.addSlide();
    addSlideHeader(
      s,
      'SOMO LA 8 · NGUZO YA 5, 6 & 7 (H-F-M)',
      'Kusimulia Hadithi, Sekta 6 & KPIs, na Maadili ya Kazi',
      nextPage()
    );
    addCard(
      s,
      0.6,
      1.3,
      3.85,
      5.55,
      '5. Kusimulia Hadithi (Mkunjo 4)',
      [
        'Anza na Executive Summary (ukurasa 1, sekunde 30).',
        '1. Muktadha: Tulikuwa wapi?',
        '2. Tatizo: Nini kilibadilika?',
        '3. Ugunduzi: Data inasema nini?',
        '4. Pendekezo: Tufanye nini sasa + athari yake?'
      ],
      COLORS.blueSoft,
      COLORS.blue,
      COLORS.blue
    );

    addCard(
      s,
      4.75,
      1.3,
      3.85,
      5.55,
      '6. Kujua Fani (Sekta 6 & KPIs)',
      [
        'Biashara: Gross Margin %, Churn/Repeat Rate, Stock Turnover.',
        'Afya: Patient Wait Time, Bed Occupancy %, Readmission.',
        'Kilimo & Fedha: Mavuno/ekari, Default Rate (mikopo).',
        'Usafiri & Utalii: On-time Delivery, Booking Occupancy.',
        'Jifunze misamiati 20 ya sekta yako mapema.'
      ],
      COLORS.goldSoft,
      COLORS.gold,
      COLORS.gold
    );

    addCard(
      s,
      8.9,
      1.3,
      3.83,
      5.55,
      '7. Maadili & Nidhamu (Folda 4)',
      [
        'raw/ (Funga! Usihariri kamwe).',
        'code/ (SQL, Excel notes, Python scripts).',
        'clean/ (Data iliyosafishwa + Cleaning Log).',
        'outputs/ (Chati, Dashboard & Ripoti).',
        'Linda faragha (anonymization) na usifiche matokeo mabaya.'
      ],
      COLORS.tealSoft,
      COLORS.teal,
      COLORS.teal
    );
  }

  // UKURASA 11: Somo 9 — Mti wa Statistical Tests
  {
    const s = pptx.addSlide();
    addSlideHeader(
      s,
      'SOMO LA 9 · MTI WA UAMUZI',
      'Kuchagua Statistical Test Sahihi Bila Kukosea + Kanuni 3 za Ukaguzi',
      nextPage()
    );
    const rows: PptxGenJS.TableRow[] = [
      [
        { text: 'Lengo Lako', options: { bold: true, fill: { color: COLORS.ink }, color: COLORS.surface } },
        { text: 'Hali / Aina ya Data', options: { bold: true, fill: { color: COLORS.ink }, color: COLORS.surface } },
        { text: 'Parametric (Normal)', options: { bold: true, fill: { color: COLORS.ink }, color: COLORS.surface } },
        { text: 'Non-Parametric / Mbadala', options: { bold: true, fill: { color: COLORS.ink }, color: COLORS.surface } }
      ],
      [{ text: 'Linganisha Vikundi 2' }, { text: 'Vinajitegemea (Independent)' }, { text: "Welch's t-test" }, { text: 'Mann-Whitney U' }],
      [{ text: 'Linganisha Vikundi 2' }, { text: 'Watu walewale (Before/After)' }, { text: 'Paired t-test' }, { text: 'Wilcoxon Signed-Rank' }],
      [{ text: 'Linganisha Vikundi 3+' }, { text: 'Numeric outcome' }, { text: 'One-Way / Welch ANOVA' }, { text: 'Kruskal-Wallis + Dunn' }],
      [{ text: 'Linganisha Makundi' }, { text: 'Categorical × Categorical' }, { text: 'Chi-square (χ²)' }, { text: 'Fisher Exact Test' }],
      [{ text: 'Uhusiano wa Variables 2' }, { text: 'Numeric / Ordinal' }, { text: 'Pearson r' }, { text: 'Spearman ρ / Kendall τ' }],
      [{ text: 'Kutabiri Outcome' }, { text: 'Numeric / Yes-No / Counts' }, { text: 'Linear Regression' }, { text: 'Logistic (Yes/No) · Poisson' }]
    ];
    s.addTable(rows, {
      x: 0.6,
      y: 1.3,
      w: 12.13,
      fontSize: 10.5,
      border: { pt: 1, color: COLORS.line },
      fill: { color: COLORS.surface },
      rowH: 0.48
    });

    addCard(
      s,
      0.6,
      5.05,
      12.13,
      1.8,
      'Kanuni 3 za Ukaguzi Kabla ya Kutoa Ripoti',
      [
        '1. Assumptions: Kagua Shapiro-Wilk (normality), Levene\'s (variance equality), na Independence.',
        '2. Ripoti Kamili: Taja statistic, df, p-value, Effect size, 95% CI, na ukubwa wa sampuli (n).',
        '3. Tests Nyingi: Rekebisha α kwa Holm au Bonferroni; fanya Post-hoc (Tukey/Games-Howell/Dunn) baada ya ANOVA/Kruskal.'
      ],
      COLORS.coralSoft,
      COLORS.coral,
      COLORS.coral
    );
  }

  // UKURASA 12: Somo 10 — EDA, Mitego & A/B Testing
  {
    const s = pptx.addSlide();
    addSlideHeader(
      s,
      'SOMO LA 10 · EDA & MAJARIBIO',
      'EDA (Boxplot & Skewness), Correlation ≠ Causation & A/B Testing',
      nextPage()
    );
    addCard(
      s,
      0.6,
      1.3,
      3.85,
      5.55,
      '1. EDA & Boxplot (IQR)',
      [
        'Namba 5 za dhahabu: Min, Q1, Median, Q3, Max.',
        'IQR = Q3 − Q1 (50% ya data ya katikati).',
        'Outliers: > Q3 + 1.5×IQR au < Q1 − 1.5×IQR.',
        'Right-skewed: Mkia kulia -> Mean > Median.',
        'Left-skewed: Mkia kushoto -> Mean < Median.'
      ],
      COLORS.tealSoft,
      COLORS.teal,
      COLORS.teal
    );

    addCard(
      s,
      4.75,
      1.3,
      3.85,
      5.55,
      '2. Correlation ≠ Causation',
      [
        'Confounding Variable (Kigezo Siri): Msimu wa mvua huleta maembe na mbu wa malaria — si maembe yanayoleta malaria!',
        'Mfano 2: Joto la kiangazi hupandisha mauzo ya Ice Cream na matukio ya kuogelea.',
        'Simpson\'s Paradox: Mwenendo wa jumla unaweza kugeuka ukitenganisha makundi (mf. umri/mkoa).'
      ],
      COLORS.coralSoft,
      COLORS.coral,
      COLORS.coral
    );

    addCard(
      s,
      8.9,
      1.3,
      3.83,
      5.55,
      '3. A/B Testing ya Kitaalamu',
      [
        'Randomization: Gawa Control (A) na Treatment (B) kwa bahati nasibu 50/50.',
        'Sample Size & Power (80%): Kokotoa kabla ya kuanza; usikatize jaribio mapema (no peeking).',
        'Guardrail Metrics: Hakikisha mabadiliko hayaharibu faida, kasi, wala malalamiko ya wateja.'
      ],
      COLORS.blueSoft,
      COLORS.blue,
      COLORS.blue
    );
  }

  // UKURASA 13: Somo 11A — Excel Pro & SQL Execution Order
  {
    const s = pptx.addSlide();
    addSlideHeader(
      s,
      'SOMO LA 11A · ZANA KUU (1)',
      'Excel Pro (Fomula 4 za Dhahabu) & SQL Execution Order (1 → 6)',
      nextPage()
    );
    addCard(
      s,
      0.6,
      1.3,
      5.9,
      5.55,
      'Excel · Fomula 4 za Dhahabu',
      [
        '=TRIM(CLEAN(PROPER(A2))) -> Ondoa nafasi zisizohitajika na sanifisha herufi.',
        '=XLOOKUP(ID, Meza_ID, Meza_Bei, "Haipo") -> Unganisha majedwali bila hofu ya mpangilio wa safu.',
        '=SUMIFS(Mauzo, Mkoa, "Dodoma", Mwezi, "Mei") -> Jumlisha au COUNTIFS kwa masharti mengi.',
        'Pivot Tables + Slicers -> Muhtasari wa maelfu ya mistari ndani ya dakika 2 bila kuharibu raw data.'
      ],
      COLORS.tealSoft,
      COLORS.teal,
      COLORS.teal
    );

    addCard(
      s,
      6.8,
      1.3,
      5.93,
      5.55,
      'SQL · Mpangilio wa Utendaji (Execution Order 1 → 6)',
      [
        '1a. FROM mauzo m -> Chagua jedwali la kwanza.',
        '1b. JOIN wateja w ON m.wateja_id = w.id -> Unganisha jedwali la pili.',
        '2. WHERE m.tarehe >= \'2026-01-01\' -> Chuja rows mojamoja kabla ya kujumlisha.',
        '3. GROUP BY w.mkoa -> Panga katika makundi.',
        '4. HAVING SUM(m.kiasi) > 1000000 -> Chuja makundi baada ya SUM/COUNT.',
        '5. SELECT w.mkoa, SUM(m.kiasi) -> Chagua columns -> 6. ORDER BY DESC LIMIT 5.'
      ],
      COLORS.blueSoft,
      COLORS.blue,
      COLORS.blue
    );
  }

  // UKURASA 14: Somo 11B — SQL JOINs, Join Explosion, CTEs & Window Functions
  {
    const s = pptx.addSlide();
    addSlideHeader(
      s,
      'SOMO LA 11B · ZANA KUU (2)',
      'SQL JOINs (Venn & Join Explosion), CTEs (WITH) & Window Functions',
      nextPage()
    );
    addCard(
      s,
      0.6,
      1.3,
      5.9,
      5.55,
      'SQL JOINs (Wateja = A, Malipo = B) & Join Explosion',
      [
        'INNER JOIN: Waliopo kwenye A na B pekee (wateja waliolipa).',
        'LEFT JOIN: Wote wa A + mechi za B (muhimu kuona wateja ambao hawajalipa).',
        'RIGHT JOIN: Wote wa B + mechi za A · FULL JOIN: Kila kitu cha A na B.',
        'TAHADHARI (Join Explosion): Daima kagua COUNT(*) kabla na baada ya JOIN! Jedwali likiwa na mechi nyingi kwa ID moja linazidisha rows mara dufu.'
      ],
      COLORS.goldSoft,
      COLORS.gold,
      COLORS.gold
    );

    addCard(
      s,
      6.8,
      1.3,
      5.93,
      5.55,
      'SQL Pro · CTEs (WITH) & Window Functions',
      [
        'CTE (WITH): Gawanya query kubwa katika hatua safi zinazosomeka:',
        'WITH mauzo_mkoa AS (SELECT mkoa, SUM(tzs) AS jumla FROM mauzo GROUP BY mkoa)',
        'Window Functions hazifuti rows kama GROUP BY, bali huongeza cheo/jumla pembeni:',
        'ROW_NUMBER() / RANK() OVER (PARTITION BY mkoa ORDER BY jumla DESC) AS nafasi',
        'Pia tumia LAG() / LEAD() kukokotoa ukuaji wa mwezi kwa mwezi (MoM %).'
      ],
      COLORS.tealSoft,
      COLORS.teal,
      COLORS.teal
    );
  }

  // UKURASA 15: Somo 12 — Power BI & Python
  {
    const s = pptx.addSlide();
    addSlideHeader(
      s,
      'SOMO LA 12 · ZANA KUU (3)',
      'Power BI (ETL, Star Schema, DAX & Z-Pattern) pamoja na Python & Pandas',
      nextPage()
    );
    addCard(
      s,
      0.6,
      1.3,
      5.9,
      5.55,
      'Power Query (ETL), Star Schema, DAX & Z-Pattern',
      [
        'Power Query (ETL): Extract, Transform (badili data types, safisha text) na Load kabla ya kuunda dashboard.',
        'Star Schema: Fact Table katikati (Mauzo — namba na IDs) ikiungwa na Dimension Tables (Wateja, Bidhaa, Kalenda — 1-to-Many).',
        'DAX Filter Context: CALCULATE([Jumla Mauzo], DimMatawi[Mkoa]="Dodoma").',
        'Z-Pattern Wireframe: Juu = KPIs kubwa, Kati = Mwenendo (Line + Bar), Chini = Jedwali la maelezo + Filters.'
      ],
      COLORS.goldSoft,
      COLORS.gold,
      COLORS.gold
    );

    addCard(
      s,
      6.8,
      1.3,
      5.93,
      5.55,
      'Python & Pandas (Kazi Kubwa na Otomatiki)',
      [
        'import pandas as pd',
        'df = pd.read_csv("raw/mauzo.csv")',
        'df.info() · df.describe() · df.isna().sum()  # Kagua ubora',
        'df_clean = df.drop_duplicates().dropna(subset=["id"])',
        'df_clean.merge(wateja, on="wateja_id", how="left")',
        'df_clean.groupby("mkoa")["tzs"].agg(["count", "mean", "median"])'
      ],
      COLORS.tealSoft,
      COLORS.teal,
      COLORS.teal
    );
  }

  // UKURASA 16: Somo 13 — Git, AI & Interview Readiness
  {
    const s = pptx.addSlide();
    addSlideHeader(
      s,
      'SOMO LA 13 · UBORA WA KIMATAIFA',
      'Git & GitHub Portfolio, Sheria za AI & Siri za Kufaulu Interview',
      nextPage()
    );
    addCard(
      s,
      0.6,
      1.3,
      3.85,
      5.55,
      '1. Git & GitHub Portfolio',
      [
        'Mtiririko: Edit -> git add . -> git commit -m "elezo" -> git push.',
        'Muundo wa README bora: Swali la Biashara, Zana, Picha 2 za Chati, Ugunduzi Mkuu, Mapendekezo.',
        'Weka folda raw/, clean/, code/, outputs/ kwa uwazi wa kitaalamu.'
      ],
      COLORS.tealSoft,
      COLORS.teal,
      COLORS.teal
    );

    addCard(
      s,
      4.75,
      1.3,
      3.85,
      5.55,
      '2. Sheria za AI (ChatGPT/Copilot)',
      [
        'RUHUSA: Rasimu ya SQL/Pandas, kutafsiri errors, kupanga muundo wa README.',
        'MARUFUKU: Kupakia siri za wateja, simu, namba za benki au data binafsi kwenye AI ya bure.',
        'Daima kagua na ujaribu kila code ya AI kwenye data yako halisi kabla ya kuitumia.'
      ],
      COLORS.coralSoft,
      COLORS.coral,
      COLORS.coral
    );

    addCard(
      s,
      8.9,
      1.3,
      3.83,
      5.55,
      '3. Interview (STAR + SAFARI)',
      [
        '1. Uliza maswali ya kufafanua kwanza (KPI halisi & muda).',
        '2. Taja ukaguzi wa ubora (missing, duplicates, outliers, joins).',
        '3. Eleza sababu ya tatizo (segmentation by mkoa/bidhaa).',
        '4. Malizia kwa pendekezo la biashara (S-T-A-R: Situation, Task, Action, Result).'
      ],
      COLORS.goldSoft,
      COLORS.gold,
      COLORS.gold
    );
  }

  // UKURASA 17: Somo 14 — Miradi 4 & Vyanzo vya Data za Umma
  {
    const s = pptx.addSlide();
    addSlideHeader(
      s,
      'SOMO LA 14 · PORTFOLIO YA KAZI',
      'Miradi 4 ya Kuanzia + Vyanzo 4 vya Data za Umma za Kufanyia Mazoezi',
      nextPage()
    );
    addCard(
      s,
      0.6,
      1.3,
      5.9,
      2.35,
      'Mradi 1 (Excel) · Mauzo ya Duka Dogo',
      [
        'Swali: Bidhaa ipi huleta faida kubwa zaidi kila mwezi?',
        'Toa: Data safi, Pivot Table + Slicer, chati 3, hitimisho la sentensi 5.'
      ],
      COLORS.blueSoft,
      COLORS.blue,
      COLORS.blue
    );

    addCard(
      s,
      6.8,
      1.3,
      5.93,
      2.35,
      'Mradi 2 (SQL) · Data ya Umma (Afya au Elimu)',
      [
        'Swali: Mkoa upi una changamoto zaidi na mwenendo wa miaka 5?',
        'Toa: Query 10 zenye maelezo, jedwali safi, chati 2.'
      ],
      COLORS.goldSoft,
      COLORS.gold,
      COLORS.gold
    );

    addCard(
      s,
      0.6,
      3.82,
      5.9,
      2.2,
      'Mradi 3 (Takwimu) · Linganisha Vikundi A vs B',
      [
        'Swali: Je, alama za kundi A na B zinatofautiana kitakwimu?',
        'Toa: Shapiro-Wilk, Levene, Test sahihi, Effect Size, 95% CI.'
      ],
      COLORS.tealSoft,
      COLORS.teal,
      COLORS.teal
    );

    addCard(
      s,
      6.8,
      3.82,
      5.93,
      2.2,
      'Mradi 4 (Capstone) · SAFARI Kamili Kwenye Power BI',
      [
        'Swali kamili la sekta yako kupitia hatua zote 6 za SAFARI.',
        'Toa: Cleaning log, Star Schema Dashboard, Executive Summary & GitHub README.'
      ],
      COLORS.coralSoft,
      COLORS.coral,
      COLORS.coral
    );

    addCard(
      s,
      0.6,
      6.16,
      12.13,
      0.85,
      'Vyanzo 4 vya Data Halisi za Bure:  NBS Tanzania (nbs.go.tz) · World Bank Open Data · Our World in Data · Kaggle Datasets',
      [],
      COLORS.surface,
      COLORS.ink,
      COLORS.ink
    );
  }

  // UKURASA 18: Mwongozo wa Mshauri wa SAFARI (Jedwali Kamili la Mradi)
  {
    const s = pptx.addSlide();
    addSlideHeader(
      s,
      'ZANA YA MSHAURI · MWONGOZO WA MRADI',
      'Mshauri wa SAFARI: Jiulize · Fanya · Epuka · Utoe Kila Hatua',
      nextPage()
    );
    const safariRows: PptxGenJS.TableRow[] = [
      [
        { text: 'Hatua', options: { bold: true, fill: { color: COLORS.ink }, color: COLORS.surface } },
        { text: 'Jiulize', options: { bold: true, fill: { color: COLORS.ink }, color: COLORS.surface } },
        { text: 'Fanya', options: { bold: true, fill: { color: COLORS.ink }, color: COLORS.surface } },
        { text: 'Epuka', options: { bold: true, fill: { color: COLORS.ink }, color: COLORS.surface } },
        { text: 'Utoe (Deliverable)', options: { bold: true, fill: { color: COLORS.ink }, color: COLORS.surface } }
      ],
      [
        { text: 'S · Swali', options: { bold: true, color: COLORS.teal } },
        { text: 'Uamuzi gani utategemea jibu? Metric halisi?' },
        { text: 'Andika swali 1, H₀/H₁, α na mpango (SAP).' },
        { text: 'Kuanza bila swali; kubadili swali baadaye.' },
        { text: 'Ukurasa 1: Swali, metrics, H₀/H₁ & SAP.' }
      ],
      [
        { text: 'A · Angalia', options: { bold: true, color: COLORS.blue } },
        { text: 'Chanzo ni nini? Units? Rows zinalingana?' },
        { text: 'Soma dictionary; kagua shape, types & missing.' },
        { text: 'Kuamini data tu; kuhariri raw file.' },
        { text: 'Muhtasari wa data: n, columns & dosari.' }
      ],
      [
        { text: 'F · Fanya Usafi', options: { bold: true, color: COLORS.gold } },
        { text: 'MCAR/MAR/MNAR? Outlier ni kosa au kweli?' },
        { text: 'Ondoa duplicates kwa sababu; sanifisha units.' },
        { text: 'Kufuta outlier halisi; mean imputation ovyo.' },
        { text: 'Data safi (kando) + Cleaning Log.' }
      ],
      [
        { text: 'A · Analiza', options: { bold: true, color: COLORS.teal } },
        { text: 'Aina gani? Vikundi vingapi? Assumptions?' },
        { text: 'EDA, kagua assumptions, tumia mti wa test.' },
        { text: 'Test isiyo sahihi; p-hacking.' },
        { text: 'Statistic, df, p, Effect Size, 95% CI, n.' }
      ],
      [
        { text: 'R · Rudia/Hakiki', options: { bold: true, color: COLORS.blue } },
        { text: 'Hitimisho linabaki bila outliers / test mbadala?' },
        { text: 'Sensitivity analysis; endesha upya toka raw.' },
        { text: 'Kutorudia code; data leakage.' },
        { text: 'Orodha ya ukaguzi & sensitivity results.' }
      ],
      [
        { text: 'I · Isimulie', options: { bold: true, color: COLORS.coral } },
        { text: 'Mkurugenzi ataelewa ndani ya sekunde 30?' },
        { text: 'Executive summary + chati safi + pendekezo.' },
        { text: 'Kudai causation ovyo; kuficha limitations.' },
        { text: 'Ripoti / Dashboard yenye pendekezo.' }
      ]
    ];
    s.addTable(safariRows, {
      x: 0.6,
      y: 1.25,
      w: 12.13,
      fontSize: 9.5,
      border: { pt: 1, color: COLORS.line },
      fill: { color: COLORS.surface },
      colW: [1.55, 2.7, 2.75, 2.65, 2.48],
      rowH: 0.78
    });
  }

  // UKURASA 19: Kikao cha Mwalimu (Dakika 120) + Ramani ya Kujipima Ujuzi
  {
    const s = pptx.addSlide();
    addSlideHeader(
      s,
      'KWA MWALIMU & MWANAFUNZI',
      'Mpango wa Kikao cha Saa 2 (Dakika 120) & Mazoezi ya Nguzo 7 (Ramani)',
      nextPage()
    );
    addCard(
      s,
      0.6,
      1.3,
      6.1,
      5.55,
      'Ratiba ya Kumfundisha Mwanafunzi (Dakika 120)',
      [
        'Dakika 0–10 · Picha Kubwa: Onyesha Nguzo 7 na SAFARI; achore daftari.',
        'Dakika 10–30 · SAFARI + Mfano: Pitia hatua 6 kwa mfano wa alama 20 + mitego.',
        'Dakika 30–60 · Fanya Pamoja: Mpe dataset yenye makosa (duplicate, 999); mfanye S, A, F pamoja.',
        'Dakika 60–90 · Anafanya Mwenyewe: Afanye A & I kwa mti wa test na ripoti ya sentensi 3.',
        'Dakika 90–110 · Anafundisha Tena: Aeleze SAFARI kwa maneno yake bila kuangalia.',
        'Dakika 110–120 · Kazi ya Nyumbani: Mradi 1 (Excel) + dakika 30 kila siku.'
      ],
      COLORS.surface,
      COLORS.ink,
      COLORS.teal,
      10
    );

    addCard(
      s,
      6.95,
      1.3,
      5.78,
      5.55,
      'Ramani ya Kujipima: Mazoezi 7 ya Kuanza Leo',
      [
        '1. Swali (S): Geuza matatizo 5 ya biashara kuwa maswali ya SMART yenye metric & muda.',
        '2. Takwimu (T): Jifunze p-value, CI na effect size, kisha tumia mti wa test kwa mifano 3.',
        '3. Data (D): Andika data dictionary na orodha ya dosari za ubora za dataset 1.',
        '4. Kuona (O): Chora upya chati 3 mbaya kwa kutumia Baraa Standard.',
        '5. Hadithi (H): Andika executive summary ya sentensi 3 kwa matokeo yoyote.',
        '6. Fani (F): Chagua sekta 1, andika KPIs 5 na fomula zake.',
        '7. Maadili (M): Panga folda raw/clean/code/outputs + cleaning log ya hatua 3.'
      ],
      COLORS.goldSoft,
      COLORS.gold,
      COLORS.gold,
      9.8
    );
  }

  // UKURASA 20: Hitimisho & Mawasiliano
  {
    const p = nextPage();
    const s = pptx.addSlide();
    s.background = { color: COLORS.ink };
    s.addShape('rect', { x: 0, y: 0, w: 0.35, h: 7.5, fill: { color: COLORS.teal } });
    s.addText('HONGERA KWA KUMALIZA MWONGOZO HUU!', {
      x: 0.9,
      y: 1.4,
      w: 11.5,
      h: 0.6,
      fontSize: 28,
      bold: true,
      color: COLORS.goldSoft,
      fontFace: 'Segoe UI'
    });
    s.addText(
      'Data. Statistics. Insight. — Kumbuka mzunguko wa SAFARI, jenga mradi mmoja kila hatua, hifadhi kwenye GitHub, na usisahau kufundisha wengine.',
      {
        x: 0.9,
        y: 2.2,
        w: 11.2,
        h: 0.9,
        fontSize: 16,
        color: COLORS.surface,
        fontFace: 'Segoe UI',
        fit: 'shrink'
      }
    );
    s.addShape('roundRect', {
      x: 0.9,
      y: 3.45,
      w: 11.5,
      h: 2.65,
      rectRadius: 0.1,
      fill: { color: '172B34' },
      line: { color: COLORS.teal, width: 1.5 }
    });
    s.addText(
      `DAMIC GLOBAL SERVICES\nMwandaaji & Mwalimu: Mr. Michael Jibulika\nTaaluma: BSc. in Mathematics & Statistics — Chuo Kikuu cha Dodoma (UDOM)\nSimu / WhatsApp: +255774303294\nBarua pepe: jibulikamichael@gmail.com${
        studentName ? `\nImetayarishwa maalum kwa mwanafunzi: ${studentName}` : ''
      }`,
      {
        x: 1.2,
        y: 3.72,
        w: 10.8,
        h: 2.1,
        fontSize: 14.5,
        color: COLORS.tealSoft,
        fontFace: 'Segoe UI',
        fit: 'shrink'
      }
    );
    s.addText(`Ukurasa ${p} / ${TOTAL_PAGES}`, {
      x: 10.9,
      y: 7.12,
      w: 1.83,
      h: 0.25,
      align: 'right',
      fontSize: 9,
      bold: true,
      color: COLORS.tealSoft,
      fontFace: 'Segoe UI'
    });
  }

  const safeName = studentName
    ? `_${studentName.replace(/[^a-zA-Z0-9_-]/g, '_')}`
    : '';
  await pptx.writeFile({
    fileName: `Safari_ya_Data_Analyst_Michael_Jibulika${safeName}.pptx`
  });
}
