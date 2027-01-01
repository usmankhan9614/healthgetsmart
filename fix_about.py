import re
s = open('about.html', encoding='utf-8').read()
new = '''<h2>Thank you for visiting</h2>
<p>Health Get Smart is free to read, and I plan to keep it that way. Thank you for visiting and reading. Your visits help cover the expenses of running this site, so I can keep researching and writing new guides for you.</p>
'''
s = re.sub(r'<h2>How this site earns money</h2>.*?(?=<h2>)', new, s, flags=re.S)
open('about.html', 'w', encoding='utf-8').write(s)
print('earning wali baat gayi:', 'earns money' not in s and 'earn an income' not in s)
