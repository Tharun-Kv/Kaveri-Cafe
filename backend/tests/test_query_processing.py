import unittest

from backend.app.main import _chat_sources, _source_products
from backend.app.models import MenuProduct, MenuPortionOption
from backend.app.query_processing import (
    budget_combinations,
    exact_price_matches,
    extract_budget,
    find_category_products,
    find_product_matches,
    is_menu_overview_query,
)


def make_product(
    slug: str,
    name: str,
    category: str,
    price: int,
    *,
    portions: list[MenuPortionOption] | None = None,
) -> MenuProduct:
    category_names = {
        "morning-tiffins": "Steamed & morning tiffins",
        "dosas": "Crispy dosas",
        "meals": "Traditional platters · meals",
        "rice-specialties": "Rice specialties",
        "hot-beverages": "Hot beverages",
    }
    return MenuProduct(
        slug=slug,
        name=name,
        description="Official menu item.",
        category=category,
        categoryName=category_names[category],
        priceRupees=price,
        image=f"/images/menu/{slug}.webp",
        vegetarian=True,
        available=None,
        portionOptions=portions or [],
    )


PRODUCTS = [
    make_product("idli-one", "Idli (1 Pc)", "morning-tiffins", 20),
    make_product("idli-two", "Idli (2 Pcs)", "morning-tiffins", 40),
    make_product("masala-dosa", "Masala Dosa", "dosas", 70),
    make_product("kali-dosa", "Kali Dosa", "dosas", 50),
    make_product("full-meals", "Kaveri Full Meals", "meals", 90),
    make_product("filter-coffee", "Filter Coffee", "hot-beverages", 20),
    make_product(
        "veg-palav",
        "Veg Palav",
        "rice-specialties",
        50,
        portions=[
            MenuPortionOption(id="half", label="Half", priceRupees=50),
            MenuPortionOption(id="full", label="Full", priceRupees=70),
        ],
    ),
]


class MenuQueryTests(unittest.TestCase):
    def test_exact_product_and_spelling_correction(self) -> None:
        self.assertEqual(
            [product.slug for product in find_product_matches("price of two idlis", PRODUCTS)],
            ["idli-two"],
        )
        self.assertEqual(
            [product.slug for product in find_product_matches("Masla dosa", PRODUCTS)],
            ["masala-dosa"],
        )

    def test_breakfast_category_includes_tiffins_and_dosas(self) -> None:
        matches = find_category_products("What do you have for breakfast?", PRODUCTS)
        self.assertEqual(
            {product.category for product in matches},
            {"morning-tiffins", "dosas"},
        )

    def test_menu_overview_query_is_recognized(self) -> None:
        self.assertTrue(is_menu_overview_query("Show me the current official menu."))
        context, _ = _source_products(
            "Show me the current official menu.",
            "Show me the current official menu.",
            PRODUCTS,
            [],
            None,
            [],
        )
        self.assertEqual(context, PRODUCTS)

    def test_price_query_is_scoped_to_named_product(self) -> None:
        context, sources = _source_products(
            "Is Masala Dosa ₹70?",
            "I have ₹100; suggest something",
            PRODUCTS,
            [],
            None,
            [],
        )
        self.assertEqual([product.slug for product in context], ["masala-dosa"])
        self.assertEqual([product.slug for product in sources], ["masala-dosa"])

    def test_price_filter_and_rice_portion_prices(self) -> None:
        self.assertEqual(
            [product.slug for product in exact_price_matches("Which dosa costs ₹50?", PRODUCTS)],
            ["kali-dosa"],
        )
        rice = next(product for product in PRODUCTS if product.slug == "veg-palav")
        self.assertEqual(
            [(option.label, option.price_rupees) for option in rice.portion_options],
            [("Half", 50), ("Full", 70)],
        )
        self.assertEqual(
            [product.slug for product in exact_price_matches("Which rice is ₹70?", PRODUCTS)],
            ["veg-palav"],
        )
        source = _chat_sources([rice])[0]
        self.assertEqual(
            [(option.label, option.price_rupees) for option in source.portion_options],
            [("Half", 50), ("Full", 70)],
        )
        self.assertIn("portionOptions", source.model_dump(by_alias=True))

    def test_budget_suggestions_respect_budget_and_allow_single_items(self) -> None:
        self.assertEqual(extract_budget("I have ₹100. What can I eat?"), 100)
        suggestions = budget_combinations(PRODUCTS, 100)
        self.assertTrue(suggestions)
        self.assertTrue(all(sum(item.price for item in combo) <= 100 for combo in suggestions))
        under_twenty = budget_combinations(PRODUCTS, 20)
        self.assertTrue(any(len(combo) == 1 for combo in under_twenty))

    def test_unrelated_ingredient_query_does_not_match_products(self) -> None:
        self.assertEqual(find_product_matches("Which dishes are gluten free?", PRODUCTS), [])


if __name__ == "__main__":
    unittest.main()
