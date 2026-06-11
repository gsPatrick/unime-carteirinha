"""
Gera os assets estaticos a partir do PDF original da carteirinha.

Uso:
    python3 scripts/gerar-template.py "Carteirinha_Digital (2).pdf"

Produz:
    public/template.pdf  -> PDF original com os dados removidos (fundo intacto)
    public/card-bg.png   -> imagem limpa do cartao para o preview ao vivo

Requisitos: PyMuPDF (pip install pymupdf)

A edicao em runtime acontece em app/api/carteirinha/route.js (pdf-lib),
desenhando os dados do usuario sobre o template nas coordenadas de lib/layout.js.
"""

import sys
import fitz

origem = sys.argv[1] if len(sys.argv) > 1 else "Carteirinha_Digital (2).pdf"

doc = fitz.open(origem)
page = doc[0]

dados = page.get_text("dict")
removidos = 0
for bloco in dados["blocks"]:
    for linha in bloco.get("lines", []):
        for span in linha["spans"]:
            page.add_redact_annot(fitz.Rect(span["bbox"]), fill=None)
            removidos += 1

page.apply_redactions(
    images=fitz.PDF_REDACT_IMAGE_NONE,
    graphics=fitz.PDF_REDACT_LINE_ART_NONE,
    text=fitz.PDF_REDACT_TEXT_REMOVE,
)

doc.save("public/template.pdf", garbage=4, deflate=True)

rect = page.get_image_rects(page.get_images()[0][0])[0]
pix = page.get_pixmap(matrix=fitz.Matrix(4, 4), clip=rect)
pix.save("public/card-bg.png")

print(f"Removidos {removidos} trechos de texto.")
print(f"Cartao: x0={rect.x0} y0={rect.y0} w={rect.width:.2f} h={rect.height:.2f}")
print("Gerado: public/template.pdf, public/card-bg.png")
