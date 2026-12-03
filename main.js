(function(){
  // Mobile menu
  var mb=document.getElementById('mb'),ul=document.getElementById('menu');
  mb.addEventListener('click',function(){var o=ul.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
  ul.addEventListener('click',function(e){if(e.target.tagName==='A')ul.classList.remove('open')});
  // Tiny offline syntax highlighter (no external libraries)
  var KW={php:'class|extends|public|private|protected|static|function|return|new|echo|if|else|for|isset|empty|global|array|define',
    html:'',css:'',js:'const|let|function|return|async|await|if|throw|new|true|false'};
  function esc(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
  function hl(code,lang){
    var re;
    if(lang==='html')re=/(&lt;!--[\s\S]*?--&gt;)|(&lt;\/?[a-z0-9]+)|("[^"]*")|(\b[a-z-]+(?==))/g;
    else if(lang==='css')re=/(\/\*[\s\S]*?\*\/)|("[^"]*")|(\.[a-z-]+|@media)|(\b[a-z-]+(?=:))|(\d+(rem|px)?)/g;
    else re=new RegExp('(\\/\\/.*|\\/\\*[\\s\\S]*?\\*\\/)|("[^"]*"|\'[^\']*\')|(\\$\\w+)|\\b('+KW[lang]+')\\b|(\\b\\d+\\b)','g');
    var t=esc(code);
    if(lang==='html')return t.replace(re,function(m,a,b,c,d){return a?'<span class="c">'+a+'</span>':b?'<span class="k">'+b+'</span>':c?'<span class="s">'+c+'</span>':'<span class="v">'+d+'</span>'});
    if(lang==='css')return t.replace(re,function(m,a,b,c,d,e){return a?'<span class="c">'+a+'</span>':b?'<span class="s">'+b+'</span>':c?'<span class="k">'+c+'</span>':d?'<span class="v">'+d+'</span>':'<span class="n">'+e+'</span>'});
    return t.replace(re,function(m,a,b,c,d,e){return a?'<span class="c">'+a+'</span>':b?'<span class="s">'+b+'</span>':c?'<span class="v">'+c+'</span>':d?'<span class="k">'+d+'</span>':'<span class="n">'+e+'</span>'});
  }
  document.querySelectorAll('pre code').forEach(function(el){el.innerHTML=hl(el.textContent,el.dataset.lang)});
  // Tabs
  var tabs=document.querySelectorAll('.tabs button'),sn=document.querySelectorAll('.snip');
  tabs.forEach(function(b){b.addEventListener('click',function(){
    tabs.forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b)});
    sn.forEach(function(s){s.classList.toggle('on',s.id===b.dataset.t)})})});
  // Copy
  document.querySelectorAll('.bar button').forEach(function(b){b.addEventListener('click',function(){
    var t=b.closest('.snip').querySelector('code').textContent;
    var done=function(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy'},1200)};
    if(navigator.clipboard)navigator.clipboard.writeText(t).then(done,done);else done()})});
  // Reveal + scrollspy
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});
  document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
  var links=document.querySelectorAll('#menu a'),so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})})},{rootMargin:'-40% 0px -55% 0px'});
  document.querySelectorAll('section[id]').forEach(function(s){so.observe(s)});
  document.getElementById('yr').textContent=new Date().getFullYear();
})();
