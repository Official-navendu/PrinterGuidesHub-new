"""
Generates WebP versions of the large images used by the editable pages.

Originals are never modified or deleted. Each optimized file is written next to its
original, and src/data/optimizedImages.json lists every original that has variants,
so src/utils/image.js only rewrites paths whose optimized files really exist.

Run again after adding new product images:  python scripts/optimize-images.py
Requires Pillow (pip install pillow).
"""
import json
import os
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / 'public'
MANIFEST = ROOT / 'src' / 'data' / 'optimizedImages.json'

# variant suffix -> max width (px). '' means "<name>.webp".
PRODUCT_VARIANTS = {'': 900, '-thumb': 400}
BANNER_VARIANTS = {'-768': 768, '-1280': 1280, '-1920': 1920}
SINGLE = {'': None}  # same size, WebP only

GROUPS = [
    # (glob relative to public/, variants, quality)
    ('images/Printer/**/*.png', PRODUCT_VARIANTS, 80),
    ('images/Printer/**/*.jpg', PRODUCT_VARIANTS, 80),
    ('images/categories.png', BANNER_VARIANTS, 80),
    ('images/contact.png', BANNER_VARIANTS, 80),
    ('images/solutions.png', BANNER_VARIANTS, 80),
    ('images/about.png', BANNER_VARIANTS, 80),
    ('images/shop-top-banner.png', BANNER_VARIANTS, 80),
    ('images/TRY.png', SINGLE, 80),
    ('images/hp-partner-banner.png', BANNER_VARIANTS, 80),
    ('images/blog/*.jpg', {'': 1376}, 80),
    ('images/about_hero_person.jpg', SINGLE, 80),
    ('images/auth_hero.jpg', SINGLE, 80),
    ('images/logo-main.png', {'': 400}, 90),
    ('images/cta_printer.webp', {'-800': 800}, 80),
    ('images/brands/hp.png', {'': 600}, 85),
    ('images/brands/canon.jpg', {'': 600}, 85),
    ('images/brands/epson.jpg', {'': 600}, 85),
    ('images/brands/samsung.png', {'': 600}, 85),
]


def convert(src: Path, dest: Path, max_w, quality):
    if dest.exists() and dest.stat().st_mtime >= src.stat().st_mtime:
        return
    im = Image.open(src)
    has_alpha = im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info)
    im = im.convert('RGBA' if has_alpha else 'RGB')
    if max_w and im.width > max_w:
        im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
    im.save(dest, 'WEBP', quality=quality, method=6)


def main():
    manifest = {}
    before = after = 0
    for pattern, variants, quality in GROUPS:
        for src in sorted(PUBLIC.glob(pattern)):
            if any(src.stem.endswith(s) for s in variants if s):
                continue  # skip previously generated variants
            web = '/' + src.relative_to(PUBLIC).as_posix()
            outs = {}
            for suffix, max_w in variants.items():
                dest = src.with_name(f'{src.stem}{suffix}.webp')
                if dest == src:
                    continue
                convert(src, dest, max_w, quality)
                outs[suffix.lstrip('-') or 'default'] = '/' + dest.relative_to(PUBLIC).as_posix()
                after += dest.stat().st_size
            if outs:
                with Image.open(src) as im:
                    w, h = im.size
                manifest[web] = {'w': w, 'h': h, **outs}
                before += src.stat().st_size
    MANIFEST.write_text(json.dumps(manifest, separators=(',', ':'), sort_keys=True), encoding='utf-8')
    print(f'{len(manifest)} images: {before/1048576:.1f} MB originals -> {after/1048576:.1f} MB WebP (all variants)')


if __name__ == '__main__':
    main()
