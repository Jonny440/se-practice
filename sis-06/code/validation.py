"""Validate quantities independently of basket rules and presentation."""
from decimal import Decimal, InvalidOperation

INVALID = "Choose a positive whole number"


def quantity(raw):
    """Accept finite positive whole numbers, including numeric HTML form text."""
    if isinstance(raw, bool) or raw is None:
        raise ValueError(INVALID)
    text = str(raw).strip()
    if not text or len(text) > 32:
        raise ValueError(INVALID)
    try:
        value = Decimal(text)
    except InvalidOperation:
        raise ValueError(INVALID) from None
    if not value.is_finite() or value <= 0 or value != value.to_integral_value():
        raise ValueError(INVALID)
    if value > 999999999:
        raise ValueError(INVALID)
    return int(value)
