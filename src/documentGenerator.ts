import jsPDF from 'jspdf';
import 'jspdf-autotable';
import JSZip from 'jszip';
import { MeetingAttendanceSession } from './types';
import { fmtD, monthLabelUp } from './utils';
import { DEFAULT_LOGOS } from './constants';

export interface ReportDocumentModel {
  orgLines: string[];
  contact: string;
  title: string;
  sections: {
    heading?: string | null;
    rows: {
      date: string;
      tukio: string;
      utekelezaji: string;
      hatua: string;
    }[];
  }[];
  prepared: {
    name: string;
    lines: string[];
  }[];
  signatureUrl?: string | null;
  stampUrl?: string | null;
  filename: string;
}

// Generate high quality PDF report
export async function generateReportPDF(
  model: ReportDocumentModel,
  udomLogoUrl?: string,
  udosoLogoUrl?: string
): Promise<Blob> {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = 210;
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;

  const logoU = udomLogoUrl || DEFAULT_LOGOS.udom;
  const logoS = udosoLogoUrl || DEFAULT_LOGOS.udoso;

  // Header images
  const logoH = 22;
  const logoW = 22;

  try {
    doc.addImage(logoU, 'PNG', margin, 10, logoW, logoH);
    doc.addImage(logoS, 'PNG', pageWidth - margin - logoW, 10, logoW, logoH);
  } catch (e) {
    console.warn('Could not add logos to PDF:', e);
  }

  // Header text lines
  doc.setFont('times', 'bold');
  doc.setFontSize(11.5);
  const centerX = pageWidth / 2;
  let currentY = 12;

  model.orgLines.forEach((line) => {
    doc.text(line, centerX, currentY, { align: 'center' });
    currentY += 4.8;
  });

  // Contact line
  currentY = Math.max(currentY, 34);
  doc.setFont('times', 'normal');
  doc.setFontSize(9.5);
  doc.text(model.contact, centerX, currentY, { align: 'center' });
  currentY += 2;

  // Divider line
  doc.setLineWidth(0.8);
  doc.line(margin, currentY, pageWidth - margin, currentY);
  currentY += 7;

  // Document Title
  doc.setFont('times', 'bold');
  doc.setFontSize(11);
  const titleLines = doc.splitTextToSize(model.title, contentWidth - 8);
  titleLines.forEach((t: string) => {
    doc.text(t, centerX, currentY, { align: 'center' });
    currentY += 5;
  });
  currentY += 3;

  // Sections and Tables
  for (const section of model.sections) {
    if (currentY > 255) {
      doc.addPage();
      currentY = 16;
    }

    if (section.heading) {
      doc.setFont('times', 'bold');
      doc.setFontSize(11);
      doc.text(section.heading, margin, currentY);
      currentY += 4.5;
    }

    if (section.rows.length > 0) {
      (doc as any).autoTable({
        startY: currentY,
        head: [['S/N', 'TAREHE', 'TUKIO', 'UTEKELEZAJI', 'HATUA']],
        body: section.rows.map((r, i) => [
          String(i + 1),
          r.date,
          r.tukio,
          r.utekelezaji,
          r.hatua,
        ]),
        theme: 'grid',
        styles: {
          font: 'times',
          fontSize: 9.5,
          cellPadding: 1.8,
          lineColor: [0, 0, 0],
          lineWidth: 0.2,
          textColor: [0, 0, 0],
          valign: 'top',
        },
        headStyles: {
          fillColor: [225, 230, 238],
          textColor: [0, 0, 0],
          fontStyle: 'bold',
          halign: 'center',
        },
        columnStyles: {
          0: { cellWidth: 10, halign: 'center' },
          1: { cellWidth: 26, halign: 'center' },
          2: { cellWidth: 44 },
          3: { cellWidth: 'auto' },
          4: { cellWidth: 30 },
        },
        margin: { left: margin, right: margin, top: 16, bottom: 18 },
        showHead: 'everyPage',
        rowPageBreak: 'avoid',
      });

      currentY = (doc as any).lastAutoTable.finalY + 7;
    } else {
      doc.setFont('times', 'italic');
      doc.setFontSize(10);
      doc.text('Hakuna shughuli zilizorekodiwa kwa kipindi hiki.', margin, currentY);
      currentY += 7;
    }
  }

  // Prepared by block
  const neededHeight = 12 + model.prepared.length * 16;
  if (currentY > 297 - 20 - neededHeight) {
    doc.addPage();
    currentY = 20;
  }

  doc.setFont('times', 'normal');
  doc.setFontSize(11);
  doc.text('Imeandaliwa na,', margin, currentY);
  currentY += 6;

  // Optional Stamp and Signature rendering
  if (model.signatureUrl) {
    try {
      doc.addImage(model.signatureUrl, 'PNG', margin, currentY - 2, 34, 12);
    } catch (e) {
      console.warn('Could not add signature image to PDF:', e);
    }
  }

  if (model.stampUrl) {
    try {
      doc.addImage(model.stampUrl, 'PNG', margin + 28, currentY - 6, 24, 24);
    } catch (e) {
      console.warn('Could not add stamp image to PDF:', e);
    }
  }

  if (model.signatureUrl || model.stampUrl) {
    currentY += 12;
  }

  model.prepared.forEach((prep) => {
    doc.setFont('times', 'bold');
    doc.text(prep.name, margin, currentY);
    currentY += 4.8;
    doc.setFont('times', 'normal');
    prep.lines.forEach((l) => {
      doc.text(l, margin, currentY);
      currentY += 4.8;
    });
    currentY += 3;
  });

  // Page Numbers
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setFont('times', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(120);
    doc.text(`Ukurasa wa ${p} kati ya ${totalPages}`, centerX, 290, {
      align: 'center',
    });
    doc.setTextColor(0);
  }

  return doc.output('blob');
}

