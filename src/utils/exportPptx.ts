import PptxGenJS from 'pptxgenjs';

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
    y: 0.25,
    w: 10.5,
    h: 0.3,
    fontSize: 11,
    bold: true,
    color: COLORS.teal,
    fontFace: 'Segoe UI'
  });

  slide.addText(title, {
    x: 0.6,
    y: 0.52,
    w: 12.1,
    h: 0.55,
    fontSize: 22,
    bold: true,
    color: COLORS.ink,
    fontFace: 'Segoe UI'
  });

  slide.addShape('line', {
    x: 0.6,
    y: 1.12,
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
  slide.addText(`${slideNum}`, {
    x: 11.8,
    y: 7.12,
    w: 0.9,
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
  headingColor: string = COLORS.ink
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
    x: x + 0.18,
    y: y + 0.12,
    w: w - 0.36,
    h: 0.35,
    fontSize: 13,
    bold: true,
    color: headingColor,
    fontFace: 'Segoe UI'
  });

  const textRuns = bodyLines.map((line) => ({
    text: `• ${line}`,
    options: {
      fontSize: 11,
      color: COLORS.ink,
      breakLine: true,
      paraSpaceAfter: 4
    }
  }));

  slide.addText(textRuns, {
    x: x + 0.18,
    y: y + 0.48,
    w: w - 0.36,
    h: h - 0.6,
    valign: 'top',
    fontFace: 'Segoe UI'
  });
}

export async function exportSafariNotesPptx(studentName?: string): Promise<void> {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.author = 'Mr. Michael Jibulika — DAMIC Global Services';
  pptx.title = 'Safari ya Data Analyst — Mwongozo Kamili wa Notes';
  pptx.subject = 'Data Analysis Complete Visual Guide (Kiswahili)';

  // SLIDE 1: Cover
  {
    const s = pptx.addSlide();
    s.background = { color: COLORS.ink };
    s.addShape('rect', { x: 0, y: 0, w: 0.35, h: 7.5, fill: { color: COLORS.teal } });
    s.addText('MWONGOZO KAMILI WA DATA ANALYSIS', {
      x: 0.9,
      y: 1.15,
      w: 11.2,
      h: 0.4,
      fontSize: 13,
      bold: true,
      color: COLORS.goldSoft
    });
    s.addText('Safari ya Data Analyst', {
      x: 0.9,
      y: 1.65,
      w: 11.4,
      h: 1.1,
      fontSize: 44,
      bold: true,
      color: COLORS.surface
    });
    s.addText(
      'Kuanzia Mwanzo Hadi Kiwango cha Kimataifa: Nguzo 7, Mzunguko wa SAFARI, Ngazi ya Wiki 12, Mti wa Statistical Tests, Excel, SQL, Power BI, Python na Miradi Halisi.',
      {
        x: 0.9,
        y: 2.85,
        w: 10.8,
        h: 1.0,
        fontSize: 17,
        color: COLORS.tealSoft
      }
    );

    s.addShape('roundRect', {
      x: 0.9,
      y: 4.35,
      w: 11.4,
      h: 2.1,
      rectRadius: 0.1,
      fill: { color: '172B34' },
      line: { color: COLORS.teal, width: 1.5 }
    });
    s.addText('Mwandaaji & Mwalimu: Mr. Michael Jibulika', {
      x: 1.2,
      y: 4.58,
      w: 10.6,
      h: 0.4,
      fontSize: 18,
      bold: true,
      color: COLORS.surface
    });
    s.addText(
      `BSc. in Mathematics & Statistics — Chuo Kikuu cha Dodoma (UDOM)\nMwanzilishi: DAMIC Global Services (Data. Statistics. Insight.)\nSimu: +255774303294   |   Barua pepe: jibulikamichael@gmail.com${
        studentName ? `\nNakala Maalum ya Mwanafunzi: ${studentName}` : ''
      }`,
      {
        x: 1.2,
        y: 5.05,
        w: 10.6,
        h: 1.2,
        fontSize: 13,
        color: COLORS.tealSoft
      }
    );
  }

  // SLIDE 2: Picha Kubwa
  {
    const s = pptx.addSlide();
    addSlideHeader(s, 'SOMO LA 1 · PICHA KUBWA', 'Nguzo 7 za Data Analyst (Coding ni Zana Tu)', 2);
    addCard(s, 0.6, 1.35, 3.85, 2.5, 'Kufikiri (Kijani · S-T-D)', [
      '1. Kuuliza swali sahihi (Problem framing)',
      '2. Fikra za takwimu (Statistical thinking)',
      '3. Kuelewa data (Data literacy)'
    ], COLORS.tealSoft, COLORS.teal, COLORS.teal);

    addCard(s, 4.75, 1.35, 3.85, 2.5, 'Kuwasilisha (Buluu · O-H)', [
      '4. Kuona & kuchora chati (Visualization)',
      '5. Kusimulia hadithi (Storytelling)',
      'Kichwa cha chati kiseme matokeo moja kwa moja'
    ], COLORS.blueSoft, COLORS.blue, COLORS.blue);

    addCard(s, 8.9, 1.35, 3.83, 2.5, 'Muktadha & Maadili (Njano · F-M)', [
      '6. Kujua fani / biashara (Domain knowledge)',
      '7. Maadili & nidhamu (Ethics, documentation)',
      'Kazi inayoweza kurudiwa na mtu mwingine'
    ], COLORS.goldSoft, COLORS.gold, COLORS.gold);

    addCard(s, 0.6, 4.1, 5.9, 2.7, 'Dhana Potofu vs Ukweli', [
      'Potofu: "Nijifunze Python kwanza, kisha nitakuwa analyst."',
      'Ukweli: Kampuni zinalipa kwa majibu sahihi ya biashara, si mistari ya code.',
      'Mtu anayejua kuuliza swali na Excel tu ni bora kuliko mwandishi wa code anayechagua test mbaya.'
    ], COLORS.coralSoft, COLORS.coral, COLORS.coral);

    addCard(s, 6.8, 4.1, 5.93, 2.7, 'Kanuni ya Dhahabu: Zana ni Gari, Nguzo ni Dereva', [
      'Zana kuu: Excel · SQL · Power BI / Tableau · Python · Git',
      'Jifunze nguzo na zana pamoja, ujuzi mmoja kwa wakati.',
      'Kifupi cha kukumbuka nguzo: S-T-D-O-H-F-M.'
    ], COLORS.surface, COLORS.ink, COLORS.ink);
  }

  // SLIDE 3: SAFARI
  {
    const s = pptx.addSlide();
    addSlideHeader(s, 'SOMO LA 2 · MZUNGUKO WA SAFARI', 'SAFARI: Hatua 6 za Kila Uchambuzi + Mitego 6', 3);
    const items = [
      { l: 'S · Swali', d: ['Andika swali moja wazi', 'Tambua uamuzi & H₀/H₁', 'Mtego: Kuanza bila swali'], c: COLORS.tealSoft, b: COLORS.teal },
      { l: 'A · Angalia Data', d: ['Rows, columns & types', 'Soma data dictionary', 'Mtego: Kuamini data tu'], c: COLORS.blueSoft, b: COLORS.blue },
      { l: 'F · Fanya Usafi', d: ['Missing, duplicates, units', 'Chunguza outliers kwanza', 'Mtego: Kufuta outlier halisi'], c: COLORS.goldSoft, b: COLORS.gold },
      { l: 'A · Analiza', d: ['EDA + kagua assumptions', 'Ripoti p, effect size & CI', 'Mtego: Test isiyo sahihi'], c: COLORS.tealSoft, b: COLORS.teal },
      { l: 'R · Rudia & Hakiki', d: ['Sensitivity analysis', 'Endesha upya kutoka raw', 'Mtego: Kutorudia code'], c: COLORS.blueSoft, b: COLORS.blue },
      { l: 'I · Isimulie', d: ['Chati safi & pendekezo', 'Taja limitations wazi', 'Mtego: Kudai causation ovyo'], c: COLORS.goldSoft, b: COLORS.gold }
    ];
    items.forEach((it, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      addCard(s, 0.6 + col * 4.1, 1.35 + row * 2.8, 3.9, 2.55, it.l, it.d, it.c, it.b, it.b);
    });
  }

  // SLIDE 4: Ngazi 12
  {
    const s = pptx.addSlide();
    addSlideHeader(s, 'SOMO LA 3 · RATIBA YA WIKI 12', 'Ngazi ya Wiki 12 (Data With Baraa Style) & Mbinu 5 za Kukumbuka', 4);
    addCard(s, 0.6, 1.35, 7.6, 5.45, 'Ratiba ya Wiki 12 (Hatua 1 Kila Wiki 2)', [
      'Wiki 1–2 (Misingi): Aina za data, swali la biashara, mean/median/SD.',
      'Wiki 3–4 (Excel): Usafi wa data, TRIM/XLOOKUP, Pivot Tables, chati.',
      'Wiki 5–6 (SQL): SELECT, WHERE, JOINs, GROUP BY, HAVING, Window functions.',
      'Wiki 7–8 (Takwimu): Hypothesis tests, Shapiro-Wilk, Levene, CI, Effect size.',
      'Wiki 9–10 (Visualization & BI): Power BI / Tableau, Star Schema, DAX, hadithi.',
      'Wiki 11–12 (Mradi Kamili): SAFARI nzima, ripoti, GitHub portfolio -> kisha Python!'
    ], COLORS.surface, COLORS.ink, COLORS.teal);

    addCard(s, 8.45, 1.35, 4.28, 5.45, 'Mbinu 5 za Kukumbuka', [
      '1. Chora kwa Mkono: Chora ramani na SAFARI daftarini bila kuangalia.',
      '2. Kifupi: SAFARI & S-T-D-O-H-F-M.',
      '3. Fundisha Tena: Eleza kwa mtu kwa dakika 5.',
      '4. Rudia kwa Vipindi: Siku 1, 3, 7, 14 (dakika 30 kila siku).',
      '5. Jenga Mradi Halisi: Kosa unalolirekebisha linabaki akilini.'
    ], COLORS.goldSoft, COLORS.gold, COLORS.gold);
  }

  // SLIDE 5: Nguzo 1
  {
    const s = pptx.addSlide();
    addSlideHeader(s, 'SOMO LA 4 · NGUZO YA 1 (S)', 'Kuuliza Swali Sahihi (Problem Framing & SMART)', 5);
    addCard(s, 0.6, 1.35, 7.5, 5.45, 'Funeli ya Kuchuja Tatizo Hadi Uamuzi', [
      'Ngazi 1 · Tatizo la Biashara: "Mauzo yanashuka na hatujui kwa nini." (Halipimiki)',
      'Ngazi 2 · Swali la Data (SMART): "Wastani wa mauzo ya wiki Dodoma ulishuka kiasi gani kati ya Q2 na Q3?"',
      'Ngazi 3 · Metric & Data: Metric = Mauzo kwa TZS · Data = Jedwali rasmi la mauzo.',
      'Ngazi 4 · Uamuzi: "Tuongeze matangazo Mkoa wa Dodoma au tubadilishe bei?"'
    ], COLORS.tealSoft, COLORS.teal, COLORS.teal);

    addCard(s, 8.35, 1.35, 4.38, 2.6, 'Kanuni ya SMART', [
      'Specific (Mahususi)',
      'Measurable (Inapimika)',
      'Achievable (Inawezekana)',
      'Relevant & Time-bound (Muda kamili)'
    ], COLORS.surface, COLORS.ink, COLORS.blue);

    addCard(s, 8.35, 4.2, 4.38, 2.6, 'Makosa ya Kuepuka', [
      'Kuanza kuchambua bila swali wazi',
      'Metric yenye tafsiri mbili ("active customer")',
      'Kubadilisha swali baada ya kuona data'
    ], COLORS.coralSoft, COLORS.coral, COLORS.coral);
  }

  // SLIDE 6: Nguzo 2
  {
    const s = pptx.addSlide();
    addSlideHeader(s, 'SOMO LA 5 · NGUZO YA 2 (T)', 'Fikra za Takwimu: p-value, Effect Size, CI & Mean vs Median', 6);
    addCard(s, 0.6, 1.35, 5.9, 2.6, 'Hypothesis Testing & p-value', [
      'H₀ (Null Hypothesis): Hakuna tofauti (mf. hali ya kawaida).',
      '95% ya matokeo ya kawaida yapo katikati (±1.96 SD).',
      'p-value < 0.05: Matokeo yako ni nadra kutokea kwa bahati pekee.'
    ], COLORS.tealSoft, COLORS.teal, COLORS.teal);

    addCard(s, 6.8, 1.35, 5.93, 2.6, 'Effect Size & Confidence Interval', [
      'p-value ndogo haimaanishi athari ni kubwa kivitendo!',
      'Daima ripoti Effect Size (Cohen\'s d, r, R²) + 95% CI.',
      'Epuka p-hacking (kufanya tests nyingi bila kurekebisha α).'
    ], COLORS.blueSoft, COLORS.blue, COLORS.blue);

    addCard(s, 0.6, 4.2, 12.13, 2.6, 'Mean (Wastani) vs Median (Namba ya Kati)', [
      'Mean huvutwa na outlier mmoja mkubwa (mf. mshahara wa bilionea kati ya wafanyakazi 4 wa kawaida).',
      'Median hubaki imara na kueleza uhalisia pale data ina skewness au outliers.',
      'Kagua daima histogram/boxplot kabla ya kuchagua Mean au Median.'
    ], COLORS.goldSoft, COLORS.gold, COLORS.gold);
  }

  // SLIDE 7: Nguzo 3
  {
    const s = pptx.addSlide();
    addSlideHeader(s, 'SOMO LA 6 · NGUZO YA 3 (D)', 'Kuelewa Data: Ngazi 4 za Variables & Ubora wa Data', 7);
    addCard(s, 0.6, 1.35, 5.9, 5.45, 'Ngazi 4 za Kipimo (Measurement Scales)', [
      '1. Nominal (Majina tu: Mkoa, Jinsia) -> Kuhesabu, Mode, Chi-square.',
      '2. Ordinal (Mpangilio: Elimu, Likert 1–5) -> Median, Mann-Whitney, Spearman.',
      '3. Interval (Pengo sawa, hakuna 0 halisi: Joto °C) -> Mean, SD, t-test, ANOVA.',
      '4. Ratio (Ina 0 halisi: Kipato TZS, Umri, Mauzo) -> Uwiano na hesabu zote.'
    ], COLORS.surface, COLORS.ink, COLORS.teal);

    addCard(s, 6.8, 1.35, 5.93, 2.6, 'Missing Data (Data Zilizopotea)', [
      'MCAR: Imepotea kwa bahati nasibu kabisa.',
      'MAR: Inategemea variable nyingine iliyorekodiwa.',
      'MNAR: Imefichwa makusudi (mf. matajiri kuficha kipato).'
    ], COLORS.blueSoft, COLORS.blue, COLORS.blue);

    addCard(s, 6.8, 4.2, 5.93, 2.6, 'Data Dictionary & Outliers', [
      'Andika jina la kila column, maana, unit (TZS, kg) na mipaka halali.',
      'Usifute outlier kabla ya kuchunguza (IQR & Z-score) kama ni kosa au ukweli.'
    ], COLORS.coralSoft, COLORS.coral, COLORS.coral);
  }

  // SLIDE 8: Nguzo 4
  {
    const s = pptx.addSlide();
    addSlideHeader(s, 'SOMO LA 7 · NGUZO YA 4 (O)', 'Kuona na Kuchora: Chati Sahihi Kwa Swali Sahihi', 8);
    addCard(s, 0.6, 1.35, 5.9, 5.45, 'Chati 4 za Msingi na Maswali Yake', [
      'Kipi ni kikubwa? -> Bar Chart (iliyopangwa, ianze sifuri).',
      'Imebadilikaje kwa muda? -> Line Chart (weka alama kwenye mwisho).',
      'Vitu viwili vinahusiana? -> Scatter Plot + trend line.',
      'Imetawanyikaje? -> Histogram / Boxplot (onyesha pointi halisi).'
    ], COLORS.blueSoft, COLORS.blue, COLORS.blue);

    addCard(s, 6.8, 1.35, 5.93, 5.45, 'Chati Mbaya vs Chati Bora (Baraa Standard)', [
      'Epuka: Pie chart yenye vipande vingi, 3D, kukata axis ya bar chart, rangi za rainbow.',
      'Fanya: Kichwa cha chati kiseme matokeo ("Mauzo yalishuka 18% baada ya Machi").',
      'Tumia rangi moja ya kuvuta jicho (focal color) + kijivu hafifu.',
      'Tumia rangi salama kwa wasioona rangi (colorblind-safe) na footnotes.'
    ], COLORS.tealSoft, COLORS.teal, COLORS.teal);
  }

  // SLIDE 9: Nguzo 5, 6 & 7
  {
    const s = pptx.addSlide();
    addSlideHeader(s, 'SOMO LA 8 · NGUZO YA 5, 6 & 7 (H-F-M)', 'Hadithi, Kujua Biashara na Maadili ya Kazi', 9);
    addCard(s, 0.6, 1.35, 3.85, 5.45, '5. Kusimulia Hadithi', [
      'Anza na Executive Summary (ukurasa 1).',
      '1. Muktadha: Tulikuwa wapi?',
      '2. Tatizo: Nini kilibadilika?',
      '3. Ugunduzi: Data inasema nini?',
      '4. Pendekezo: Tufanye nini sasa?'
    ], COLORS.blueSoft, COLORS.blue, COLORS.blue);

    addCard(s, 4.75, 1.35, 3.85, 5.45, '6. Kujua Fani / Biashara', [
      'Elewa misamiati 20 ya sekta yako.',
      'Biashara: Gross Margin, Churn Rate.',
      'Afya: Wait Time, Readmission.',
      'Kilimo/Fedha: Mavuno/ekari, Default rate.',
      'Uliza wataalamu wa fani mapema.'
    ], COLORS.goldSoft, COLORS.gold, COLORS.gold);

    addCard(s, 8.9, 1.35, 3.83, 5.45, '7. Maadili & Nidhamu', [
      'Folda 4: raw/ clean/ code/ outputs/.',
      'KAMWE usihariri raw data!',
      'Andika Cleaning Log & README.',
      'Linda faragha (anonymization).',
      'Usifiche matokeo mabaya.'
    ], COLORS.tealSoft, COLORS.teal, COLORS.teal);
  }

  // SLIDE 10: Decision Tree
  {
    const s = pptx.addSlide();
    addSlideHeader(s, 'SOMO LA 9 · MTI WA UAMUZI', 'Kuchagua Statistical Test Sahihi Bila Kukosea', 10);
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
      y: 1.35,
      w: 12.13,
      fontSize: 11,
      border: { pt: 1, color: COLORS.line },
      fill: { color: COLORS.surface },
      rowH: 0.5
    });

    addCard(s, 0.6, 5.15, 12.13, 1.7, 'Kanuni 3 za Ukaguzi Kabla ya Kutoa Ripoti', [
      '1. Assumptions: Kagua Shapiro-Wilk (normality), Levene\'s (variance), Independence.',
      '2. Ripoti Kamili: Taja statistic, df, p-value, Effect size, 95% CI, na ukubwa wa sampuli (n).',
      '3. Tests Nyingi: Rekebisha na Holm au Bonferroni; fanya Post-hoc baada ya ANOVA.'
    ], COLORS.coralSoft, COLORS.coral, COLORS.coral);
  }

  // SLIDE 11: EDA, Correlation != Causation & A/B Testing
  {
    const s = pptx.addSlide();
    addSlideHeader(s, 'SOMO LA 10 · EDA & MAJARIBIO', 'EDA (Boxplot & Skewness), Correlation ≠ Causation & A/B Testing', 11);
    addCard(s, 0.6, 1.35, 3.85, 5.45, '1. EDA & Boxplot (IQR)', [
      'Namba 5 za dhahabu: Min, Q1, Median, Q3, Max.',
      'IQR = Q3 − Q1 (50% ya data ya katikati).',
      'Outliers: Zaidi ya Q3 + 1.5×IQR au chini ya Q1 − 1.5×IQR.',
      'Right-skewed: Mkia upande wa kulia -> Mean > Median.'
    ], COLORS.tealSoft, COLORS.teal, COLORS.teal);

    addCard(s, 4.75, 1.35, 3.85, 5.45, '2. Correlation ≠ Causation', [
      'Confounding Variable (Kigezo Siri): Mf. Joto la kiangazi hupandisha mauzo ya Ice Cream na matukio ya kuogelea.',
      'Msimu wa mvua huleta maembe na mbu wa malaria — si maembe yanayoleta malaria!',
      'Simpson\'s Paradox: Mwenendo wa jumla unaweza kugeuka ukitenganisha makundi.'
    ], COLORS.coralSoft, COLORS.coral, COLORS.coral);

    addCard(s, 8.9, 1.35, 3.83, 5.45, '3. A/B Testing ya Kitaalamu', [
      'Randomization: Gawa Control (A) na Treatment (B) kwa bahati nasibu 50/50.',
      'Sample Size & Power (80%): Kokotoa mapema; usikatize jaribio mapema.',
      'Guardrail Metrics: Hakikisha mabadiliko hayaharibu faida wala kasi.'
    ], COLORS.blueSoft, COLORS.blue, COLORS.blue);
  }

  // SLIDE 12: Excel & SQL Pro
  {
    const s = pptx.addSlide();
    addSlideHeader(s, 'SOMO LA 11 · ZANA KUU (1)', 'Excel & SQL Pro: Fomula, JOINs, CTEs & Window Functions', 12);
    addCard(s, 0.6, 1.35, 5.9, 5.45, 'Excel · Fomula 4 za Dhahabu', [
      '=TRIM(CLEAN(PROPER(A2))) -> Safisha maandishi na nafasi.',
      '=XLOOKUP(ID, Meza_ID, Meza_Bei, "Haipo") -> Unganisha majedwali.',
      '=SUMIFS(Mauzo, Mkoa, "Dodoma", Mwezi, "Mei") -> Jumlisha kwa masharti.',
      'Pivot Tables + Slicers -> Muhtasari wa maelfu ya mistari.'
    ], COLORS.tealSoft, COLORS.teal, COLORS.teal);

    addCard(s, 6.8, 1.35, 5.93, 2.75, 'SQL · Mpangilio (1->6) & CTE / Window Functions', [
      '1. FROM + JOIN -> 2. WHERE -> 3. GROUP BY -> 4. HAVING -> 5. SELECT -> 6. ORDER BY.',
      'CTE: WITH mauzo_mkoa AS (...) kugawanya query kubwa.',
      'Window: ROW_NUMBER() OVER (PARTITION BY mkoa ORDER BY jumla DESC).'
    ], COLORS.blueSoft, COLORS.blue, COLORS.blue);

    addCard(s, 6.8, 4.3, 5.93, 2.5, 'SQL JOINs & Join Explosion Warning', [
      'INNER JOIN: Waliopo A na B pekee. LEFT JOIN: Wote wa A + mechi za B.',
      'Daima kagua COUNT(*) kabla na baada ya JOIN kuzuia kuzidisha rows!'
    ], COLORS.goldSoft, COLORS.gold, COLORS.gold);
  }

  // SLIDE 13: Power BI & Python
  {
    const s = pptx.addSlide();
    addSlideHeader(s, 'SOMO LA 12 · ZANA KUU (2)', 'Power BI (ETL, Star Schema & DAX) pamoja na Python & Pandas', 13);
    addCard(s, 0.6, 1.35, 5.9, 5.45, 'Power Query (ETL), Star Schema & DAX', [
      'Power Query (ETL): Safisha aina za data & muundo kabla ya dashboard.',
      'Fact Table (katikati) + Dimension Tables (Wateja, Bidhaa, Kalenda).',
      'DAX Filter Context: CALCULATE([Jumla Mauzo], DimMatawi[Mkoa]="Dodoma").',
      'Z-Pattern Dashboard: Juu = KPIs, Kati = Mwenendo, Chini = Jedwali.'
    ], COLORS.goldSoft, COLORS.gold, COLORS.gold);

    addCard(s, 6.8, 1.35, 5.93, 5.45, 'Python & Pandas (Kazi Kubwa)', [
      'import pandas as pd',
      'df = pd.read_csv("raw/mauzo.csv")',
      'df.info() · df.describe() · df.isna().sum()',
      'df.merge(wateja, on="id", how="left")',
      'df.groupby("mkoa")["tzs"].mean()'
    ], COLORS.tealSoft, COLORS.teal, COLORS.teal);
  }

  // SLIDE 14: Git, AI & Interview Readiness
  {
    const s = pptx.addSlide();
    addSlideHeader(s, 'SOMO LA 13 · UBORA WA KIMATAIFA', 'Git & GitHub, Matumizi Salama ya AI & Siri za Kufaulu Interview', 14);
    addCard(s, 0.6, 1.35, 3.85, 5.45, '1. Git & GitHub Portfolio', [
      'git add . -> git commit -> git push.',
      'Muundo wa README: Swali la Biashara, Zana, Picha 2 za Chati, Mapendekezo.',
      'Weka folda raw/, clean/, code/, outputs/ kwa uwazi.'
    ], COLORS.tealSoft, COLORS.teal, COLORS.teal);

    addCard(s, 4.75, 1.35, 3.85, 5.45, '2. Sheria za AI (ChatGPT/Copilot)', [
      'RUHUSA: Rasimu ya SQL/Python, kutafsiri errors, muundo wa ripoti.',
      'MARUFUKU: Kupakia siri za wateja/kampuni kwenye AI ya bure.',
      'Daima kagua na ujaribu kila code ya AI kwenye data yako halisi!'
    ], COLORS.coralSoft, COLORS.coral, COLORS.coral);

    addCard(s, 8.9, 1.35, 3.83, 5.45, '3. Interview (STAR + SAFARI)', [
      '1. Uliza maswali ya kufafanua kwanza (KPI & scope).',
      '2. Taja ukaguzi wa ubora (missing, duplicates, outliers).',
      '3. Eleza sababu (segmentation) na malizia kwa pendekezo la biashara.'
    ], COLORS.goldSoft, COLORS.gold, COLORS.gold);
  }

  // SLIDE 15: Projects
  {
    const s = pptx.addSlide();
    addSlideHeader(s, 'SOMO LA 14 · PORTFOLIO', 'Miradi 4 ya Kuanzia + Vyanzo vya Data za Umma', 15);
    addCard(s, 0.6, 1.35, 5.9, 2.5, 'Mradi 1 (Excel) · Mauzo ya Duka Dogo', [
      'Swali: Bidhaa ipi huleta faida kubwa zaidi kila mwezi?',
      'Toa: Data safi, Pivot Table, chati 3, hitimisho la sentensi 5.'
    ], COLORS.blueSoft, COLORS.blue, COLORS.blue);

    addCard(s, 6.8, 1.35, 5.93, 2.5, 'Mradi 2 (SQL) · Data ya Umma (Afya/Elimu)', [
      'Swali: Mkoa upi una changamoto zaidi na mwenendo wa miaka?',
      'Toa: Query 10 zenye maelezo, jedwali, chati 2.'
    ], COLORS.goldSoft, COLORS.gold, COLORS.gold);

    addCard(s, 0.6, 4.1, 5.9, 2.7, 'Mradi 3 (Takwimu) · Linganisha Vikundi A vs B', [
      'Swali: Je, alama za kundi A na B zinatofautiana kitakwimu?',
      'Toa: Shapiro-Wilk, Levene, Test sahihi, Effect Size, 95% CI.'
    ], COLORS.tealSoft, COLORS.teal, COLORS.teal);

    addCard(s, 6.8, 4.1, 5.93, 2.7, 'Mradi 4 (Mwisho) · SAFARI Kwenye Dashboard', [
      'Data za bure: NBS Tanzania, World Bank, Our World in Data, Kaggle.',
      'Toa: Cleaning log, Power BI Dashboard, Executive Summary & Pendekezo.'
    ], COLORS.coralSoft, COLORS.coral, COLORS.coral);
  }

  // SLIDE 16: 2-Hour Session
  {
    const s = pptx.addSlide();
    addSlideHeader(s, 'KWA MWALIMU · KIKAO CHA LEO', 'Ratiba ya Kumfundisha Mwanafunzi Mpya (Dakika 120)', 16);
    addCard(s, 0.6, 1.35, 12.13, 5.45, 'Kanuni: Asiyefanya Hajifunzi — Mhadhara Usizidi Dakika 30', [
      'Dakika 0–10 · Picha Kubwa: Onyesha Nguzo 7 na SAFARI; achore kwenye daftari.',
      'Dakika 10–30 · SAFARI + Mfano: Pitia hatua 6 kwa mfano mdogo (alama za wanafunzi 20) + mitego.',
      'Dakika 30–60 · Fanya Pamoja: Mpe dataset yenye makosa (duplicate, 999, outlier); mfanye S, A, F pamoja.',
      'Dakika 60–90 · Anafanya Mwenyewe: Afanye A & I kwa mti wa test na ripoti ya sentensi 3.',
      'Dakika 90–110 · Anafundisha Tena: Aeleze SAFARI kwa maneno yake bila kuangalia.',
      'Dakika 110–120 · Kazi ya Nyumbani: Mradi 1 (Excel) + ratiba ya dakika 30 kila siku.'
    ], COLORS.surface, COLORS.ink, COLORS.teal);
  }

  // SLIDE 15: Closing
  {
    const s = pptx.addSlide();
    s.background = { color: COLORS.ink };
    s.addText('HONGERA KWA KUMALIZA MWONGOZO HUU!', {
      x: 0.9,
      y: 1.5,
      w: 11.5,
      h: 0.6,
      fontSize: 28,
      bold: true,
      color: COLORS.goldSoft
    });
    s.addText(
      'Data. Statistics. Insight. — Kumbuka SAFARI, jenga mradi mmoja kila hatua, na usisahau kufundisha wengine.',
      {
        x: 0.9,
        y: 2.3,
        w: 11.2,
        h: 0.8,
        fontSize: 16,
        color: COLORS.surface
      }
    );
    s.addShape('roundRect', {
      x: 0.9,
      y: 3.5,
      w: 11.5,
      h: 2.5,
      rectRadius: 0.1,
      fill: { color: '172B34' },
      line: { color: COLORS.teal, width: 1.5 }
    });
    s.addText(
      'DAMIC GLOBAL SERVICES\nMwandaaji: Mr. Michael Jibulika (BSc. Mathematics & Statistics, UDOM)\nSimu / WhatsApp: +255774303294\nBarua pepe: jibulikamichael@gmail.com',
      {
        x: 1.2,
        y: 3.85,
        w: 10.8,
        h: 1.8,
        fontSize: 15,
        color: COLORS.tealSoft
      }
    );
  }

  const safeName = studentName
    ? `_${studentName.replace(/[^a-zA-Z0-9_-]/g, '_')}`
    : '';
  await pptx.writeFile({
    fileName: `Safari_ya_Data_Analyst_Michael_Jibulika${safeName}.pptx`
  });
}
