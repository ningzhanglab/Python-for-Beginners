"""Check that the wage survey is the same file as the one on the main Econ101 site.

python scripts/check_survey.py                    compare with the recorded checksum (no network)
python scripts/check_survey.py --source PATH      also compare with the main site's own copy
"""

import argparse
import csv
import hashlib
import io
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SURVEY = ROOT / "data/education-wages.csv"
SHA256 = "6fdf51393c8169d3e7e2de16bd9a8ee62b93c764fd0f462365829462650d6e21"
COLUMNS = ["person_id", "age", "education", "employed", "hours_per_week", "hourly_wage"]


def check_survey(content):
    """Raise ValueError when the survey differs from the approved main-site file."""
    if hashlib.sha256(content).hexdigest() != SHA256:
        raise ValueError("education-wages.csv differs from the approved copy. Copy the file from the main "
                         "Econ101 site again, check the lesson numbers, then update SHA256.")
    rows = list(csv.DictReader(io.StringIO(content.decode("utf-8"))))
    if len(rows) != 600 or list(rows[0]) != COLUMNS:
        raise ValueError("Unexpected survey size or columns.")


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--source", type=Path, help="The main site's public/course-files/education-wages.csv.")
    args = parser.parse_args()
    content = SURVEY.read_bytes()
    check_survey(content)
    if args.source and args.source.read_bytes() != content:
        raise SystemExit("FAIL: the main site's survey differs from this course's copy.")
    print("PASS: wage survey matches " + ("the main site's file." if args.source else "the recorded checksum."))


if __name__ == "__main__":
    main()