// Generate Meeting Attendance Form PDF (Fomu ya Mahudhurio ya Kikao)
export async function generateMeetingAttendancePDF(
  meeting: MeetingAttendanceSession,
  secretariatName: string,
  udomLogoUrl?: string,
  udosoLogoUrl?: string
): Promise<Blob> {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = 210;
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  const centerX = pageWidth / 2;

  const logoU = udomLogoUrl || DEFAULT_LOGOS.udom;
  const logoS = udosoLogoUrl || DEFAULT_LOGOS.udoso;

  try {
    doc.addImage(logoU, 'PNG', margin, 10, 20, 20);
    doc.addImage(logoS, 'PNG', pageWidth - margin - 20, 10, 20, 20);
  } catch (e) {
    console.warn(e);
  }

  // Header Lines
  doc.setFont('times', 'bold');
  doc.setFontSize(11.5);
  let y = 12;
  doc.text('CHUO KIKUU CHA DODOMA', centerX, y, { align: 'center' });
  y += 4.8;
  doc.text('NDAKI YA SAYANSI ASILIA NA HISABATI (CNMS)', centerX, y, { align: 'center' });
  y += 4.8;
  doc.text('SERIKALI YA WANAFUNZI (UDOSO)', centerX, y, { align: 'center' });
  y += 4.8;
  doc.text(secretariatName.toUpperCase(), centerX, y, { align: 'center' });
  y += 5.5;

  // Divider
  doc.setLineWidth(0.8);
  doc.line(margin, y, pageWidth - margin, y);
  y += 6;

  // Title
  doc.setFont('times', 'bold');
  doc.setFontSize(12);
  doc.text('FOMU YA MAHUDHURIO YA KIKAO', centerX, y, { align: 'center' });
  y += 6;

  // Meeting Details Box
  doc.setFontSize(9.5);
  doc.setLineWidth(0.3);
  doc.rect(margin, y, contentWidth, 30);

  doc.setFont('times', 'bold');
  doc.text(`JINA LA KIKAO:`, margin + 3, y + 5);
  doc.setFont('times', 'normal');
  doc.text(meeting.title, margin + 34, y + 5);

  doc.setFont('times', 'bold');
  doc.text(`MAHALI:`, margin + 3, y + 11);
  doc.setFont('times', 'normal');
  doc.text(meeting.location, margin + 22, y + 11);

  doc.setFont('times', 'bold');
  doc.text(`TAREHE:`, margin + 3, y + 17);
  doc.setFont('times', 'normal');
  doc.text(fmtD(meeting.date), margin + 22, y + 17);

  doc.setFont('times', 'bold');
  doc.text(`MUDA:`, margin + 55, y + 17);
  doc.setFont('times', 'normal');
  doc.text(`${meeting.startTime} - ${meeting.endTime}`, margin + 70, y + 17);

  doc.setFont('times', 'bold');
  doc.text(`MWENYEKITI:`, margin + 3, y + 23);
  doc.setFont('times', 'normal');
  doc.text(meeting.chairperson, margin + 30, y + 23);

  doc.setFont('times', 'bold');
  doc.text(`KATIBU:`, margin + 105, y + 23);
  doc.setFont('times', 'normal');
  doc.text(meeting.secretary, margin + 122, y + 23);

  y += 34;

  // Agenda if present
  if (meeting.agenda) {
    doc.setFont('times', 'bold');
    doc.setFontSize(10);
    doc.text('AJENDA ZA KIKAO:', margin, y);
    y += 4.5;
    doc.setFont('times', 'normal');
    doc.setFontSize(9);
    if (Array.isArray(meeting.agenda)) {
      meeting.agenda.slice(0, 6).forEach((item: string, idx: number) => {
        const text = `${idx + 1}. ${item}`;
        const lines = doc.splitTextToSize(text, contentWidth);
        lines.forEach((l: string) => {
          doc.text(l, margin + 2, y);
          y += 4;
        });
      });
    } else {
      const agendaLines = doc.splitTextToSize(meeting.agenda, contentWidth);
      agendaLines.slice(0, 4).forEach((line: string) => {
        doc.text(line, margin, y);
        y += 4;
      });
    }
    y += 3;
  }

  // Attendance Table with real signatures
  const attendeesRows = meeting.attendees.map((att, index) => [
    String(index + 1),
    att.name,
    att.titleOrRole || '-',
    att.phone || '-',
    att.regNumber || '-',
    att.signatureDataUrl ? 'Iliwekwa' : 'Imesainiwa',
  ]);

  // Fill up blank rows if fewer than 15 so it can be printed for manual signatures!
  if (attendeesRows.length < 15) {
    const blankNeeded = 15 - attendeesRows.length;
    for (let b = 0; b < blankNeeded; b++) {
      attendeesRows.push([
        String(attendeesRows.length + 1),
        '',
        '',
        '',
        '',
        '',
      ]);
    }
  }

  (doc as any).autoTable({
    startY: y,
    head: [['S/N', 'JINA LA MJUMBE', 'CHEO / NAFASI', 'NAMBA YA SIMU', 'REG NUMBER', 'SAHIHI']],
    body: attendeesRows,
    theme: 'grid',
    styles: {
      font: 'times',
      fontSize: 9,
      cellPadding: 2,
      minCellHeight: 8,
      lineColor: [0, 0, 0],
      lineWidth: 0.2,
      textColor: [0, 0, 0],
      valign: 'middle',
    },
    headStyles: {
      fillColor: [225, 230, 238],
      textColor: [0, 0, 0],
      fontStyle: 'bold',
      halign: 'center',
    },
    columnStyles: {
      0: { cellWidth: 10, halign: 'center' },
      1: { cellWidth: 50 },
      2: { cellWidth: 42 },
      3: { cellWidth: 30 },
      4: { cellWidth: 26 },
      5: { cellWidth: 24, halign: 'center' },
    },
    margin: { left: margin, right: margin, top: 16, bottom: 20 },
    showHead: 'everyPage',
  });

  const finalY = (doc as any).lastAutoTable.finalY + 10;
  if (finalY < 270) {
    doc.setFont('times', 'bold');
    doc.setFontSize(9.5);
    doc.text('UTHIBITISHO WA KIKAO:', margin, finalY);
    doc.setFont('times', 'normal');
    doc.text('Sahihi ya Mwenyekiti: _______________________', margin, finalY + 8);
    doc.text('Sahihi ya Katibu: _______________________', margin + 95, finalY + 8);
  }

  return doc.output('blob');
}

