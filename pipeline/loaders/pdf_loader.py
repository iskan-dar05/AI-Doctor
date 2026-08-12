import os
from pathlib import Path
from langchain_community.document_loaders import PyPDFLoader
from dotenv import load_dotenv

load_dotenv()


from bs4 import BeautifulSoup



def load_pdf(file_path: str):
    """ load a .pdf file using PDFLoader. """
    if not file_path:
        raise ValueError("file_path cannot be empty")
    
    path = Path(file_path)

    if not path.exists():
        raise FileNotFoundError(f"File not found: {file_path}")
    if not path.is_file():
        raise IsADirectoryError(f"Not a file: {file_path}")

 


    loader = PyPDFLoader(str(file_path))
    document = loader.load()
    return document
