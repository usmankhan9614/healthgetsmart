from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

im = Image.open("logo-dark.png").convert("RGB")
w, h = im.size
print("original size:", w, h)

big = im.resize((2048, int(2048 * h / w)), Image.LANCZOS)
big = big.filter(ImageFilter.UnsharpMask(radius=2, percent=160, threshold=3))
big = ImageEnhance.Contrast(big).enhance(1.06)
big = ImageEnhance.Color(big).enhance(1.05)
big = ImageEnhance.Sharpness(big).enhance(1.8)
big.save("logo-dark-premium.png")

bg = im.getpixel((5, 5))
top = im.crop((0, 0, w, int(h * 0.55)))
mask = top.convert("L").point(lambda p: 255 if p > 45 else 0)
box = mask.getbbox()
icon = top.crop(box)
pad = int(max(icon.size) * 0.24)
s = max(icon.size) + pad * 2
sq = Image.new("RGB", (s, s), bg)
sq.paste(icon, ((s - icon.width) // 2, (s - icon.height) // 2))
sq = sq.resize((1024, 1024), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=2, percent=140, threshold=3))
circle = Image.new("L", (1024, 1024), 0)
ImageDraw.Draw(circle).ellipse([0, 0, 1024, 1024], fill=255)
round_logo = sq.convert("RGBA"); round_logo.putalpha(circle)
round_logo.save("logo-round.png")
round_logo.resize((512, 512), Image.LANCZOS).save("logo-badge.png")
round_logo.resize((256, 256), Image.LANCZOS).save("favicon.png")
round_logo.save("favicon.ico", sizes=[(16,16),(32,32),(48,48),(64,64)])
print("done")



