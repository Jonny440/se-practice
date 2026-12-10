"""A pure inventory transfer: all rejected requests preserve state."""
from dataclasses import dataclass
from validation import quantity


@dataclass(frozen=True)
class Basket:
    stock: int = 5
    basket: int = 0

    def __post_init__(self):
        if any(type(n) is not int or n < 0 for n in (self.stock, self.basket)):
            raise ValueError("Stock and basket must be nonnegative whole numbers")


def add(state, raw):
    try:
        amount = quantity(raw)
    except ValueError as error:
        return state, str(error)
    if amount > state.stock:
        return state, "Not enough stock"
    return Basket(state.stock - amount, state.basket + amount), "Added"
