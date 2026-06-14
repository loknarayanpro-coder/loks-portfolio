import requests
import sys

def ocr_space_file(filename, overlay=False, api_key='helloworld', language='eng'):
    payload = {'isOverlayRequired': overlay,
               'apikey': api_key,
               'language': language,
               }
    with open(filename, 'rb') as f:
        r = requests.post('https://api.ocr.space/parse/image',
                          files={filename: f},
                          data=payload,
                          )
    return r.json()

try:
    result = ocr_space_file('resume_page_0_img_8.png')
    if result.get('IsErroredOnProcessing'):
        print("Error:", result.get('ErrorMessage'))
    else:
        text = result.get('ParsedResults')[0].get('ParsedText')
        with open("extracted_ocr.txt", "w", encoding="utf-8") as f:
            f.write(text)
        print("OCR successful")
except Exception as e:
    print("Exception:", e)
