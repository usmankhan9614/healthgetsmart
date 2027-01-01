s = open('index.html', encoding='utf-8').read()
if 'social.js' not in s:
    s = s.replace('<script src="search.js"></script>', '<script src="search.js"></script><script src="social.js"></script>')
    open('index.html', 'w', encoding='utf-8').write(s)
print('social.js hai:', 'social.js' in open('index.html', encoding='utf-8').read())
