// COUNTER ANIMATION (triggers when stats section scrolls into view)

const counters = document.querySelectorAll('.counter');

function animateCounter(counter){

  counter.innerText = '0';

  const target = +counter.getAttribute('data-target');

  const updateCounter = () => {

    const count = +counter.innerText;

    const increment = target / 100;

    if(count < target){

      counter.innerText = `${Math.ceil(count + increment)}`;

      setTimeout(updateCounter, 20);

    }else{

      counter.innerText = target;

    }

  };

  updateCounter();

}

const statsSection = document.querySelector('.stats');

if(statsSection){

  let countersAnimated = false;

  const statsObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if(entry.isIntersecting && !countersAnimated){

        countersAnimated = true;

        counters.forEach(animateCounter);

      }

    });

  }, { threshold: 0.5 });

  statsObserver.observe(statsSection);

}


// NAVBAR BACKGROUND ON SCROLL

window.addEventListener('scroll', () => {

  const navbar = document.querySelector('.navbar');

  if(window.scrollY > 50){

    navbar.style.background = "var(--color-bg-dark)";

  }else{

    navbar.style.background = "rgba(0,0,0,0.3)";

  }

});


// MOBILE MENU TOGGLE

const menuToggle = document.getElementById('menuToggle');

const navLinks = document.getElementById('navLinks');

if(menuToggle && navLinks){

  menuToggle.addEventListener('click', () => {

    const isActive = navLinks.classList.toggle('active');

    menuToggle.classList.toggle('active');

    menuToggle.setAttribute('aria-expanded', isActive);

  });

  // Close menu when a link is clicked

  navLinks.querySelectorAll('a').forEach(link => {

    link.addEventListener('click', () => {

      navLinks.classList.remove('active');

      menuToggle.classList.remove('active');

      menuToggle.setAttribute('aria-expanded', 'false');

    });

  });

}


// TRACK SHIPMENT



function trackShipment(){

  const company = document.getElementById('shippingCompany').value;

  const trackingUrl = trackingUrls[company];

  if(!trackingUrl){

    alert("Please select a shipping company.");

    return;

  }

  window.open(trackingUrl, "_blank", "noopener,noreferrer");

}

const trackBtn = document.getElementById('trackBtn');

if(trackBtn){

  trackBtn.addEventListener('click', trackShipment);

}


// DYNAMIC FOOTER YEAR

const footerText = document.getElementById('footerText');

if(footerText){

  footerText.textContent = `© ${new Date().getFullYear()} TMC Global Forwarding. All Rights Reserved.`;

}
