import os
from pathlib import Path
from langchain_community.document_loaders import TextLoader
from dotenv import load_dotenv


load_dotenv()


def load_txt_files_from_directory(directory_path: str):
    """ load a .txt file using TextLoader. """
    if not file_path:
        raise ValueError("file_path cannot be empty")
    
    path = Path(file_path)

    if not path.exists():
        raise FileNotFoundError(f"File not found: {file_path}")
    if not path.is_file():
        raise IsADirectoryError(f"Not a file: {file_path}")

   

    loader = TextLoader(str(file_path), encoding="utf-8")
        
    document = loader.load()
    return document
