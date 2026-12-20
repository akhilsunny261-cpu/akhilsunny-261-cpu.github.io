const root=document.documentElement;
const themeButton=document.getElementById('theme-toggle');
const themeIcon=document.getElementById('theme-icon');
const themeLabel=document.querySelector('.theme-label');
function setTheme(theme){root.dataset.theme=theme;const dark=theme==='dark';themeIcon.textContent=dark?'☀':'☾';themeLabel.textContent=dark?'Light mode':'Dark mode';themeButton.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');document.querySelector('meta[name="theme-color"]').content=dark?'#171715':'#f5f1e8'}
setTheme(localStorage.getItem('akhil-portfolio-theme')==='dark'?'dark':'light');
themeButton.addEventListener('click',()=>{const next=root.dataset.theme==='dark'?'light':'dark';setTheme(next);localStorage.setItem('akhil-portfolio-theme',next)});
const menuButton=document.getElementById('menu-toggle'),nav=document.getElementById('site-nav');
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open))});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false')}));
document.getElementById('year').textContent=new Date().getFullYear();
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
