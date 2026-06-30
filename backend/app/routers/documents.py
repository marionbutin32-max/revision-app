import uuid
import aiofiles
from pathlib import Path
from fastapi import APIRouter, UploadFile, File, HTTPException
from fastapi.responses import JSONResponse
from app.services.pdf_extractor import extract_text_from_pdf

router = APIRouter()

UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)


@router.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Seuls les fichiers PDF sont acceptés.")

    doc_id = str(uuid.uuid4())
    dest = UPLOAD_DIR / f"{doc_id}.pdf"

    async with aiofiles.open(dest, "wb") as out:
        content = await file.read()
        await out.write(content)

    try:
        extracted = extract_text_from_pdf(str(dest))
    except Exception as e:
        dest.unlink(missing_ok=True)
        raise HTTPException(status_code=500, detail=f"Erreur d'extraction : {e}")

    return JSONResponse({
        "id": doc_id,
        "filename": file.filename,
        "page_count": extracted["page_count"],
        "char_count": extracted["char_count"],
        "pages": extracted["pages"],
        "full_text": extracted["full_text"],
    })


@router.get("/")
def list_documents():
    files = list(UPLOAD_DIR.glob("*.pdf"))
    return {"count": len(files), "documents": [f.stem for f in files]}
