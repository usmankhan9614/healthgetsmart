(function(){
var slides=[
{img:'pins/why-your-weight-goes-up-overnight.jpg',cat:'WEIGHT LOSS',title:'Why Your Weight Goes Up Overnight',sub:'It is almost never fat. Here is what the scale is really showing you.',mins:'4 min read',url:'why-your-weight-goes-up-overnight.html'},
{img:'pins/how-to-fall-asleep-fast-9-tips-that-actually-work.jpg',cat:'SLEEP TIPS',title:'How to Fall Asleep Fast: 9 Tips That Actually Work',sub:'Stop staring at the ceiling. These 9 tricks help you drift off in minutes.',mins:'6 min read',url:'how-to-fall-asleep-fast-9-tips-that-actually-work.html'},
{img:'pins/why-belly-fat-is-hard-to-lose.jpg',cat:'WEIGHT LOSS',title:'Why Belly Fat Is Hard to Lose',sub:'The real reasons your stomach is the last place to shrink.',mins:'5 min read',url:'why-belly-fat-is-hard-to-lose.html'},
{img:'pins/why-you-feel-tired-after-sleeping-8-hours.jpg',cat:'SLEEP TIPS',title:'Why You Feel Tired After Sleeping 8 Hours',sub:'Eight hours in bed is not the same as eight hours of deep sleep.',mins:'5 min read',url:'why-you-feel-tired-after-sleeping-8-hours.html'},
{img:'pins/protein-breakfast-ideas-for-weight-loss.jpg',cat:'WEIGHT LOSS',title:'Protein Breakfast Ideas for Weight Loss',sub:'Easy high protein breakfasts that keep you full till lunch.',mins:'4 min read',url:'protein-breakfast-ideas-for-weight-loss.html'}
];
var hero=document.querySelector('.hero');
if(!hero)return;
var style=document.createElement('style');
style.textContent=
'.hero{padding:0!important;overflow:hidden}'+
'#car{position:relative;height:460px;background:#04150e;--mx:50%;--my:50%}'+
'.carSlide{position:absolute;inset:0;display:flex;opacity:0;transition:opacity .9s ease;pointer-events:none}'+
'.carSlide.on{opacity:1;pointer-events:auto}'+
'.carText{flex:1;position:relative;overflow:hidden;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;text-align:left;padding:36px 40px 56px 64px;color:#fff;z-index:2;background:linear-gradient(120deg,#04150e,#0a3524,#0f6b32,#0a3524);background-size:300% 300%;animation:carGrad 12s ease infinite}'+
'@keyframes carGrad{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}'+
'.carText:before{content:"";position:absolute;inset:0;background:radial-gradient(420px circle at var(--mx) var(--my),rgba(126,226,168,.28),transparent 65%);pointer-events:none}'+
'.orb{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(126,226,168,.5),rgba(126,226,168,0) 70%);animation:floatUp linear infinite;pointer-events:none}'+
'@keyframes floatUp{from{transform:translateY(40px);opacity:0}15%{opacity:1}85%{opacity:1}to{transform:translateY(-480px);opacity:0}}'+
'.carText>*{position:relative;z-index:2}'+
'.carSlide.on .carCat{animation:rise .7s ease both}'+
'.carSlide.on h2{animation:rise .7s .12s ease both}'+
'.carSlide.on .carSub{animation:rise .7s .24s ease both}'+
'.carSlide.on .carRow{animation:rise .7s .36s ease both}'+
'@keyframes rise{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:translateY(0)}}'+
'.carCat{background:rgba(15,107,50,.85);border:1px solid #7ee2a8;color:#fff;font-size:12px;font-weight:bold;letter-spacing:2px;padding:8px 16px;border-radius:999px;margin-bottom:16px;cursor:pointer;transition:all .25s;font-family:inherit}'+
'.carCat:hover{background:#7ee2a8;color:#04150e;transform:translateY(-2px);box-shadow:0 8px 22px rgba(126,226,168,.45)}'+
'.carText h2{margin:0 0 14px;font-size:38px;line-height:1.18;color:#fff}'+
'.carSub{margin:0 0 24px;font-size:16px;line-height:1.55;color:rgba(255,255,255,.85)!important;max-width:520px}'+
'.carRow{display:flex;align-items:center;gap:16px;flex-wrap:wrap}'+
'.carBtn{display:inline-block;background:#fff;color:#0f6b32;font-weight:bold;text-decoration:none;padding:13px 30px;border-radius:999px;transition:all .25s}'+
'.carBtn:hover{background:#7ee2a8;color:#04150e;transform:translateY(-2px);box-shadow:0 10px 26px rgba(126,226,168,.5)}'+
'.carMins{color:rgba(255,255,255,.75);font-size:13px;border:1px solid rgba(255,255,255,.35);padding:7px 14px;border-radius:999px}'+
'.carPic{flex:none;width:307px;position:relative;overflow:hidden}'+
'.carImg{position:absolute;inset:0;margin:auto;height:100%;width:auto;max-width:100%;object-fit:contain;transition:transform .35s ease}'+
'#carCount{position:absolute;top:18px;left:18px;z-index:6;color:#fff;background:rgba(3,25,17,.55);border:1px solid rgba(255,255,255,.35);font-size:13px;font-weight:bold;letter-spacing:2px;padding:6px 14px;border-radius:999px}'+
'#carBar{position:absolute;bottom:0;left:0;height:4px;background:#7ee2a8;width:0;z-index:6}'+
'#carBar.run{animation:carBar 4s linear forwards}'+
'@keyframes carBar{from{width:0}to{width:100%}}'+
'#carDots{position:absolute;bottom:16px;left:64px;z-index:5}'+
'#carDots span{display:inline-block;width:10px;height:10px;border-radius:50%;background:rgba(255,255,255,.4);margin-right:7px;cursor:pointer;transition:all .3s}'+
'#carDots span.on{background:#7ee2a8;width:28px;border-radius:999px}'+
'.carArrow{position:absolute;top:50%;transform:translateY(-50%);z-index:5;background:rgba(3,25,17,.55);color:#fff;border:1px solid rgba(255,255,255,.4);width:42px;height:42px;border-radius:50%;font-size:20px;cursor:pointer;transition:all .25s}'+
'.carArrow:hover{background:#7ee2a8;color:#04150e}'+
'#carPrev{left:14px}#carNext{right:14px}'+
'#filterInfo{display:none;align-items:center;gap:14px;flex-wrap:wrap;margin:0 0 18px}'+
'#filterInfo b{color:#0f6b32;font-size:18px}'+
'#showAll{background:#0f6b32;color:#fff;border:none;font-weight:bold;padding:9px 20px;border-radius:999px;cursor:pointer;font-family:inherit}'+
'@media(max-width:760px){#car{height:600px}.carSlide{flex-direction:column-reverse}.carPic{flex:none;height:300px;width:200px;margin:0 auto}.carText{padding:24px 22px 52px;align-items:center;text-align:center}.carText h2{font-size:26px}.carSub{font-size:14px}.carRow{justify-content:center}#carDots{left:0;right:0;text-align:center}.carArrow{display:none}}';
document.head.appendChild(style);
var orbs='';
for(var k=0;k<14;k++){
var sz=14+Math.random()*46;
orbs+='<span class="orb" style="left:'+(Math.random()*92)+'%;bottom:-60px;width:'+sz+'px;height:'+sz+'px;animation-duration:'+(7+Math.random()*8)+'s;animation-delay:'+(Math.random()*8)+'s"></span>';
}
var html='<div id="car">';
slides.forEach(function(s,i){
html+='<div class="carSlide'+(i===0?' on':'')+'"><div class="carText">'+orbs+'<button class="carCat" data-cat="'+s.cat+'">'+s.cat+' &#8250;</button><h2>'+s.title+'</h2><p class="carSub">'+s.sub+'</p><div class="carRow"><a class="carBtn" href="'+s.url+'">Read Article</a><span class="carMins">'+s.mins+'</span></div></div><div class="carPic"><img class="carImg" src="'+s.img+'" alt="'+s.title+'"></div></div>';
});
html+='<div id="carCount">01 / 0'+slides.length+'</div><button class="carArrow" id="carPrev">&#8249;</button><button class="carArrow" id="carNext">&#8250;</button><div id="carDots">';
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
var count=document.getElementById('carCount');
function go(n){
cur=(n+slides.length)%slides.length;
slideEls.forEach(function(el,i){el.classList.toggle('on',i===cur);});
dots.forEach(function(el,i){el.classList.toggle('on',i===cur);});
count.textContent='0'+(cur+1)+' / 0'+slides.length;
bar.classList.remove('run');
void bar.offsetWidth;
bar.classList.add('run');
}
function play(){clearInterval(timer);timer=setInterval(function(){go(cur+1);},4000);}
document.getElementById('carNext').onclick=function(){go(cur+1);play();};
document.getElementById('carPrev').onclick=function(){go(cur-1);play();};
dots.forEach(function(d){d.onclick=function(){go(+d.dataset.i);play();};});
var car=document.getElementById('car');
car.addEventListener('mousemove',function(e){
var r=car.getBoundingClientRect();
var x=(e.clientX-r.left)/r.width;
var y=(e.clientY-r.top)/r.height;
car.style.setProperty('--mx',(x*100)+'%');
car.style.setProperty('--my',(y*100)+'%');
var img=slideEls[cur].querySelector('.carImg');
if(img)img.style.transform='scale(1.04) translate('+((x-.5)*-10)+'px,'+((y-.5)*-8)+'px)';
});
car.addEventListener('mouseenter',function(){clearInterval(timer);bar.style.animationPlayState='paused';});
car.addEventListener('mouseleave',function(){
play();bar.style.animationPlayState='running';
var img=slideEls[cur].querySelector('.carImg');
if(img)img.style.transform='';
});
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