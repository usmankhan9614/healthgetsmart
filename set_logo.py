import os
count = 0
for f in os.listdir("."):
    if not f.endswith(".html"): continue
    s = open(f, encoding="utf-8").read()
    old = s
    s = s.replace('<link rel="icon" href="favicon.svg" type="image/svg+xml">',
                  '<link rel="icon" href="favicon.ico" sizes="any">\n<link rel="icon" type="image/png" href="favicon.png">\n<link rel="apple-touch-icon" href="logo-round.png">')
    s = s.replace('<a class="logo" href="index.html">🌿 Health Get Smart</a>',
                  '<a class="logo" href="index.html"><img src="logo-badge.png" alt="Health Get Smart logo" width="52" height="52"> Health Get Smart</a>')
    s = s.replace('.logo{font-size:24px;font-weight:bold;color:#0f6b32;text-decoration:none}',
                  '.logo{font-size:24px;font-weight:bold;color:#0f6b32;text-decoration:none;display:inline-flex;align-items:center;gap:10px}.logo img{width:52px;height:52px;border-radius:50%}')
    if s != old:
        open(f, "w", encoding="utf-8").write(s); count += 1; print("updated", f)
print("total files updated:", count)

