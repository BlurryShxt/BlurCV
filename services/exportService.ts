
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { Document, Packer, Paragraph, TextRun, HeadingLevel, LinkValue } from 'docx';
import { CVData } from '../types';

export const exportToPDF = async (elementId: string, filename: string) => {
  const element = document.getElementById(elementId);
  if (!element) return;

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    logging: false,
    backgroundColor: '#ffffff'
  });

  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const imgProps = pdf.getImageProperties(imgData);
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

  pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
  pdf.save(`${filename}.pdf`);
};

export const exportToDocx = async (data: CVData) => {
  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          new Paragraph({
            text: data.name,
            heading: HeadingLevel.TITLE,
          }),
          new Paragraph({
            text: data.jobTitle,
            heading: HeadingLevel.HEADING_1,
          }),
          new Paragraph({
            text: `Email: ${data.contact.email} | Phone: ${data.contact.phone}`,
          }),
          new Paragraph({
            text: "Profile Summary",
            heading: HeadingLevel.HEADING_2,
          }),
          new Paragraph({
            text: data.summary,
          }),
          new Paragraph({
            text: "Work Experience",
            heading: HeadingLevel.HEADING_2,
          }),
          ...data.experiences.flatMap((exp) => [
            new Paragraph({
              children: [
                new TextRun({ text: exp.role, bold: true }),
                new TextRun({ text: ` at ${exp.company} (${exp.period})`, italics: true }),
              ],
            }),
            ...exp.description.map(bullet => new Paragraph({
              text: bullet,
              bullet: { level: 0 }
            }))
          ]),
          new Paragraph({
            text: "Education",
            heading: HeadingLevel.HEADING_2,
          }),
          ...data.education.map(edu => new Paragraph({
            text: `${edu.degree} - ${edu.institution} (${edu.period})`
          })),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${data.name.replace(/\s+/g, '_')}_CV.docx`;
  link.click();
};

export const copyAsPlainText = (data: CVData) => {
  const text = `
${data.name}
${data.jobTitle}

CONTACT
Email: ${data.contact.email}
Phone: ${data.contact.phone}
Location: ${data.contact.location}

SUMMARY
${data.summary}

EXPERIENCE
${data.experiences.map(e => `${e.role} @ ${e.company} (${e.period})\n${e.description.join('\n')}`).join('\n\n')}

EDUCATION
${data.education.map(e => `${e.degree}, ${e.institution} (${e.period})`).join('\n')}

SKILLS
${data.skills.map(s => s.name).join(', ')}
  `.trim();

  navigator.clipboard.writeText(text);
  alert("CV copied to clipboard!");
};
