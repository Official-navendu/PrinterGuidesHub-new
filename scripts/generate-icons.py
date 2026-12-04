"""
Generates every favicon / app icon from the official logo (public/images/logo-main.png).

The logo is not square, so it is centred on a square canvas with its proportions preserved.
Browser favicons and Android icons use a transparent background; the Apple touch icon uses
white because iOS renders transparency as black. The maskable icon keeps the logo inside the
80% safe zone so Android launchers can crop it to any shape.

Run after replacing the logo:  python scripts/generate-icons.py   (requires Pillow)
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / 'public'
SOURCE = PUBLIC / 'images' / 'logo-main.png'


def square(logo, size, fill=0.94, background=(0, 0, 0, 0)):
    canvas = Image.new('RGBA', (size, size), background)
    scale = (size * fill) / max(logo.size)
    w, h = max(1, round(logo.width * scale)), max(1, round(logo.height * scale))
    resized = logo.resize((w, h), Image.LANCZOS)
    canvas.alpha_composite(resized, ((size - w) // 2, (size - h) // 2))
    return canvas


def main():
    logo = Image.open(SOURCE).convert('RGBA')
    logo = logo.crop(logo.getbbox())  # trim transparent padding so the mark fills the icon

    outputs = {
        'favicon-16x16.png': square(logo, 16, fill=1.0),
        'favicon-32x32.png': square(logo, 32, fill=1.0),
        'favicon-48x48.png': square(logo, 48, fill=1.0),
        'favicon.png': square(logo, 32, fill=1.0),
        'apple-touch-icon.png': square(logo, 180, fill=0.86, background=(255, 255, 255, 255)),
        'android-chrome-192x192.png': square(logo, 192),
        'android-chrome-512x512.png': square(logo, 512),
        'maskable-icon-512x512.png': square(logo, 512, fill=0.72, background=(255, 255, 255, 255)),
    }
    for name, img in outputs.items():
        img.save(PUBLIC / name, optimize=True)

    # Real multi-resolution ICO (not a renamed PNG), each size rendered from the source.
    ico_sizes = [16, 32, 48, 64]
    base = square(logo, 256, fill=1.0)
    base.save(PUBLIC / 'favicon.ico', format='ICO', sizes=[(s, s) for s in ico_sizes],
              append_images=[square(logo, s, fill=1.0) for s in ico_sizes])
    print('generated', len(outputs) + 1, 'icon files from', SOURCE.relative_to(ROOT))


if __name__ == '__main__':
    main()
