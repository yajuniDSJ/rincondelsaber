const menuButton=document.querySelector('.mobile-menu');
const navigation=document.querySelector('.main-nav');
menuButton.addEventListener('click',()=>{const opened=navigation.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(opened));menuButton.textContent=opened?'×':'☰'});
navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{navigation.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.textContent='☰'}));
const tabs=[...document.querySelectorAll('.tab')],cards=[...document.querySelectorAll('.course-card')],search=document.querySelector('#courseSearch');let current='todos';
function updateCourses(){const term=search.value.trim().toLocaleLowerCase('es');let count=0;cards.forEach(card=>{const category=current==='todos'||card.dataset.category===current;const words=(card.dataset.title+' '+card.textContent).toLocaleLowerCase('es');card.hidden=!(category&&words.includes(term));if(!card.hidden)count++});document.querySelector('#noResults').hidden=count!==0}
tabs.forEach(tab=>tab.addEventListener('click',()=>{tabs.forEach(item=>item.classList.remove('selected'));tab.classList.add('selected');current=tab.dataset.filter;updateCourses()}));search.addEventListener('input',updateCourses);document.querySelector('#year').textContent=new Date().getFullYear();
