import sys
import fitz

try:
    doc = fitz.open("resume.pdf.pdf")
    text = ""
    for page in doc:
        text += page.get_text() + "\n"
    with open("resume_text_fitz.txt", "w", encoding="utf-8") as f:
        f.write(text)
    print("Successfully extracted text")
except Exception as e:
    print(f"Error: {e}")
