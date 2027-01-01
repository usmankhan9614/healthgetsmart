import re
s = open('index.html', encoding='utf-8').read()
m = re.search(r'<style.*?>(.*?)</style>', s, re.S)
print(m.group(1))
