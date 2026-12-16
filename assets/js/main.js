/* ====== CONFIGURACIÓN: cambia estos datos por los reales de Rinsytek ====== */
const CONFIG={email:'contacto@rinsytek.cl',whatsapp:'56961769722',whatsappTexto:'Hola, quiero conocer las soluciones de Rinsytek',instagram:'https://www.instagram.com/rinsytek.cl/',instagramTexto:'@rinsytek.cl'};
/* ========================================================================= */
document.documentElement.classList.add('js');
document.querySelectorAll('[data-email]').forEach(a=>a.href='mailto:'+CONFIG.email);
document.querySelectorAll('[data-email-text]').forEach(s=>s.textContent=CONFIG.email);
document.querySelectorAll('[data-wa]').forEach(a=>a.href='https://wa.me/'+CONFIG.whatsapp+'?text='+encodeURIComponent(CONFIG.whatsappTexto));
document.querySelectorAll('[data-wa-text]').forEach(s=>s.textContent='+'+CONFIG.whatsapp);
document.querySelectorAll('[data-ig]').forEach(a=>a.href=CONFIG.instagram);
document.querySelectorAll('[data-ig-text]').forEach(s=>s.textContent=CONFIG.instagramTexto);
document.getElementById('yr').textContent=new Date().getFullYear();
const burger=document.querySelector('.burger'),menu=document.getElementById('menu');
burger.addEventListener('click',()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('open')));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
/* Videos reales: escribe la ruta de un MP4 (video/mi-video.mp4) o un enlace de YouTube en data-video de cada .vframe */
document.querySelectorAll('.vframe').forEach(f=>{const src=(f.dataset.video||'').trim();if(!src)return;
 const b=f.querySelector('.vbody');b.innerHTML='';const y=src.match(/(?:youtu\.be\/|v=)([\w-]{11})/);
 if(y){const i=document.createElement('iframe');i.src='https://www.youtube.com/embed/'+y[1];i.allow='accelerometer;autoplay;encrypted-media;picture-in-picture';i.allowFullscreen=true;b.appendChild(i)}
 else{const v=document.createElement('video');v.src=src;v.controls=true;v.playsInline=true;v.preload='metadata';b.appendChild(v)}
 const c=f.querySelector('.vctl');if(c)c.style.display='none'});
document.querySelectorAll('[data-svc]').forEach(a=>a.addEventListener('click',()=>{const s=document.querySelector('select[name=servicio]');if(s)[...s.options].forEach(o=>{if(o.text===a.dataset.svc)s.value=o.text})}));
document.getElementById('cf').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.target);
 const body=`Nombre: ${d.get('nombre')}\nEmpresa: ${d.get('empresa')||'-'}\nCorreo: ${d.get('correo')}\nTeléfono: ${d.get('tel')||'-'}\nInterés: ${d.get('servicio')}\n\n${d.get('msg')}`;
 location.href='mailto:'+CONFIG.email+'?subject='+encodeURIComponent('Consulta desde el sitio web · '+d.get('servicio'))+'&body='+encodeURIComponent(body)});
