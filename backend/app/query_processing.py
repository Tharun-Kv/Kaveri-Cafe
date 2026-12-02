import itertools
import re
from dataclasses import dataclass
from difflib import SequenceMatcher

from backend.app.models import MenuProduct

STOP_WORDS = {
    "a", "an", "and", "are", "about", "can", "do", "does", "for", "have", "how",
    "i", "is", "it", "me", "of", "on", "please", "price", "show", "the", "to",
    "what", "with", "you", "your", "cost", "much", "tell",
}
MEASURE_WORDS = {"pc", "pcs", "piece", "pieces"}
WORD_REPLACEMENTS = {
    "one": "1",
    "two": "2",
    "three": "3",
    "dosas": "dosa",
    "vadas": "vada",
    "idlis": "idli",
    "vadai": "vada",
    "pooris": "poori",
}

CATEGORY_TERMS: dict[str, set[str]] = {
    "morning-tiffins": {"breakfast", "morning", "tiffin", "idli", "vada"},
    "dosas": {"dosa", "crispy"},
    "meals": {"meal", "meals", "thali", "platter"},
    "rice-specialties": {"rice", "specialties", "specialty", "portion", "portions"},
    "savory-snacks": {"snack", "snacks", "savoury", "savory", "savouries"},
    "hot-beverages": {"coffee", "tea", "beverage", "beverages", "drink", "drinks"},
}
MENU_OVERVIEW_TERMS = {"menu", "categories"}


@dataclass(frozen=True)
class BudgetItem:
    product: MenuProduct
    price: int
    portion: str | None = None


def normalize_query(text: str) -> list[str]:
    normalized = text.lower().replace("’", "'")
    for source, target in WORD_REPLACEMENTS.items():
        normalized = re.sub(rf"\b{re.escape(source)}\b", target, normalized)
    return [
        token
        for token in re.findall(r"[\w]+", normalized, flags=re.UNICODE)
        if token not in STOP_WORDS
    ]


def _core_product_tokens(product: MenuProduct) -> list[str]:
    return [
        token
        for token in normalize_query(product.name)
        if token not in MEASURE_WORDS
    ]


def _product_match_score(query_tokens: list[str], product: MenuProduct) -> float:
    core_tokens = _core_product_tokens(product)
    if not core_tokens:
        return 0.0
    query_set = set(query_tokens)
    matched = 0
    for token in core_tokens:
        if token in query_set:
            matched += 1
            continue
        if len(token) >= 4 and any(
            SequenceMatcher(None, token, query_token).ratio() >= 0.78
            for query_token in query_tokens
            if len(query_token) >= 4
        ):
            matched += 1
    return matched / len(core_tokens)


def find_product_matches(
    query: str,
    products: list[MenuProduct],
    *,
    threshold: float = 0.62,
    limit: int = 6,
) -> list[MenuProduct]:
    tokens = normalize_query(query)
    scored = [
        (_product_match_score(tokens, product), product)
        for product in products
    ]
    scored = [(score, product) for score, product in scored if score >= threshold]
    scored.sort(key=lambda result: (-result[0], result[1].name))
    if not scored:
        return []
    best_score = scored[0][0]
    if best_score >= 0.9:
        scored = [result for result in scored if result[0] >= max(0.9, best_score - 0.05)]
    return [product for _, product in scored[:limit]]


def find_category_products(query: str, products: list[MenuProduct]) -> list[MenuProduct]:
    tokens = set(normalize_query(query))
    matched_categories = {
        category
        for category, terms in CATEGORY_TERMS.items()
        if tokens.intersection(terms)
    }
    if not matched_categories:
        return []
    if "morning-tiffins" in matched_categories and tokens.intersection({"breakfast", "morning"}):
        matched_categories.add("dosas")
    return [product for product in products if product.category in matched_categories]


def is_menu_overview_query(query: str) -> bool:
    return bool(set(normalize_query(query)).intersection(MENU_OVERVIEW_TERMS))


def extract_budget(query: str) -> int | None:
    text = query.lower().replace(",", "")
    if not re.search(r"\b(under|within|budget|have|spend|eat|recommend|suggest)\b", text):
        return None
    patterns = (
        r"(?:₹|rs\.?\s*|rupees?\s*)(\d{1,5})",
        r"\b(?:under|within|budget(?:\s+is)?|for)\s+(\d{1,5})\b",
    )
    for pattern in patterns:
        match = re.search(pattern, text)
        if match:
            return int(match.group(1))
    return None


def exact_price_matches(query: str, products: list[MenuProduct]) -> list[MenuProduct]:
    text = query.lower().replace(",", "")
    if re.search(r"\b(under|within|budget|have|spend|eat|recommend|suggest)\b", text):
        return []
    amount_match = re.search(r"(?:₹|rs\.?\s*|rupees?\s*)(\d{1,5})", text)
    if not amount_match:
        amount_match = re.search(r"\b(?:cost|costs|price|priced)\s*(?:at|of|is)?\s*(\d{1,5})\b", text)
    if not amount_match:
        return []
    amount = int(amount_match.group(1))
    query_tokens = set(normalize_query(query))
    category_matches = {
        category
        for category, terms in CATEGORY_TERMS.items()
        if query_tokens.intersection(terms)
    }
    matches = [
        product
        for product in products
        if product.price_rupees == amount
        or any(option.price_rupees == amount for option in product.portion_options)
    ]
    if category_matches:
        matches = [product for product in matches if product.category in category_matches]
    return matches


def budget_combinations(
    products: list[MenuProduct],
    budget: int,
    *,
    limit: int = 3,
) -> list[list[BudgetItem]]:
    choices: list[BudgetItem] = []
    for product in products:
        if product.available is False:
            continue
        if product.portion_options:
            choices.extend(
                BudgetItem(product, option.price_rupees, option.label)
                for option in product.portion_options
            )
        else:
            choices.append(BudgetItem(product, product.price_rupees))

    combinations: list[tuple[tuple[BudgetItem, ...], tuple[int, int, int]]] = []
    for size in (1, 2, 3):
        for group in itertools.combinations(choices, size):
            if len({item.product.slug for item in group}) != size:
                continue
            total = sum(item.price for item in group)
            if total > budget:
                continue
            has_main = any(item.product.category != "hot-beverages" for item in group)
            has_beverage = any(item.product.category == "hot-beverages" for item in group)
            score = (int(has_main and has_beverage), total, -size)
            combinations.append((group, score))

    combinations.sort(key=lambda item: item[1], reverse=True)
    return [list(group) for group, _ in combinations[:limit]]
