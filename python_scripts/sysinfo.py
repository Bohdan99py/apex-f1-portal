import json
import os
import platform
import shutil
import string
import sys
from datetime import datetime


def drives():
    result = []
    gb = 1024**3
    for letter in string.ascii_uppercase:
        root = f"{letter}:\\"
        if os.path.exists(root):
            try:
                usage = shutil.disk_usage(root)
            except OSError:
                continue
            result.append(
                {
                    "диск": root,
                    "всего_гб": round(usage.total / gb, 1),
                    "свободно_гб": round(usage.free / gb, 1),
                    "занято_процентов": round(usage.used / usage.total * 100, 1),
                }
            )
    return result


def main():
    payload = {
        "ос": platform.platform(),
        "архитектура": platform.machine(),
        "имя_пк": platform.node(),
        "ядер_процессора": os.cpu_count(),
        "python": sys.version.split()[0],
        "время": datetime.now().isoformat(timespec="seconds"),
        "диски": drives(),
    }
    print(json.dumps(payload, ensure_ascii=False))


if __name__ == "__main__":
    main()
