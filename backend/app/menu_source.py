import httpx
from pydantic import ValidationError

from backend.app.models import MenuPayload, MenuProduct
from backend.app.settings import MENU_SOURCE_URL


class MenuSourceError(Exception):
    pass


def parse_menu_payload(payload: object) -> list[MenuProduct]:
    try:
        menu = MenuPayload.model_validate(payload)
    except ValidationError as error:
        raise MenuSourceError("The official menu endpoint returned an invalid menu structure.") from error
    if not menu.products:
        raise MenuSourceError("The official menu is empty.")
    return menu.products


async def fetch_official_menu() -> list[MenuProduct]:
    try:
        response = await httpx.get(MENU_SOURCE_URL, timeout=10.0)
        response.raise_for_status()
    except httpx.HTTPError as error:
        raise MenuSourceError("The official menu could not be reached. Check the Next.js menu service.") from error
    try:
        payload: object = response.json()
    except ValueError as error:
        raise MenuSourceError("The official menu endpoint did not return valid JSON.") from error
    return parse_menu_payload(payload)
