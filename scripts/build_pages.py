"""Copy only static, public site files to a dedicated Pages artifact."""
from pathlib import Path
from shutil import copy2,copytree
import sys
root=Path(__file__).resolve().parents[1]
dest=root/"_site"
if dest.exists():
    raise SystemExit("_site already exists; remove only this generated build folder and retry.")
dest.mkdir()
ext={".html",".css",".js",".webp",".png",".jpg",".jpeg",".svg",".ico",".woff",".woff2",".txt",".json",".xml"}
for p in root.iterdir():
    if p.is_file() and not p.is_symlink() and p.suffix.lower() in ext and not p.name.startswith("."):
        copy2(p,dest/p.name)
for name in ("assets","generated"):
    src=root/name
    if src.is_dir():
        target=dest/name
        target.mkdir()
        for path in src.rglob("*"):
            if path.is_file() and not path.is_symlink() and path.suffix.lower() in ext:
                rel=path.relative_to(src)
                if any(x.startswith(".") for x in rel.parts): continue
                new=target/rel; new.parent.mkdir(parents=True,exist_ok=True);copy2(path,new)
(dest/".nojekyll").touch()
for name in ["index.html","app.js","style.css","generated/atlas-updates.js","live-updates.js","live-updates.css"]:
    if not (dest/name).is_file():raise SystemExit(f"Missing required asset: {name}")
print("Pages artifact ready:",dest)
