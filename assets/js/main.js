(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var FB={cash:['Cashmere','#E3CBAE',[90,98,45,80,40],'Featherlight warmth with unmatched softness.'],alp:['Alpaca','#C8A27C',[98,88,70,78,55],'Very warm, silky and naturally lanolin free.'],merino:['Merino','#9C8B7A',[80,80,80,92,75],'The all rounder: warm, breathable and resilient.'],silk:['Silk','#F6EDE0',[55,92,60,85,45],'Smooth, cool to the touch and very light.'],cotton:['Fine cotton','#FFFFFF',[45,75,70,70,90],'Soft and easy to wash; less warm.'],bamboo:['Bamboo viscose','#B8C7A6',[45,90,55,88,80],'Silky, cool and gentle on sensitive skin.']};
var SEL=['cash','merino'],AX=['Warmth','Softness','Durability','Breathability','Easy care'];
function pt(i,v){var a=-Math.PI/2+i*2*Math.PI/5,r=v/100*110;return (160+r*Math.cos(a)).toFixed(1)+','+(150+r*Math.sin(a)).toFixed(1);}
function fb(){var g='';[25,50,75,100].forEach(function(l){g+='<polygon points="'+[0,1,2,3,4].map(function(i){return pt(i,l);}).join(' ')+'" fill="none" stroke="#4A4541" stroke-width="1"/>';});
 AX.forEach(function(n,i){var a=-Math.PI/2+i*2*Math.PI/5;g+='<line x1="160" y1="150" x2="'+(160+110*Math.cos(a)).toFixed(1)+'" y2="'+(150+110*Math.sin(a)).toFixed(1)+'" stroke="#4A4541"/><text x="'+(160+134*Math.cos(a)).toFixed(1)+'" y="'+(150+134*Math.sin(a)+4).toFixed(1)+'" text-anchor="middle" font-size="11" fill="#D3C8BE" font-family="sans-serif">'+n+'</text>';});
 SEL.forEach(function(k){var f=FB[k];g+='<polygon points="'+f[2].map(function(v,i){return pt(i,v);}).join(' ')+'" fill="'+f[1]+'" fill-opacity=".28" stroke="'+f[1]+'" stroke-width="2.5"/>';});$('fb-svg').innerHTML=g;
 $('fb-l').innerHTML=SEL.length?SEL.map(function(k){var f=FB[k];return '<li><i style="background:'+f[1]+'"></i><span><b>'+f[0]+'</b>'+f[3]+'</span></li>';}).join(''):'<li><span>Select a fibre to begin.</span></li>';}
if($('fb-svg')){[].slice.call(document.querySelectorAll('#fb-c button')).forEach(function(b){b.addEventListener('click',function(){var k=b.dataset.v,i=SEL.indexOf(k);if(i>=0){SEL.splice(i,1);b.classList.remove('on');}else{if(SEL.length>=3){var old=SEL.shift();document.querySelector('#fb-c button[data-v="'+old+'"]').classList.remove('on');}SEL.push(k);b.classList.add('on');}fb();});});fb();}
var FL=0,EV=0;function cp(){var t=+$('cp-t').value;$('cp-tv').innerHTML=t+'&deg;C';$('cp-m').style.height=Math.max(8,(t-8)/20*100)+'%';var cold=(22-t)+FL*3+(EV===2?-2:EV===1?-3:0);
 var w=cold>9?'Heavyweight':cold>4?'Midweight':'Lightweight',f=cold>9?'alpaca or cashmere':cold>4?'cashmere blend':EV===1?'merino':'fine merino or bamboo',len=EV===2?'loose crew, soft cuff':cold>7?'mid calf':'crew';
 $('cp-n').textContent=w+' '+f.split(' or ')[0];$('cp-l').innerHTML='<dt>Weight</dt><dd>'+w+'</dd><dt>Fibre</dt><dd>'+f.replace(/^./,function(c){return c.toUpperCase();})+'</dd><dt>Length</dt><dd>'+len.replace(/^./,function(c){return c.toUpperCase();})+'</dd><dt>Sole</dt><dd>'+(FL>0&&EV!==2?'Silicone grip dots':'Plain, soft knit')+'</dd>';
 var ex=[['A throw over the knees','A warm drink in reach'],['An apron and a wooden floor rug','Slippers by the oven'],['Loose cuffs and a cool bedroom','A hot water bottle at the foot of the bed'],['A blanket fort','Popcorn, obviously']][EV];$('cp-x').textContent='Extra comfort: '+(cold>6?ex[0]:ex[1]).toLowerCase()+'.';}
function grp(id,fn,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.addEventListener('click',function(){fn(x.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(y){y.classList.toggle('on',y===x);});cb();});});}
if($('cp-t')){$('cp-t').addEventListener('input',cp);grp('cp-f',function(v){FL=+v;},cp);grp('cp-e',function(v){EV=+v;},cp);cp();}
})();
