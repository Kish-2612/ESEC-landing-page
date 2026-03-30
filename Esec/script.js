let currentLang = "en";

const toggleBtn = document.getElementById("langToggle");

toggleBtn.addEventListener("click", () => {

currentLang = currentLang === "en" ? "ta" : "en";

toggleBtn.textContent = currentLang === "en" ? "தமிழ்" : "English";

document.querySelectorAll("[data-en]").forEach(el => {

el.textContent = el.getAttribute(`data-${currentLang}`);

});

});


const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const headerNav = document.getElementById("headerNav");

if(mobileMenuBtn && headerNav){
mobileMenuBtn.addEventListener("click", () => {
headerNav.classList.toggle("active");

const icon = mobileMenuBtn.querySelector('i');
if(headerNav.classList.contains("active")){
icon.classList.remove("fa-bars");
icon.classList.add("fa-times");
} else {
icon.classList.remove("fa-times");
icon.classList.add("fa-bars");
}
});

headerNav.querySelectorAll('a').forEach(link => {
link.addEventListener('click', () => {
headerNav.classList.remove("active");
const icon = mobileMenuBtn.querySelector('i');
icon.classList.remove("fa-times");
icon.classList.add("fa-bars");
});
});
}

document.querySelectorAll("[data-en]").forEach(el=>{
el.textContent = el.getAttribute("data-en");
});


const examDate = new Date("March 28, 2026 10:00:00").getTime();

setInterval(()=>{

const now = new Date().getTime();

const distance = examDate - now;

if(distance > 0){

const days = Math.floor(distance/(1000*60*60*24));
const hours = Math.floor((distance%(1000*60*60*24))/(1000*60*60));
const minutes = Math.floor((distance%(1000*60*60))/(1000*60));
const seconds = Math.floor((distance%(1000*60))/1000);

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

if(daysEl) daysEl.innerHTML = days;
if(hoursEl) hoursEl.innerHTML = hours;
if(minutesEl) minutesEl.innerHTML = minutes;
if(secondsEl) secondsEl.innerHTML = seconds;

}

},1000);

const counters = document.querySelectorAll(".count");

const animateCounters = () => {

counters.forEach(counter => {

const target = +counter.dataset.target;
const current = +counter.innerText;
const increment = target / 100;

if(current < target){

counter.innerText = Math.ceil(current + increment);

setTimeout(animateCounters, 20);

} else {

counter.innerText = target;

}

});

};

const counterSection = document.querySelector('.stats');
if(counterSection){

const observer = new IntersectionObserver((entries) => {

entries.forEach(entry => {

if(entry.isIntersecting){

animateCounters();

observer.unobserve(entry.target);

}

});

}, {threshold: 0.5});

observer.observe(counterSection);

}


document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener('click', function (e) {

e.preventDefault();

const target = document.querySelector(this.getAttribute('href'));

if(target){

target.scrollIntoView({

behavior: 'smooth'

});

}

});

});


window.addEventListener('scroll', () => {

const header = document.querySelector('header');

if(window.scrollY > 50){

header.style.boxShadow = "0 4px 20px rgba(0,0,0,0.15)";

} else {

header.style.boxShadow = "0 2px 15px rgba(0,0,0,0.1)";

}

});


const cards = document.querySelectorAll('.card, .highlight-card, .why-card, .contact-item');

cards.forEach(card => {

card.addEventListener('mouseenter', function(){

this.style.transform = 'translateY(-10px)';

});

card.addEventListener('mouseleave', function(){

this.style.transform = 'translateY(0)';

});

});


const registerForm = document.querySelector('.registration-form');

if(registerForm){

registerForm.addEventListener('submit', function(e){

e.preventDefault();

const requiredFields = this.querySelectorAll('[required]');

let isValid = true;

requiredFields.forEach(field => {

if(!field.value.trim()){

isValid = false;
field.style.borderColor = 'red';

} else {

field.style.borderColor = '#ddd';

}

});

if(isValid){

alert(currentLang === 'en' ? 'Registration Successful!' : 'பதிவு வெற்றிகரமானது!');

this.reset();

}

});

}


document.addEventListener('keydown', function(e) {

if(e.key === 'Enter' && e.target.tagName !== 'BUTTON'){

e.preventDefault();

}

});


const observerOptions = {

threshold: 0.1,
rootMargin: '0px 0px -50px 0px'

};

const observeElements = document.querySelectorAll('.card, .highlight-card, .why-card, .contact-item, .reward-item, .stat-card');

const elementObserver = new IntersectionObserver((entries) => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.style.opacity = '1';
entry.target.style.transform = 'translateY(0)';

}

});

}, observerOptions);

observeElements.forEach(el => {

el.style.opacity = '0';
el.style.transform = 'translateY(20px)';
el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';

elementObserver.observe(el);

});


const phoneLinks = document.querySelectorAll('.contact-item a[href^="tel"]');

phoneLinks.forEach(link => {

link.addEventListener('click', function(e){

if(!window.matchMedia('(max-width: 768px)').matches){

e.preventDefault();

const phoneNumber = this.getAttribute('href').replace('tel:', '');

prompt(currentLang === 'en' ? 'Copy phone number:' : 'தொலைபேசி எண்ணை நகலெடுக்க:', phoneNumber);

}

});

});


const images = document.querySelectorAll('img[data-src]');

const imgOptions = {

threshold: 0,
rootMargin: "0px 0px 200px 0px"

};

const imgObserver = new IntersectionObserver((entries, imgObserver) => {

entries.forEach(entry => {

if(!entry.isIntersecting){

return;

} else {

preloadImage(entry.target);

imgObserver.unobserve(entry.target);

}

});

}, imgOptions);

function preloadImage(img){

const src = img.getAttribute('data-src');

if(!src) return;

img.src = src;

}

images.forEach(image => {

imgObserver.observe(image);

});

