(function(){
var slides=[
{img:'pins/why-your-weight-goes-up-overnight.jpg',cat:'WEIGHT LOSS',title:'Why Your Weight Goes Up Overnight',url:'why-your-weight-goes-up-overnight.html'},
{img:'pins/how-to-fall-asleep-fast-9-tips-that-actually-work.jpg',cat:'SLEEP TIPS',title:'How to Fall Asleep Fast: 9 Tips That Actually Work',url:'how-to-fall-asleep-fast-9-tips-that-actually-work.html'},
{img:'pins/why-belly-fat-is-hard-to-lose.jpg',cat:'WEIGHT LOSS',title:'Why Belly Fat Is Hard to Lose',url:'why-belly-fat-is-hard-to-lose.html'},
{img:'pins/why-you-feel-tired-after-sleeping-8-hours.jpg',cat:'SLEEP TIPS',title:'Why You Feel Tired After Sleeping 8 Hours',url:'why-you-feel-tired-after-sleeping-8-hours.html'},
{img:'pins/protein-breakfast-ideas-for-weight-loss.jpg',cat:'WEIGHT LOSS',title:'Protein Breakfast Ideas for Weight Loss',url:'protein-breakfast-ideas-for-weight-loss.html'}
];
var hero=document.querySelector('.hero');
if(!hero)return;
var style=document.createElement('style');
style.textContent=
'.hero{padding:0!important;overflow:hidden}'+
'#car{position:relative;height:460px;background:#04150e}'+
'.carSlide{position:absolute;inset:0;display:flex;opacity:0;transition:opacity .9s ease;pointer-events:none}'+
'.carSlide.on{opacity:1;pointer-events:auto}'+
'.carText{flex:1.15;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;text-align:left;padding:36px 30px 56px 56px;background:linear-gradient(120deg,#04150e 0%,#0a3524 70%,#0f6b32 130%);color:#fff;z-index:2}'+
'.carCat{background:#0f6b32;border:1px solid #7ee2a8;color:#fff;font-size:12px;font-weight:bold;letter-spacing:2px;padding:8px 16px;border-radius:999px;margin-bottom:16px;cursor:pointer;transition:all .25s;font-family:inherit}'+
'.carCat:hover{background:#7ee2a8;color:#04150e;transform:translateY(-2px)}'+
'.carText h2{margin:0 0 22px;font-size:38px;line-height:1.18;color:#fff}'+
'.carBtn{display:inline-block;background:#fff;color:#0f6b32;font-weight:bold;text-decoration:none;padding:13px 30px;border-radius:999px;transition:all .25s}'+
'.carBtn:hover{background:#7ee2a8;color:#04150e;transform:translateY(-2px)}'+
'.carPic{flex:1;position:relative;overflow:hidden}'+
'.carBlur{position:absolute;inset:-40px;width:calc(100% + 80px);height:calc(100% + 80px);object-fit:cover;filter:blur(28px) brightness(.55);animation:carZoom 6s ease forwards}'+
'.carImg{position:absolute;inset:0;margin:auto;height:100%;width:auto;max-width:100%;object-fit:contain;box-shadow:0 0 60px rgba(0,0,0,.6)}'+
'@keyframes carZoom{from{transform:scale(1)}to{transform:scale(1.12)}}'+
'#carBar{position:absolute;bottom:0;left:0;height:4px;background:#7ee2a8;width:0;z-index:6}'+
'#carBar.run{animation:carBar 4s linear forwards}'+
'@keyframes carBar{from{width:0}to{width:100%}}'+
'#carDots{position:absolute;bottom:16px;left:56px;text-align:left;z-index:5}'+
'#carDots span{display:inline-block;width:10px;height:10px;border-radius:50%;background:rgba(255,255,255,.4);margin-right:7px;cursor:pointer;transition:all .3s}'+
'#carDots span.on{background:#7ee2a8;width:28px;border-radius:999px}'+
'.carArrow{position:absolute;top:50%;transform:translateY(-50%);z-index:5;background:rgba(3,25,17,.55);color:#fff;border:1px solid rgba(255,255,255,.4);width:42px;height:42px;border-radius:50%;font-size:20px;cursor:pointer}'+
'#carPrev{left:14px}#carNext{right:14px}'+
'#filterInfo{display:none;align-items:center;gap:14px;flex-wrap:wrap;margin:0 0 18px}'+
'#filterInfo b{color:#0f6b32;font-size:18px}'+
'#showAll{background:#0f6b32;color:#fff;border:none;font-weight:bold;padding:9px 20px;border-radius:999px;cursor:pointer;font-family:inherit}'+
'@media(max-width:760px){#car{height:560px}.carSlide{flex-direction:column-reverse}.carPic{flex:none;height:300px}.carText{padding:24px 22px 52px;align-items:center;text-align:center}.carText h2{font-size:26px}#carDots{left:0;right:0;text-align:center}.carArrow{display:none}}';
document.head.appendChild(style);
var html='<div id="car">';
slides.forEach(function(s,i){
html+='<div class="carSlide'+(i===0?' on':'')+'"><div class="carText"><button class="carCat" data-cat="'+s.cat+'">'+s.cat+' &#8250;</button><h2>'+s.title+'</h2><a class="carBtn" href="'+s.url+'">Read Article</a></div><div class="carPic"><img class="carBlur" src="'+s.img+'" alt=""><img class="carImg" src="'+s.img+'" alt="'+s.title+'"></div></div>';
});
html+='<button class="carArrow" id="carPrev">&#8249;</button><button class="carArrow" id="carNext">&#8250;</button><div id="carDots">';
slides.forEach(function(s,i){html+='<span data-i="'+i+'"'+(i===0?' class="on"':'')+'></span>';});
html+='</div><div id="carBar"></div></div>';
hero.innerHTML=html;
var posts=document.getElementById('posts');
var info=document.createElement('div');
info.id='filterInfo';
posts.parentNode.insertBefore(info,posts);
function filterCat(cat){
var cards=posts.querySelectorAll('.card');
var shown=0;
cards.forEach(function(c){
var span=c.querySelector('span');
var match=span&&span.textContent.trim()===cat;
c.style.display=match?'':'none';
if(match)shown++;
});
info.innerHTML='<b>'+cat+'</b><span>'+shown+' articles</span><button id="showAll">Show All Articles</button>';
info.style.display='flex';
document.getElementById('showAll').onclick=function(){
cards.forEach(function(c){c.style.display='';});
info.style.display='none';
};
posts.scrollIntoView({behavior:'smooth',block:'start'});
}
hero.querySelectorAll('.carCat').forEach(function(b){
b.onclick=function(){filterCat(b.dataset.cat);};
});
var cur=0,timer;
var slideEls=hero.querySelectorAll('.carSlide');
var dots=hero.querySelectorAll('#carDots span');
var bar=document.getElementById('carBar');
function go(n){
cur=(n+slides.length)%slides.length;
slideEls.forEach(function(el,i){el.classList.toggle('on',i===cur);});
dots.forEach(function(el,i){el.classList.toggle('on',i===cur);});
bar.classList.remove('run');
void bar.offsetWidth;
bar.classList.add('run');
}
function play(){clearInterval(timer);timer=setInterval(function(){go(cur+1);},4000);}
document.getElementById('carNext').onclick=function(){go(cur+1);play();};
document.getElementById('carPrev').onclick=function(){go(cur-1);play();};
dots.forEach(function(d){d.onclick=function(){go(+d.dataset.i);play();};});
var car=document.getElementById('car');
car.addEventListener('mouseenter',function(){clearInterval(timer);bar.style.animationPlayState='paused';});
car.addEventListener('mouseleave',function(){play();bar.style.animationPlayState='running';});
var startX=null;
car.addEventListener('touchstart',function(e){startX=e.touches[0].clientX;clearInterval(timer);});
car.addEventListener('touchend',function(e){
if(startX===null)return;
var dx=e.changedTouches[0].clientX-startX;
if(Math.abs(dx)>40)go(cur+(dx<0?1:-1));
startX=null;play();
});
go(0);
play();
})();