s = open('make_pins.py', encoding='utf-8').read()
old = 'd.rounded_rectangle([6, 6, 993, 1493], radius=64, outline=(212,175,55), width=4)'
new = '\n    '.join([
 'G = (212, 175, 55)',
 'd.line([806, 30, 970, 30], fill=G, width=4)',
 'd.line([970, 30, 970, 194], fill=G, width=4)',
 'd.line([832, 46, 954, 46], fill=G, width=2)',
 'd.line([954, 46, 954, 168], fill=G, width=2)',
 'd.line([30, 1306, 30, 1470], fill=G, width=4)',
 'd.line([30, 1470, 194, 1470], fill=G, width=4)',
 'd.line([46, 1332, 46, 1454], fill=G, width=2)',
 'd.line([46, 1454, 168, 1454], fill=G, width=2)',
])
s = s.replace(old, new)
open('make_pins.py', 'w', encoding='utf-8').write(s)
print('done')
