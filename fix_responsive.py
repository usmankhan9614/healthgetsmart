s = open('index.html', encoding='utf-8').read()
if 'name="viewport"' not in s:
    s = s.replace('<head>', '<head><meta name="viewport" content="width=device-width, initial-scale=1">')
css = """
html,body{overflow-x:hidden}
img{max-width:100%}
@media(max-width:1180px){
header,.hero,.section,footer{margin-left:16px;margin-right:16px}
.section{padding:0}
}
@media(max-width:1024px){
.grid{grid-template-columns:repeat(2,1fr)}
.hero h1{font-size:38px}
#car{height:420px!important}
.carText{padding:30px 26px 52px 40px!important}
.carText h2{font-size:30px!important}
.carPic{width:280px!important}
}
@media(max-width:820px){
header{flex-wrap:wrap;gap:10px;justify-content:center;text-align:center;padding:14px 16px}
nav{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 16px}
nav a{margin-left:0}
.logo{font-size:21px}
.logo img{width:44px;height:44px}
.section h2{font-size:26px}
}
@media(max-width:640px){
.grid{grid-template-columns:1fr;gap:16px}
.card img{height:190px}
.card div{padding:18px}
.card h3{font-size:19px}
.hero{border-radius:22px}
footer{padding:22px 14px}
}
@media(max-width:400px){
.logo{font-size:18px}
.logo img{width:38px;height:38px}
nav a{font-size:13px}
.section h2{font-size:23px}
.card img{height:170px}
}
"""
if 'overflow-x:hidden' not in s:
    s = s.replace('</style>', css + '</style>', 1)
open('index.html', 'w', encoding='utf-8').write(s)
print('responsive lag gaya:', 'overflow-x:hidden' in s)
