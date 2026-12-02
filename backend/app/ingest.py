import asyncio
import json

from openai import AsyncOpenAI

from backend.app.menu_source import fetch_official_menu
from backend.app.models import MenuProduct
from backend.app.settings import OPENAI_API_KEY, OPENAI_EMBEDDING_MODEL
from backend.app.vector_store import COLLECTION_NAME, get_chroma_client


def menu_document(product: MenuProduct) -> str:
    portions = ", ".join(
        f"{option.label}: ₹{option.price_rupees}"
        for option in product.portion_options
    )
    price = f"₹{product.price_rupees}"
    if portions:
        price = f"Base listing ₹{product.price_rupees}; portion options: {portions}"
    availability = "unconfirmed" if product.available is None else str(product.available).lower()
    vegetarian = "listed as vegetarian" if product.vegetarian is True else "dietary status not confirmed"
    return (
        f"Menu item: {product.name}. Category: {product.category_name}. "
        f"Description: {product.description}. Price: {price}. "
        f"Vegetarian status: {vegetarian}. Availability: {availability}."
    )


def menu_metadata(product: MenuProduct) -> dict[str, str | int]:
    availability = "unconfirmed" if product.available is None else str(product.available).lower()
    return {
        "slug": product.slug,
        "name": product.name,
        "category": product.category,
        "category_name": product.category_name,
        "price_rupees": product.price_rupees,
        "portion_options": json.dumps(
            [option.model_dump(by_alias=True) for option in product.portion_options],
            ensure_ascii=False,
        ),
        "availability": availability,
        "description": product.description,
    }


async def ingest_menu() -> int:
    if not OPENAI_API_KEY:
        raise RuntimeError("OPENAI_API_KEY is required to generate menu embeddings.")

    products = await fetch_official_menu()
    documents = [menu_document(product) for product in products]
    embeddings: list[list[float]] = []
    async with AsyncOpenAI(api_key=OPENAI_API_KEY) as openai_client:
        for start in range(0, len(documents), 32):
            response = await openai_client.embeddings.create(
                model=OPENAI_EMBEDDING_MODEL,
                input=documents[start : start + 32],
            )
            embeddings.extend(item.embedding for item in response.data)

    chroma = get_chroma_client()
    if COLLECTION_NAME in chroma.list_collections():
        chroma.delete_collection(name=COLLECTION_NAME)
    collection = chroma.create_collection(
        name=COLLECTION_NAME,
        metadata={"hnsw:space": "cosine"},
    )
    collection.add(
        ids=[product.slug for product in products],
        documents=documents,
        metadatas=[menu_metadata(product) for product in products],
        embeddings=embeddings,
    )
    return len(products)


if __name__ == "__main__":
    total = asyncio.run(ingest_menu())
    print(f"Indexed {total} official menu products in ChromaDB.")
