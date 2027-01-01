import os
skip = {'index.html','about.html','contact.html','privacy.html','disclaimer.html','404.html'}
box = '''
<div style="margin:36px 0 8px;padding:20px 22px;background:rgba(255,255,255,.65);border:1px solid rgba(255,255,255,.8);border-radius:18px">
<p style="margin:0 0 6px;font-size:13px;letter-spacing:1px;color:#0f6b32;font-weight:bold">WRITTEN BY</p>
<p style="margin:0 0 6px;font-size:18px;font-weight:bold;color:#16251b">Usman Ali Khan</p>
<p style="margin:0;font-size:15px;color:#4a5d50">Founder of Health Get Smart. I research everyday health habits and turn them into simple steps you can actually follow. This article is for general information and is not medical advice. <a href="about.html" style="color:#0f6b32;font-weight:bold">More about me</a></p>
</div>
'''
done = 0
for f in os.listdir('.'):
    if f.endswith('.html') and f not in skip:
        s = open(f, encoding='utf-8').read()
        s = s.replace('"name":"Alex"', '"name":"Usman Ali Khan"')
        if 'WRITTEN BY' not in s and '</article>' in s:
            s = s.replace('</article>', box + '</article>', 1)
            done += 1
        open(f, 'w', encoding='utf-8').write(s)
print('articles me naam lag gaya:', done)
