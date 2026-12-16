const modal=document.querySelector('dialog'), pic=modal.querySelector('img'), controls=modal.querySelectorAll('button');
let files,index,title;
function showPage(step){
 index=(index+step+files.length)%files.length;
 pic.src='vista'+files[index]+'.jpg';
 pic.alt=title+' · Extracto '+(index+1);
 modal.querySelector('strong').textContent=title;
 modal.querySelector('small').textContent=files.length>1?'Orden '+(index+1)+' de '+files.length:'Extracto del documento';
 controls[1].hidden=controls[2].hidden=files.length===1;
}
controls[0].onclick=()=>modal.close();
controls[1].onclick=()=>showPage(-1);
controls[2].onclick=()=>showPage(1);
pic.oncontextmenu=e=>e.preventDefault();
modal.onkeydown=e=>{if(e.key==='ArrowRight')showPage(1);if(e.key==='ArrowLeft')showPage(-1)};
modal.onclick=e=>{if(e.target===modal)modal.close()};
const entries=[['RENIEC',[3,4,5],'Ver 3 órdenes de servicio'],['Grupo Estrategia',[1],'Ver funciones acreditadas'],['MIDIS',[2],'Ver objeto contractual'],['50+1',[0],'Ver certificado']];
document.querySelectorAll('#experiencia article').forEach((a,i)=>{
 if(!entries[i])return;
 const b=document.createElement('button');
 b.className='preview';b.textContent=entries[i][2]+'  ↗';
 b.onclick=()=>{[title,files]=entries[i];index=0;showPage(0);modal.showModal()};
 a.append(b);
});
if('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion:no-preference)').matches){
 const io=new IntersectionObserver(items=>items.forEach(({target,isIntersecting})=>{if(isIntersecting){target.classList.remove('waiting');io.unobserve(target)}}));
 document.querySelectorAll('section h2,article,details,#perfil p,#documentos p,footer').forEach(el=>{
 if(el.getBoundingClientRect().top>innerHeight){el.classList.add('appear','waiting');io.observe(el)}
 });
}
function progress(){document.getElementById('avance').style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')'}
addEventListener('scroll',progress,{passive:true});progress();
document.querySelectorAll('.academic').forEach(button=>{
 const item=button.parentElement;
 const name=item.querySelector('b')?.textContent || item.firstChild.textContent.split(' · ')[0];
 button.setAttribute('aria-label',button.textContent.replace('↗','').trim()+' de '+name);
 button.onclick=()=>{
  title=name;
  files=[Number(button.dataset.page)];
  index=0;
  showPage(0);
  modal.showModal();
 };
});
