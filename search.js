(function(){
var style=document.createElement('style');
style.textContent=
'#searchBtn{background:#0f6b32;color:#fff;border:2px solid #7ee2a8;border-radius:999px;height:44px;padding:0 20px;font-size:16px;font-weight:bold;cursor:pointer;margin-left:16px;vertical-align:middle;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 14px rgba(0,0,0,.35)}'+
'#searchBox{display:none;position:fixed;top:84px;left:50%;transform:translateX(-50%);width:min(560px,92vw);background:#fff;border-radius:18px;box-shadow:0 18px 50px rgba(0,0,0,.25);padding:16px;z-index:999}'+
'#searchInput{width:100%;padding:14px 16px;font-size:16px;border:2px solid #0f6b32;border-radius:12px;outline:none;box-sizing:border-box}'+
'#searchResults{max-height:55vh;overflow:auto;margin-top:10px}'+
'#searchResults a{display:block;padding:12px 14px;border-radius:10px;text-decoration:none;color:#16251b;font-weight:bold}'+
'#searchResults a:hover{background:#e9f9ee}'+
'#searchResults p{padding:12px 14px;color:#5a6b5f;margin:0}';
document.head.appendChild(style);

var nav=document.querySelector('header nav');
if(!nav)return;
var btn=document.createElement('button');
btn.id='searchBtn';btn.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/></svg>Search';btn.title='Search articles';
nav.appendChild(btn);

var box=document.createElement('div');
box.id='searchBox';
box.innerHTML='<input id="searchInput" type="text" placeholder="Search articles... e.g. sleep, protein, coffee"><div id="searchResults"></div>';
document.body.appendChild(box);

var input=box.querySelector('#searchInput');
var results=box.querySelector('#searchResults');

function show(list){
if(!list.length){results.innerHTML='<p>No article found. Try another word.</p>';return;}
results.innerHTML=list.slice(0,8).map(function(a){
return '<a href="'+a.url+'">'+a.title+'</a>';
}).join('');
}

btn.onclick=function(){
box.style.display=box.style.display==='block'?'none':'block';
if(box.style.display==='block'){input.focus();show(window.SEARCH_DATA||[]);}
};

document.addEventListener('click',function(e){
if(!box.contains(e.target)&&e.target!==btn)box.style.display='none';
});

input.addEventListener('input',function(){
var q=input.value.toLowerCase().trim();
var data=window.SEARCH_DATA||[];
if(!q){show(data);return;}
var words=q.split(/\s+/);
show(data.filter(function(a){
var t=a.title.toLowerCase();
return words.every(function(w){return t.includes(w);});
}));
});
})();