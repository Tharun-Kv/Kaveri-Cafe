from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


class MenuPortionOption(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="ignore")

    id: str
    label: str
    price_rupees: int = Field(alias="priceRupees", ge=0)


class MenuProduct(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="ignore")

    slug: str
    name: str
    description: str
    category: str
    category_name: str = Field(alias="categoryName")
    price_rupees: int = Field(alias="priceRupees", ge=0)
    portion_options: list[MenuPortionOption] = Field(default_factory=list, alias="portionOptions")
    vegetarian: bool | None = None
    available: bool | None = None
    image: str


class MenuPayload(BaseModel):
    products: list[MenuProduct]


class ChatHistoryMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(min_length=1, max_length=1000)


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=1000)
    history: list[ChatHistoryMessage] = Field(default_factory=list, max_length=8)


class ChatSource(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="ignore")

    slug: str
    product: str
    category: str
    price: int
    portion_options: list[MenuPortionOption] = Field(default_factory=list, alias="portionOptions")
    available: bool | None


class ChatResponse(BaseModel):
    answer: str
    sources: list[ChatSource]
