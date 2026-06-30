import PyPDF2
from pathlib import Path


def extract_text_from_pdf(file_path: str) -> dict:
    path = Path(file_path)
    pages = []

    with open(path, "rb") as f:
        reader = PyPDF2.PdfReader(f)
        for i, page in enumerate(reader.pages):
            text = page.extract_text() or ""
            pages.append({"page": i + 1, "text": text.strip()})

    full_text = "\n\n".join(p["text"] for p in pages if p["text"])
    return {
        "page_count": len(pages),
        "pages": pages,
        "full_text": full_text,
        "char_count": len(full_text),
    }
