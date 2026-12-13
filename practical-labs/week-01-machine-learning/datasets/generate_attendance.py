"""Generate a fictional attendance dataset with a reproducible random seed."""
import argparse
import csv
import math
import random
from pathlib import Path

FIELDS = [
    ("ticket_price", "Ticket price (S$)", 0, 30, 5),
    ("friends", "Friends attending", 0, 6, 1),
    ("food", "Free food", 0, 1, 1),
    ("travel_minutes", "Travel time (min)", 5, 80, 1),
    ("duration", "Event duration (min)", 30, 180, 15),
    ("weekend", "Weekend", 0, 1, 1),
    ("interest", "Interest (1–5)", 1, 5, 1),
    ("workload", "Academic workload (1–5)", 1, 5, 1),
    ("category", "Event category", 0, 3, 1),
    ("prior_attendance", "Previous events attended", 0, 5, 1),
]
CATEGORIES = {
    "category": ["Tech", "Social", "Careers", "Arts"],
    "food": ["No", "Yes"],
    "weekend": ["Weekday", "Weekend"],
}


def make_rows(count=720, seed=2026):
    rng = random.Random(seed)
    for _ in range(count):
        price = rng.choices([0, 5, 10, 15, 20, 25, 30], [24, 19, 18, 15, 12, 8, 4])[0]
        friends = rng.choices(range(7), [20, 23, 24, 15, 9, 5, 4])[0]
        food = rng.randrange(2)
        travel = round(rng.triangular(5, 80, 28))
        duration = rng.randrange(30, 181, 15)
        weekend = rng.randrange(2)
        interest = rng.randrange(1, 6)
        workload = rng.randrange(1, 6)
        category = rng.randrange(4)
        prior = rng.choices(range(6), [25, 23, 20, 16, 10, 6])[0]
        # These coefficients express assumptions about fictional students.
        # The Bernoulli draw leaves room for conflicting outcomes at identical inputs.
        log_odds = (
            -0.1 + 0.94 * (interest - 3) + 0.46 * (friends - 2)
            - 0.64 * (workload - 3) - 0.045 * (price - 10)
            - 0.028 * (travel - 30) - 0.006 * (duration - 90)
            + 0.5 * food + 0.3 * weekend + 0.18 * prior
            + [0.1, 0.25, 0.05, -0.2][category]
            - 0.95 * (workload >= 4 and duration >= 120)
        )
        probability = 1 / (1 + math.exp(-log_odds))
        yield (price, friends, food, travel, duration, weekend, interest,
               workload, category, prior, int(rng.random() < probability))


def write_dataset(path, count=720, seed=2026):
    with path.open("w", newline="", encoding="utf-8") as file:
        writer = csv.writer(file, lineterminator="\n")
        writer.writerow([field[0] for field in FIELDS] + ["attended"])
        writer.writerows(make_rows(count, seed))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=Path(__file__).with_name("attendance.csv"))
    parser.add_argument("--rows", type=int, default=720)
    parser.add_argument("--seed", type=int, default=2026)
    args = parser.parse_args()
    if args.rows < 1:
        parser.error("--rows must be positive")
    write_dataset(args.output, args.rows, args.seed)
