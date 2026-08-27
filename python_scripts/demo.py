import json
import platform
import sys
from importlib import metadata

PACKAGES = ["colorama", "keyboard", "websockets", "pygetwindow", "pyautogui", "pyperclip"]


def collect_packages():
    versions = {}
    for name in PACKAGES:
        try:
            versions[name] = metadata.version(name)
        except metadata.PackageNotFoundError:
            versions[name] = None
    return versions


def main():
    name = sys.argv[1] if len(sys.argv) > 1 else "мир"
    payload = {
        "message": f"Привет, {name}! Локальный Python на связи.",
        "python": sys.version.split()[0],
        "platform": platform.platform(),
        "executable": sys.executable,
        "packages": collect_packages(),
    }
    print(json.dumps(payload, ensure_ascii=False))


if __name__ == "__main__":
    main()
