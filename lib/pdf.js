import { PAGE, RIGHT_EDGE, LINES } from "./layout";

export async function gerarCarteirinhaPdf(dados) {
  const { PDFDocument, StandardFonts, rgb } = await import("pdf-lib");

  const templateBytes = await fetch("/template.pdf").then((r) =>
    r.arrayBuffer()
  );

  const pdf = await PDFDocument.load(templateBytes);
  const reg = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const page = pdf.getPages()[0];

  const white = rgb(1, 1, 1);
  const baseline = (y) => PAGE.h - y;

  const drawRight = (text, line) => {
    if (!text) return;
    const width = reg.widthOfTextAtSize(text, line.size);
    page.drawText(text, {
      x: RIGHT_EDGE - width,
      y: baseline(line.y),
      size: line.size,
      font: reg,
      color: white,
    });
  };

  const drawLabeled = (label, value, line) => {
    const labelW = bold.widthOfTextAtSize(label, line.size);
    const valueW = reg.widthOfTextAtSize(value || "", line.size);
    const startX = RIGHT_EDGE - (labelW + valueW);
    const y = baseline(line.y);
    page.drawText(label, { x: startX, y, size: line.size, font: bold, color: white });
    page.drawText(value || "", {
      x: startX + labelW,
      y,
      size: line.size,
      font: reg,
      color: white,
    });
  };

  drawRight(dados.nome1, LINES.nome1);
  drawRight(dados.nomeCompleto, LINES.nomeCompleto);
  drawLabeled(LINES.ra.label, dados.ra, LINES.ra);
  drawRight(dados.curso, LINES.curso);
  drawLabeled(LINES.cpf.label, dados.cpf, LINES.cpf);
  drawLabeled(LINES.validade.label, dados.validade, LINES.validade);

  return pdf.save();
}
