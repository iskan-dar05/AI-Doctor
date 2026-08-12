import os
import sys
from pathlib import Path


from .loaders.pdf_loader import load_pdf
from .loaders.docx_loader import load_docx
from .chunking.chunking import chunk_documents

# Use the data directory relative to this script (pipeline/data)
DATA_FOLDER = os.path.join(os.path.dirname(__file__), "data")

folder_content = ["symptoms", "treatment", "prevention", "diagnosis", "drugs"]



for folder in folder_content:
    directory_path = os.path.join(DATA_FOLDER, folder)
    print(f"Loading documents from directory: {directory_path}")

    if os.path.exists(directory_path):
        directory_list = os.listdir(directory_path)
        print("Loading documents from directory:", directory_path)
        if len(directory_list) < 1:
            print(f"No files found in directory: {directory_path}")

    for file_name in directory_list:
        file_path = os.path.join(directory_path, file_name)
        if not os.path.isfile(file_path):
            raise IsADirectoryError(f"Not a file: {file_path}")
        if file_name.lower().endswith(".pdf"):
            contents = load_pdf(file_path)
            for i, doc in enumerate(contents):
                print(f"Document {i + 1} from {file_path}: {doc.page_content[:100]}...")
                print(f"Metadata: {doc.metadata}")

            
                # chunking the documents 
                chunks = chunk_documents(doc.page_content)
                print(f"Semenatc chunks: {len(chunks)}.")
        else if file_name.lower().endswith(".docx") or file_name.lower().endswith(".doc"):
            contents = load_docx(file_path)
            for i, doc in enumerate(contents):
                print(f"Document {i + 1} from {file_path}: {doc.page_content[:100]}...")
                print(f"Metadata: {doc.metadata}")

            
                # chunking the documents 
                chunks = chunk_documents(doc.page_content)
                print(f"Semenatc chunks: {len(chunks)}.")
        else if file_name.lower().endswith(".txt") or file_name.lower().endswith(".text"):
            contents = load_txt(file_path)
            for i, doc in enumerate(contents):
                print(f"Document {i + 1} from {file_path}: {doc.page_content[:100]}...")
                print(f"Metadata: {doc.metadata}")

            
                # chunking the documents 
                chunks = chunk_documents(doc.page_content)
                print(f"Semenatc chunks: {len(chunks)}.")
        
             

