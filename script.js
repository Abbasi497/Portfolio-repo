// Hamberger menu 
 
const toggle = document.getElementById('menu-toggle'); 
const navlinks = document.getElementById('nav-links'); 
 
 
toggle.addEventListener('click' ,()=>{ 
    navlinks.classList.toggle('open'); 

}); 
navlinks.querySelectorAll('a').forEach(link=>{
     link.addEventListener('click', ()=>navlinks.classList.remove(''))
}); 
 
// Scroll to button 
const topBtn = document.getElementById('topBtn'); 
window.addEventListener('scroll', ()=>{ 
    topBtn.style.display = window.scrollY > 400 ? 'flex': 'none';
}); 
 
// Scroll reveal 
 
const observer = new IntersectoionObserver(entries =>{ 
    entries.forEach(e =>{ 
        if(e.isIntersectiong){ 
            e.target.classList.add('visible'); 
            observer.unobserver(e.target); 

        }
    });
}, {threshold:0.12}); 
document.querySelectorAll('reveal').forEach(e1=>observer.observe(e1)); 
 
// Typing animation 
 
const phrases = [ 
    'Web Designer', 
    'Frontend Developer', 
    'UI/UX Enthusiast', 
    'Freelancer from Pakistan' 
]; 
 
let pi = 0, ci = 0, deleting =false;  
const e1 = document.getElementById('typed-text'); 
function type(){ 
    const current = phrases[pi]; 
    if(!deleting){ 
        e1.textContent = current.slice(0,++ci); 
        if(ci=== current.length){ 
            deleting = true; 
            setTimeout(type,1800); 
            return;
        }
    }else{ 
        e1.textContent = current.slice(0,--ci); 
        if(ci===0){ 
         deleting = false; 
         pi =(pi +1)% phrases.length; 

        }
    } 
    setTimeout(type, deleting? 55:90); 

} 
type(); 
// contact form 
document.getElementById('contact-form').addEventListener('submit', function(e) 
{
     e.preventDefault(); 
     const btn = document.getElementById('submit-btn'); 
     btn.textContent ='Message Sent!'; 
     topBtn.style.background = '#38d9c0'; 
     btn.style.cursor ='default'; 
     this.reset(); 
     setTimeout(()=>{ 
        btn.textContent = 'Sent Message'; 
        btn.style.background =''; 
        btn.style.cursor = '';
     }, 3000);
});
