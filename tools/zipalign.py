"""Minimal zipalign: store resources.arsc and PNGs uncompressed on 4-byte boundaries."""
import sys, zipfile
src = zipfile.ZipFile(sys.argv[1]); out = zipfile.ZipFile(sys.argv[2], 'w')
for zi in src.infolist():
    data = src.read(zi.filename)
    n = zipfile.ZipInfo(zi.filename, date_time=(2026, 1, 1, 0, 0, 0)); n.external_attr = zi.external_attr
    stored = zi.compress_type == zipfile.ZIP_STORED or zi.filename.endswith(('.arsc', '.png'))
    n.compress_type = zipfile.ZIP_STORED if stored else zipfile.ZIP_DEFLATED
    if stored:
        off = out.fp.tell() + 30 + len(zi.filename.encode())
        n.extra = b'\0' * ((4 - off % 4) % 4)
    out.writestr(n, data)
out.close()
