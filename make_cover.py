from PIL import Image, ImageDraw, ImageFont
W, H = 1640, 924
img = Image.new('RGB', (W, H), (4, 21, 14))
d = ImageDraw.Draw(img)
for x in range(W):
    g = int(21 + (53 - 21) * x / W)
    d.line([(x, 0), (x, H)], fill=(4, g, 14))
logo = Image.open('logo-round.png').convert('RGBA').resize((380, 380))
img.paste(logo, (W//2 - 190, 120), logo)
f1 = ImageFont.truetype(r'C:\Windows\Fonts\arialbd.ttf', 96)
f2 = ImageFont.truetype(r'C:\Windows\Fonts\arial.ttf', 44)
t1 = 'Health Get Smart'
t2 = 'Sleep better. Lose weight. Feel great.'
d.text(((W - d.textlength(t1, font=f1))//2, 540), t1, font=f1, fill=(255, 255, 255))
d.text(((W - d.textlength(t2, font=f2))//2, 670), t2, font=f2, fill=(126, 226, 168))
img.save('cover.png')
print('ban gayi')
