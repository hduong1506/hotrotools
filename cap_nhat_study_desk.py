# -*- coding: utf-8 -*-
"""
Study Desk updater
- Extracts the modular Study Desk package into C:\\Users\\DELL\\study-desk by default.
- Backs up any files it will replace.
- Preserves unrelated files.


- Offers Git push only after explicit confirmation.
"""
from pathlib import Path
from datetime import datetime
import base64
import io
import shutil
import subprocess
import zipfile
import sys

DEFAULT_TARGET = Path.home() / "study-desk"
REPOSITORY_URL = "https://github.com/hduong1506/hotrotools.git"
PACKAGE_B64 = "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"

def ask_yes_no(prompt, default=False):
    suffix = " [Y/n] " if default else " [y/N] "
    answer = input(prompt + suffix).strip().lower()
    if not answer:
        return default
    return answer in ("y", "yes", "c", "co")

def main():
    print("=" * 60)
    print(" STUDY DESK - MODULAR UPDATER")
    print("=" * 60)
    target_input = input(f"Thu muc dich [{DEFAULT_TARGET}]: ").strip().strip('"')
    target = Path(target_input).expanduser() if target_input else DEFAULT_TARGET

    if not target.exists() or not target.is_dir():
        print(f"Khong tim thay thu muc: {target}")
        print("Hay giai nen/tao thu muc study-desk truoc, sau do chay lai.")
        return 2

    package_bytes = base64.b64decode(PACKAGE_B64)
    with zipfile.ZipFile(io.BytesIO(package_bytes), "r") as zf:
        members = [m for m in zf.infolist() if not m.is_dir()]
        # Validate archive paths before writing.
        for member in members:
            dest = (target / member.filename).resolve()
            if target.resolve() not in dest.parents and dest != target.resolve():
                raise RuntimeError("Duong dan khong an toan trong goi cap nhat.")

        existing = [target / m.filename for m in members if (target / m.filename).exists()]
        print(f"Se cap nhat {len(members)} file; co {len(existing)} file trung ten.")
        print("Cac file khac trong thu muc se duoc giu nguyen.")

        if not ask_yes_no("Tiep tuc cap nhat?", default=False):
            print("Da huy, khong thay doi file.")
            return 0

        if existing:
            stamp = datetime.now().strftime("%Y%m%d-%H%M%S")
            backup_dir = target / f"_backup_before_update_{stamp}"
            backup_dir.mkdir(parents=True, exist_ok=True)
            for src in existing:
                rel = src.relative_to(target)
                backup = backup_dir / rel
                backup.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(src, backup)
            print(f"Da sao luu file cu tai: {backup_dir}")

        for member in members:
            dest = target / member.filename
            dest.parent.mkdir(parents=True, exist_ok=True)
            with zf.open(member, "r") as source, open(dest, "wb") as output:
                shutil.copyfileobj(source, output)

    print("\\nCap nhat file thanh cong.")
    print(f"Thu muc: {target}")

    if ask_yes_no("Ban co muon day thay doi len GitHub ngay bay gio?", default=False):
        try:
            subprocess.run(["git", "rev-parse", "--is-inside-work-tree"],
                           cwd=target, check=True, capture_output=True, text=True)
        except Exception:
            print("Thu muc nay chua duoc khoi tao Git. Hay chay git init va cau hinh remote truoc.")
            return 0

        try:
            remote = subprocess.run(["git", "remote", "get-url", "origin"],
                                    cwd=target, check=True, capture_output=True, text=True).stdout.strip()
            if remote.rstrip("/") != REPOSITORY_URL.rstrip("/") and remote.rstrip(".git") != REPOSITORY_URL.rstrip(".git"):
                print(f"Remote hien tai: {remote}")
                if not ask_yes_no("Doi origin sang repository hotrotools?", default=False):
                    print("Bo qua Git push.")
                    return 0
                subprocess.run(["git", "remote", "set-url", "origin", REPOSITORY_URL],
                               cwd=target, check=True)
        except subprocess.CalledProcessError:
            subprocess.run(["git", "remote", "add", "origin", REPOSITORY_URL],
                           cwd=target, check=True)

        subprocess.run(["git", "add", "."], cwd=target, check=True)
        status = subprocess.run(["git", "status", "--short"], cwd=target,
                                capture_output=True, text=True).stdout.strip()
        if not status:
            print("Khong co thay doi moi de commit.")
            return 0
        subprocess.run(["git", "commit", "-m", "Update modular Study Desk"],
                       cwd=target, check=True)
        subprocess.run(["git", "push", "-u", "origin", "main"], cwd=target, check=True)
        print("Da day len GitHub.")
    else:
        print("Chua day len GitHub. Khi san sang, chay git add ., git commit va git push.")
    return 0

if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except subprocess.CalledProcessError as exc:
        print(f"Lenh Git that bai: {exc}")
        print("Hay kiem tra Git, dang nhap GitHub va nhanh main.")
        raise SystemExit(1)
    except Exception as exc:
        print(f"Loi: {exc}")
        raise SystemExit(1)