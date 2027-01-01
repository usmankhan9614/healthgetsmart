import os
print('carousel.js hai:', os.path.exists('carousel.js'))
s = open('index.html', encoding='utf-8').read()
if 'carousel.js' not in s:
    s = s.replace('<script src="search-data.js">', '<script src="carousel.js"></script><script src="search-data.js">')
    open('index.html', 'w', encoding='utf-8').write(s)
print('done')