// Generate Word Document (.docx) as a clean XML-based package
export async function generateReportDOCX(model: ReportDocumentModel): Promise<Blob> {
  const X = (s: any) =>
    String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  const wRun = (t: string, o: { b?: boolean; i?: boolean; sz?: number } = {}) =>
    `<w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>${
      o.b ? '<w:b/>' : ''
    }${o.i ? '<w:i/>' : ''}<w:sz w:val="${Math.round((o.sz || 11) * 2)}"/></w:rPr><w:t xml:space="preserve">${X(
      t
    )}</w:t></w:r>`;

  const wPar = (
    runs: string,
    o: { jc?: string; before?: number; after?: number; border?: boolean; keep?: boolean } = {}
  ) =>
    `<w:p><w:pPr>${o.keep ? '<w:keepNext/>' : ''}${
      o.border
        ? '<w:pBdr><w:bottom w:val="single" w:sz="18" w:space="1" w:color="000000"/></w:pBdr>'
        : ''
    }<w:spacing w:before="${o.before || 0}" w:after="${
      o.after == null ? 0 : o.after
    }"/>${o.jc ? `<w:jc w:val="${o.jc}"/>` : ''}</w:pPr>${runs}</w:p>`;

  const cw = [600, 1400, 2400, 4500, 1300];
  const bd =
    '<w:tblBorders><w:top w:val="single" w:sz="4" w:color="000000"/><w:left w:val="single" w:sz="4" w:color="000000"/><w:bottom w:val="single" w:sz="4" w:color="000000"/><w:right w:val="single" w:sz="4" w:color="000000"/><w:insideH w:val="single" w:sz="4" w:color="000000"/><w:insideV w:val="single" w:sz="4" w:color="000000"/></w:tblBorders>';

  const cell = (w: number, body: string, extra = '') =>
    `<w:tc><w:tcPr><w:tcW w:w="${w}" w:type="dxa"/>${extra}</w:tcPr>${body}</w:tc>`;

  const tcell = (i: number, t: string, isHeader: boolean) =>
    cell(
      cw[i],
      wPar(wRun(t, { b: isHeader, sz: 10 }), {
        jc: isHeader || i < 2 ? 'center' : 'left',
      }),
      isHeader ? '<w:shd w:val="clear" w:color="auto" w:fill="E2E8F0"/>' : ''
    );

  const makeTable = (rows: any[]) =>
    `<w:tbl><w:tblPr><w:tblW w:w="10200" w:type="dxa"/>${bd}<w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="80" w:type="dxa"/><w:right w:w="80" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${cw
      .map((w) => `<w:gridCol w:w="${w}"/>`)
      .join('')}</w:tblGrid><w:tr><w:trPr><w:tblHeader/></w:trPr>${[
      'S/N',
      'TAREHE',
      'TUKIO',
      'UTEKELEZAJI',
      'HATUA',
    ]
      .map((t, idx) => tcell(idx, t, true))
      .join('')}</w:tr>${rows
      .map(
        (r, k) =>
          `<w:tr>${[String(k + 1), r.date, r.tukio, r.utekelezaji, r.hatua]
            .map((t, idx) => tcell(idx, t, false))
            .join('')}</w:tr>`
      )
      .join('')}</w:tbl>`;

  let body = '';
  // Header text lines
  model.orgLines.forEach((line) => {
    body += wPar(wRun(line, { b: true, sz: 12 }), { jc: 'center', after: 40 });
  });

  // Contact
  body += wPar(wRun(model.contact, { b: true, sz: 10 }), {
    jc: 'center',
    border: true,
    after: 120,
    before: 40,
  });

  // Document Title
  body += wPar(wRun(model.title, { b: true, sz: 12 }), {
    jc: 'center',
    before: 120,
    after: 140,
  });

  // Sections
  model.sections.forEach((s) => {
    if (s.heading) {
      body += wPar(wRun(s.heading, { b: true, sz: 11 }), {
        before: 160,
        after: 80,
      });
    }
    if (s.rows.length) {
      body += makeTable(s.rows);
      body += wPar('', { after: 100 });
    } else {
      body += wPar(wRun('Hakuna shughuli zilizorekodiwa kwa kipindi hiki.', { i: true }), {
        after: 120,
      });
    }
  });

  // Prepared block
  body += wPar(wRun('Imeandaliwa na,', { sz: 11 }), { before: 200, after: 80 });
  model.prepared.forEach((p) => {
    body += wPar(wRun(p.name, { b: true, sz: 11 }), { after: 40 });
    p.lines.forEach((l) => {
      body += wPar(wRun(l, { sz: 11 }), { after: 20 });
    });
    body += wPar('', { after: 60 });
  });

  const docXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${body}
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="900" w:right="900" w:bottom="900" w:left="900" w:header="400" w:footer="400"/>
    </w:sectPr>
  </w:body>
</w:document>`;

  const zip = new JSZip();
  zip.file(
    '[Content_Types].xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`
  );

  zip.file(
    '_rels/.rels',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`
  );

  zip.file('word/document.xml', docXml);

  return zip.generateAsync({
    type: 'blob',
    mimeType:
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  });
}
