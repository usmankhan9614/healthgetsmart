import os, re, csv, io, urllib.request
from PIL import Image, ImageDraw, ImageFont, ImageFilter

SKIP = {"index.html","about.html","contact.html","privacy.html","privacy-policy.html","terms.html","404.html","disclaimer.html"}
os.makedirs("pins", exist_ok=True)
rows = []
IVORY = (247, 243, 234); MINT = (167, 243, 208)

def cat_for(t):
    t = t.lower()
    if any(k in t for k in ["sleep","insomnia","melatonin","magnesium","bedtime","wake up at night","nap","snoring","3 am"]): return "Sleep Better Tips"
    if any(k in t for k in ["belly","visceral","metabolism","cortisol","insulin"]): return "Belly Fat and Metabolism"
    if any(k in t for k in ["morning","habit","sunlight","walk","routine","steps"]): return "Healthy Habits"
    if any(k in t for k in ["protein","fiber","food","eat","nutrition","gut","meal","diet","snack","dinner","breakfast","water","hungry"]): return "Healthy Eating Tips"
    if any(k in t for k in ["stress","energy","focus","fatigue","tired","caffeine","brain","sleepy"]): return "Stress, Energy and Focus"
    return "Weight Loss Tips"

def font(size):
    for p in [r"C:\Windows\Fonts\seguibl.ttf", r"C:\Windows\Fonts\segoeuib.ttf", r"C:\Windows\Fonts\arialbd.ttf"]:
        if os.path.exists(p): return ImageFont.truetype(p, size)
    return ImageFont.load_default()

def spaced(d, text, fnt, y, fill, gap=6):
    widths = [d.textlength(c, font=fnt) for c in text]
    x = (1000 - sum(widths) - gap * (len(text) - 1)) / 2
    for c, w in zip(text, widths):
        d.text((x, y), c, font=fnt, fill=fill); x += w + gap

for f in sorted(os.listdir(".")):
    if not f.endswith(".html") or f in SKIP: continue
    html = open(f, encoding="utf-8", errors="ignore").read()
    mt = re.search(r'og:title" content="([^"]+)"', html)
    mi = re.search(r'og:image" content="([^"]+)"', html)
    md = re.search(r'name="description" content="([^"]+)"', html)
    if not mt or not mi: continue
    title = mt.group(1); desc = md.group(1) if md else title
    cat = cat_for(title)
    url = mi.group(1).split("?")[0] + "?q=85&w=1000&h=1500&fit=crop"
    try:
        im = Image.open(io.BytesIO(urllib.request.urlopen(url, timeout=30).read())).convert("RGB").resize((1000, 1500))
    except Exception as e:
        print("FAIL", f, e); continue
    glass = im.crop((0, 980, 1000, 1408)).filter(ImageFilter.GaussianBlur(28))
    glass = Image.blend(glass, Image.new("RGB", glass.size, (4, 26, 22)), 0.72)
    im.paste(glass, (0, 980))
    gloss = Image.new("RGBA", (1000, 1500), (0, 0, 0, 0))
    gd = ImageDraw.Draw(gloss)
    gd.polygon([(0, 980), (620, 980), (300, 1408), (0, 1408)], fill=(255, 255, 255, 26))
    gd.rectangle([0, 980, 1000, 982], fill=(255, 255, 255, 140))
    im = Image.alpha_composite(im.convert("RGBA"), gloss).convert("RGB")
    d = ImageDraw.Draw(im)
    d.rectangle([60, 1038, 150, 1044], fill=MINT)
    pill_f = font(29); label = cat.upper()
    spaced_label = " ".join(label)
    d.text((60, 1062), spaced_label, font=pill_f, fill=MINT)
    size = 82
    while size > 44:
        tf = font(size); lines, cur = [], ""
        for w in title.split():
            if d.textlength(cur + " " + w, font=tf) < 880: cur = (cur + " " + w).strip()
            else: lines.append(cur); cur = w
        lines.append(cur)
        if 1130 + len(lines) * (size + 12) < 1395: break
        size -= 6
    y = 1130
    for line in lines:
        d.text((60, y), line, font=tf, fill=IVORY); y += size + 12
    hooks = {"Sleep Better Tips": "Save this for tonight", "Healthy Eating Tips": "Save this for your next meal", "Healthy Habits": "Start tomorrow morning", "Belly Fat and Metabolism": "What actually works", "Stress, Energy and Focus": "Feel the difference this week", "Weight Loss Tips": "Simple steps that work"}
    d.text((60, y + 14), hooks.get(cat, "Read the full guide"), font=font(36), fill=MINT)
    d.rounded_rectangle([726, 72, 940, 136], radius=32, fill=IVORY)
    d.text((833, 106), "SAVE THIS", font=font(34), fill=(5, 20, 17), anchor="mm")
    if y < 1330:
        cta = "TAP TO READ >"; cf = font(27); cw = d.textlength(cta, font=cf)
        d.rounded_rectangle([940 - cw - 44, y + 10, 940, y + 62], radius=32, fill=MINT)
        d.text((940 - cw - 28, y + 18), cta, font=cf, fill=(5, 20, 17))
    d.rectangle([0, 1408, 1000, 1500], fill=(5, 12, 11))
    spaced(d, "HEALTHGETSMART.COM", font(38), 1418, IVORY, gap=5)
    logo = Image.open("logo-badge.png").convert("RGBA").resize((150, 150))
    im.paste(logo, (32, 32), logo)
    G = (212, 175, 55)
    d.line([806, 30, 970, 30], fill=G, width=4)
    d.line([970, 30, 970, 194], fill=G, width=4)
    d.line([832, 46, 954, 46], fill=G, width=2)
    d.line([954, 46, 954, 168], fill=G, width=2)
    d.line([30, 1306, 30, 1470], fill=G, width=4)
    d.line([30, 1470, 194, 1470], fill=G, width=4)
    d.line([46, 1332, 46, 1454], fill=G, width=2)
    d.line([46, 1454, 168, 1454], fill=G, width=2)
    out = "pins/" + f.replace(".html", ".jpg")
    im.save(out, quality=92)
    rows.append([title, desc, "https://healthgetsmart.com/" + f, cat, out])
    print("OK", out)

with open("pins/pins.csv", "w", newline="", encoding="utf-8") as fh:
    w = csv.writer(fh); w.writerow(["Title","Description","Link","Board","File"]); w.writerows(rows)
print("Total pins:", len(rows))




