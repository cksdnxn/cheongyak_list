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
})();
