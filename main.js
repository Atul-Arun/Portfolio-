// Custom glowing cursor
if (!(('ontouchstart' in window) || navigator.maxTouchPoints > 0)) {
  (function(){
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor hidden';
    document.body.appendChild(cursor);

    let mouseX = 0, mouseY = 0, posX = 0, posY = 0;

    function onMove(e){
      mouseX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
      mouseY = e.clientY || (e.touches && e.touches[0].clientY) || 0;
      cursor.classList.remove('hidden');
    }

    window.addEventListener('mousemove', onMove, {passive:true});
    window.addEventListener('touchstart', onMove, {passive:true});

    function raf(){
      posX += (mouseX - posX) * 0.18;
      posY += (mouseY - posY) * 0.18;
      cursor.style.left = posX + 'px';
      cursor.style.top = posY + 'px';
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // interactive element hover effects
    const interactors = 'a, button, input, textarea, .btn, .card, .site-nav a';
    document.querySelectorAll(interactors).forEach(el=>{
      el.addEventListener('mouseenter', ()=>{
        if (el.tagName === 'A') cursor.classList.add('large');
        else cursor.classList.add('square');
      });
      el.addEventListener('mouseleave', ()=>{
        cursor.classList.remove('large');
        cursor.classList.remove('square');
      });
    });

    // click feedback
    window.addEventListener('mousedown', ()=>{ cursor.style.transform = 'translate(-50%,-50%) scale(0.85)'; });
    window.addEventListener('mouseup', ()=>{ cursor.style.transform = 'translate(-50%,-50%) scale(1)'; });

    // hide when leaving window
    window.addEventListener('mouseout', (e)=>{ if (!e.relatedTarget) cursor.classList.add('hidden'); });
    window.addEventListener('mouseover', ()=>{ cursor.classList.remove('hidden'); });
  })();
}
