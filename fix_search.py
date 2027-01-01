import re
s = open('search.js', encoding='utf-8').read()
s = s.replace("#searchBtn{background:#0f6b32;color:#fff;border:none;border-radius:50%;width:40px;height:40px;font-size:17px;cursor:pointer;margin-left:16px;vertical-align:middle}",
"#searchBtn{background:#0f6b32;color:#fff;border:2px solid #7ee2a8;border-radius:999px;height:44px;padding:0 20px;font-size:16px;font-weight:bold;cursor:pointer;margin-left:16px;vertical-align:middle;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 14px rgba(0,0,0,.35)}")
s = re.sub(r"btn\.innerHTML='[^']*';", """btn.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/></svg>Search';""", s)
open('search.js', 'w', encoding='utf-8').write(s)
print('done')
