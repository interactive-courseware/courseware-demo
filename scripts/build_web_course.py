"""Copy the editable web lesson into a new, standalone course directory."""
import argparse
import shutil
from pathlib import Path


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("destination", type=Path)
    options = parser.parse_args()
    destination = options.destination.resolve()
    source = Path(__file__).resolve().parents[1] / "_template"
    if destination == source or source in destination.parents:
        parser.error("Choose a destination outside the template")
    if destination.exists() and (not destination.is_dir() or any(destination.iterdir())):
        parser.error("Choose a new or empty destination directory")
    shutil.copytree(source, destination, dirs_exist_ok=True)


if __name__ == "__main__":
    main()
