import sys
from pathlib import Path

from langchain_experimental.text_splitter import SemanticChunker


from pipeline.embedding.embedd import embeddings


chunker = SemanticChunker(
    embeddings,
    breakpoint_threshold_type='percentile',
    breakpoint_threshold_amount=90
)

def chunk_documents(text):
    """
    Chunk the documents using the SemanticChunker.

    Args:
        text (str): Text to be chunked.

    Returns:
        list: List of chunked text.
    """
    chunks = chunker.split_text(text)
    return chunks








