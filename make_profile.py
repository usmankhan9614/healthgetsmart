from PIL import Image
logo = Image.open('logo-round.png').convert('RGBA')
size = 1080
canvas = Image.new('RGBA', (size, size), (4, 21, 14, 255))
w = int(size * 0.72)
logo = logo.resize((w, w))
canvas.paste(logo, ((size - w)//2, (size - w)//2), logo)
canvas.convert('RGB').save('logo-profile.png')
print('ban gayi')
