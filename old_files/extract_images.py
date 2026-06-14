import sys
import fitz

try:
    doc = fitz.open("resume.pdf.pdf")
    for i in range(len(doc)):
        for img in doc.get_page_images(i):
            xref = img[0]
            pix = fitz.Pixmap(doc, xref)
            if pix.n - pix.alpha > 3:
                pix = fitz.Pixmap(fitz.csRGB, pix)
            pix.save(f"resume_page_{i}_img_{xref}.png")
            pix = None
    print("Images extracted")
except Exception as e:
    print(f"Error: {e}")
