from pathlib import Path
from dotenv import load_dotenv
from langchain_community.document_loaders import Docx2txtLoader


load_dotenv()


def load_docx(file_path: str):
    """Load a .docx file using Docx2txtLoader."""
    if not file_path:
        raise ValueError("file_path cannot be empty")

    path = Path(file_path)

    if not path.exists():
        raise FileNotFoundError(f"File not found: {file_path}")
    if not path.is_file():
        raise IsADirectoryError(f"Not a file: {file_path}")
    if path.suffix.lower() not in {".doc", ".docx"}:
        raise ValueError("Only .doc and .docx files are supported")


    loader = Docx2txtLoader(str(file_path))
    document = loader.load()
    return document
