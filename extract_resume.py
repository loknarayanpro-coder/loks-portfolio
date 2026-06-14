import PyPDF2
import sys

def extract_text(pdf_path, out_path):
    with open(pdf_path, 'rb') as file:
        reader = PyPDF2.PdfReader(file)
        text = ''
        for page in reader.pages:
            text += page.extract_text() + '\n'
            
    with open(out_path, 'w', encoding='utf-8') as file:
        file.write(text)

extract_text(r'c:\Users\lok m\Downloads\port\old_files\resume.pdf.pdf', r'c:\Users\lok m\Downloads\port\old_files\extracted_resume.txt')
