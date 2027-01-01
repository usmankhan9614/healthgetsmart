import re
s = open('about.html', encoding='utf-8').read()
new = '''<h1>About Health Get Smart</h1>
<p>Hi, I am <strong>Usman Ali Khan</strong>, the person behind Health Get Smart.</p>
<p>I started this site for a simple reason: sleep and weight are the two problems almost everyone around me struggles with, and almost nobody gets a straight answer. Search online and you find extreme diets, expensive supplements, and advice that contradicts itself from one page to the next. Most people do not need more information. They need someone to explain what actually works, in plain words, and give them a step small enough to start today.</p>
<p>That is what I try to do here. Every guide on this site focuses on one real problem, like waking up at 3 AM, craving sugar at night, or feeling tired after a full night of sleep, and breaks it down into causes you can understand and habits you can actually keep. No crash diets. No miracle products. Just steady, sensible changes, explained honestly, because motivation lasts longer when the advice feels doable.</p>
<h2>How I write these guides</h2>
<p>I am not a doctor, and I do not pretend to be one. Before writing, I research each topic using guidance from trusted public health sources such as the WHO, NHS, and CDC, then I rewrite it in simple language with clear numbers and practical steps. If something is uncertain or depends on your personal health, I say so, and I point you to a doctor instead of guessing.</p>
<h2>Thank you for visiting</h2>
<p>Health Get Smart is free to read, and I plan to keep it that way. Thank you for visiting and reading. Your visits help cover the expenses of running this site, so I can keep researching and writing new guides for you.</p>
<h2>What you will find here</h2>
<p>Practical guides on falling asleep faster, sleeping through the night, losing weight in a way you can sustain, and building daily habits around food, walking, water, and rest.</p>
<p>Health Get Smart is for general education only and is not medical advice. Always talk to your doctor about your personal health, especially if a problem keeps coming back.</p>
<p>Questions, corrections, or a topic you want covered? Reach me through the <a href="contact.html">contact page</a>. I read every message.</p>
'''
s2 = re.sub(r'<h1>About Us</h1>.*?(?=</div></div></div>)', new, s, flags=re.S)
open('about.html', 'w', encoding='utf-8').write(s2)
print('naya about laga:', 'Usman Ali Khan' in s2)
