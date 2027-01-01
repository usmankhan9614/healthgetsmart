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
'#car{position:relative;height:440px;background:#06231a}'+
'.carSlide{position:absolute;inset:0;opacity:0;transition:opacity .9s ease;pointer-events:none}'+
'.carSlide.on{opacity:1;pointer-events:auto}'+
'.carSlide img{width:100%;height:100%;object-fit:cover;object-position:center 30%;display:block}'+
'.carShade{position:absolute;inset:0;background:linear-gradient(to top,rgba(3,25,17,.92) 0%,rgba(3,25,17,.35) 55%,rgba(3,25,17,0) 100%)}'+
'.carText{position:absolute;left:0;right:0;bottom:0;padding:28px 24px 52px;text-align:center;color:#fff}'+
'.carCat{display:inline-block;background:#0f6b32;border:1px solid #7ee2a8;color:#fff;font-size:12px;font-weight:bold;letter-spacing:2px;padding:6px 14px;border-radius:999px;margin-bottom:12px}'+
'.carText h2{margin:0 auto 16px;max-width:760px;font-size:34px;line-height:1.2;color:#fff}'+
'.carBtn{display:inline-block;background:#fff;color:#0f6b32;font-weight:bold;text-decoration:none;padding:12px 26px;border-radius:999px}'+
'#carDots{position:absolute;bottom:18px;left:0;right:0;text-align:center;z-index:5}'+
'#carDots span{display:inline-block;width:10px;height:10px;border-radius:50%;background:rgba(255,255,255,.45);margin:0 5px;cursor:pointer;transition:all .3s}'+
'#carDots span.on{background:#7ee2a8;width:28px;border-radius:999px}'+
'.carArrow{position:absolute;top:50%;transform:translateY(-50%);z-index:5;background:rgba(3,25,17,.55);color:#fff;border:1px solid rgba(255,255,255,.4);width:42px;height:42px;border-radius:50%;font-size:20px;cursor:pointer}'+
'#carPrev{left:14px}#carNext{right:14px}'+
'@media(max-width:640px){#car{height:380px}.carText h2{font-size:25px}.carArrow{display:none}}';
document.head.appendChild(style);
var html='<div id="car">';
slides.forEach(function(s,i){
html+='<div class="carSlide'+(i===0?' on':'')+'"><img src="'+s.img+'" alt="'+s.title+'"><div class="carShade"></div><div class="carText"><span class="carCat">'+s.cat+'</span><h2>'+s.title+'</h2><a class="carBtn" href="'+s.url+'">Read Article</a></div></div>';
});
html+='<button class="carArrow" id="carPrev">&#8249;</button><button class="carArrow" id="carNext">&#8250;</button><div id="carDots">';
slides.forEach(function(s,i){html+='<span data-i="'+i+'"'+(i===0?' class="on"':'')+'></span>';});
html+='</div></div>';
hero.innerHTML=html;
var cur=0,timer;
var slideEls=hero.querySelectorAll('.carSlide');
var dots=hero.querySelectorAll('#carDots span');
function go(n){
cur=(n+slides.length)%slides.length;
slideEls.forEach(function(el,i){el.classList.toggle('on',i===cur);});
dots.forEach(function(el,i){el.classList.toggle('on',i===cur);});
}
function play(){clearInterval(timer);timer=setInterval(function(){go(cur+1);},4000);}
document.getElementById('carNext').onclick=function(){go(cur+1);play();};
document.getElementById('carPrev').onclick=function(){go(cur-1);play();};
dots.forEach(function(d){d.onclick=function(){go(+d.dataset.i);play();};});
var car=document.getElementById('car');
car.addEventListener('mouseenter',function(){clearInterval(timer);});
car.addEventListener('mouseleave',play);
var startX=null;
car.addEventListener('touchstart',function(e){startX=e.touches[0].clientX;clearInterval(timer);});
car.addEventListener('touchend',function(e){
if(startX===null)return;
var dx=e.changedTouches[0].clientX-startX;
if(Math.abs(dx)>40)go(cur+(dx<0?1:-1));
startX=null;play();
});
play();
})();