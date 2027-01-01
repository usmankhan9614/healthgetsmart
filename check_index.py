s = open('index.html', encoding='utf-8').read()
i = s.find('const images')
j = s.find('];', i)
print(s[j:j+3000])
