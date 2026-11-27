"""
SILKMITRA AI — Sericulture Knowledge Base Service
Queries verified Central Silk Board (CSB) & CSRTI Mysuru technical bulletins and scientific literature.
Enables instant farmer and extension reference for pathologies, rearing norms, and disease prophylaxis.
"""
import json
import logging
from pathlib import Path
from typing import List, Optional
from app.schemas import SericultureKnowledgeItem, KnowledgeBaseResponse

logger = logging.getLogger("silkmitra-knowledge")

DATA_PATH = Path(__file__).resolve().parent.parent / "data" / "knowledge_base" / "sericulture_knowledge_sources.json"

_CACHED_KNOWLEDGE: Optional[List[SericultureKnowledgeItem]] = None

def load_knowledge_base() -> List[SericultureKnowledgeItem]:
    """Loads and in-memory caches verified sericulture knowledge items."""
    global _CACHED_KNOWLEDGE
    if _CACHED_KNOWLEDGE is not None:
        return _CACHED_KNOWLEDGE

    if not DATA_PATH.exists():
        logger.warning(f"Knowledge base file not found at {DATA_PATH}")
        return []

    try:
        with open(DATA_PATH, "r", encoding="utf-8") as f:
            raw_items = json.load(f)
            _CACHED_KNOWLEDGE = [SericultureKnowledgeItem(**item) for item in raw_items]
            logger.info(f"Loaded {len(_CACHED_KNOWLEDGE)} verified sericulture knowledge topics.")
            return _CACHED_KNOWLEDGE
    except Exception as e:
        logger.error(f"Failed to load knowledge base: {e}", exc_info=True)
        return []

def get_all_topics() -> KnowledgeBaseResponse:
    """Returns the full register of verified sericulture topics."""
    items = load_knowledge_base()
    return KnowledgeBaseResponse(total_topics=len(items), topics=items)

def get_topic_by_id(topic_id: str) -> Optional[SericultureKnowledgeItem]:
    """Retrieves a single knowledge item by topic_id."""
    items = load_knowledge_base()
    for item in items:
        if item.topic_id.lower() == topic_id.lower():
            return item
    return None

def query_knowledge(category: Optional[str] = None, search_term: Optional[str] = None) -> KnowledgeBaseResponse:
    """Filters knowledge base by category or free-text search query."""
    items = load_knowledge_base()
    filtered = items

    if category:
        cat_lower = category.lower().strip()
        filtered = [item for item in filtered if cat_lower in item.category.lower()]

    if search_term:
        term_lower = search_term.lower().strip()
        filtered = [
            item for item in filtered
            if term_lower in item.title.lower()
            or term_lower in item.summary.lower()
            or term_lower in item.scientific_rationale.lower()
            or term_lower in item.recommended_practice.lower()
        ]

    return KnowledgeBaseResponse(total_topics=len(filtered), topics=filtered)
