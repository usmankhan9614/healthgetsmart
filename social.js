(function(){
var links=[
{name:'Pinterest',url:'https://www.pinterest.com/healthgetsmart/',bg:'#E60023',icon:'P'},
{name:'Facebook',url:'https://www.facebook.com/healthgetsmart',bg:'#1877F2',icon:'f'},
{name:'Instagram',url:'https://www.instagram.com/healthgetsmart/',bg:'linear-gradient(45deg,#F58529,#DD2A7B,#8134AF)',icon:'\u25CE'}
];
var style=document.createElement('style');
style.textContent=
'#socialBar{position:fixed;left:0;top:50%;transform:translateY(-50%);z-index:999;display:flex;flex-direction:column;gap:8px}'+
'#socialBar a{display:flex;align-items:center;width:46px;height:46px;border-radius:0 999px 999px 0;color:#fff;text-decoration:none;font-weight:bold;font-size:20px;overflow:hidden;transition:width .3s ease;box-shadow:2px 2px 10px rgba(0,0,0,.25)}'+
'#socialBar a:hover{width:150px}'+
'#socialBar .ic{flex:none;width:46px;text-align:center}'+
'#socialBar .tx{font-size:14px;white-space:nowrap}'+
'@media(max-width:760px){#socialBar{top:auto;bottom:14px;left:50%;transform:translateX(-50%);flex-direction:row}#socialBar a{border-radius:50%}#socialBar a:hover{width:46px}#socialBar .tx{display:none}}';
document.head.appendChild(style);
var bar=document.createElement('div');
bar.id='socialBar';
links.forEach(function(l){
var a=document.createElement('a');
a.href=l.url;
a.target='_blank';
a.rel='noopener';
a.style.background=l.bg;
a.innerHTML='<span class="ic">'+l.icon+'</span><span class="tx">'+l.name+'</span>';
bar.appendChild(a);
});
document.body.appendChild(bar);
})();