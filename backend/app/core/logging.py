"""Logging setup using Loguru."""

import sys

from loguru import logger


def setup_logging(level: str) -> None:
    logger.remove()  # Drop the default handler so lines are not printed twice.
    logger.add(sys.stdout, level=level.upper())
