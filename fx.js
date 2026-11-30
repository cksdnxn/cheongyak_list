// 청약 요약 공통 움직임: 처음 열 때와 탭·필터를 누를 때만 등장 애니메이션을 켠다(1분마다 다시 그릴 때는 켜지 않음)
(function(){
  var b=document.body,t;
  function play(){b.classList.add('anim');clearTimeout(t);t=setTimeout(function(){b.classList.remove('anim')},1100)}
  play();
  document.addEventListener('click',function(e){if(e.target.closest('.tabs,.bar,.yr,.seg'))play()},true);
  // 아래쪽 구역은 화면에 들어올 때 떠오르게
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}})},{threshold:.08});
    document.querySelectorAll('section.band,footer.band,.tip').forEach(function(s){
      if(s.getBoundingClientRect().top>innerHeight*.9){s.classList.add('rv');io.observe(s)}});
  }

  // 클릭한 자리에 짧은 파동
  document.addEventListener('pointerdown',function(e){
    if(e.button)return;var r=document.createElement('span');r.className='rp';r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';
    b.appendChild(r);setTimeout(function(){r.remove()},650);
  },true);
  // 옆에서 보기: 공고 카드에 마우스를 올리면 버튼이 뜨고, 누르면 목록이 왼쪽으로 밀리며 오른쪽 패널에 공고가 열린다
  var list=document.querySelector('#list'),wide=matchMedia('(min-width:900px)');
  if(list&&window.top===window){
    var btn=document.createElement('button');btn.id='sbBtn';btn.type='button';btn.setAttribute('aria-label','옆에서 보기');
    btn.innerHTML='<svg class="ic-o" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2.5" y="3.5" width="15" height="13" rx="2.5"/><path d="M11 3.5v13"/></svg><svg class="ic-x" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="3.5" width="15" height="13" rx="2.5"/><path d="M8 7.5l3 2.5-3 2.5M13.5 3.5v13"/></svg>';
    var side=document.createElement('aside');side.id='side';side.setAttribute('aria-label','공고 옆에서 보기');
    side.innerHTML='<div class="sh"><b id="sdT"></b><a id="sdO">전체 화면</a><button id="sdX" type="button">닫기 ✕</button></div><iframe id="sdF" title="공고 요약"></iframe>';
    b.appendChild(btn);b.appendChild(side);
    var href='',ttl='',hT,cT,cur='';
    // 목록은 1분마다 다시 그려지므로, 보는 중인 공고 표시는 그릴 때마다 다시 붙인다
    function mark(){list.querySelectorAll('.n').forEach(function(c){c.classList.toggle('sel',!!cur&&c.getAttribute('href')===cur)})}
    new MutationObserver(mark).observe(list,{childList:true});
    function place(c){href=c.getAttribute('href');var h=c.querySelector('h2');ttl=h?h.textContent:'';var r=c.getBoundingClientRect();
      btn.style.top=(r.top+scrollY+r.height/2-22)+'px';btn.style.left=(r.right+scrollX-22)+'px';var x=!!cur&&href===cur;btn.classList.toggle('x',x);btn.setAttribute('aria-label',x?'옆 화면 닫기':'옆에서 보기');btn.classList.add('on')}
    function hide(){hT=setTimeout(function(){btn.classList.remove('on')},220)}
    function over(e){var c=e.target.closest&&e.target.closest('.n');if(c&&wide.matches){clearTimeout(hT);place(c)}}
    list.addEventListener('mouseover',over);list.addEventListener('focusin',over);
    list.addEventListener('mouseleave',hide);
    btn.addEventListener('mouseenter',function(){clearTimeout(hT)});btn.addEventListener('mouseleave',hide);
    function open(){if(!href)return;clearTimeout(cT);var f=side.querySelector('#sdF');if(f.getAttribute('src')!==href)f.setAttribute('src',href);
      side.querySelector('#sdT').textContent=ttl;side.querySelector('#sdO').setAttribute('href',href);
      cur=href;mark();b.classList.add('side-open');side.classList.add('on');btn.classList.remove('on')}
    function close(){cur='';mark();btn.classList.remove('on');b.classList.remove('side-open');side.classList.remove('on');cT=setTimeout(function(){side.querySelector('#sdF').removeAttribute('src')},600)}
    btn.addEventListener('click',function(){if(cur&&href===cur)close();else open()});
    side.querySelector('#sdX').addEventListener('click',close);
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&side.classList.contains('on'))close()});
    wide.addEventListener('change',function(){if(!wide.matches)close()});
  }
})();
