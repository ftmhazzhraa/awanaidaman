/* ─── NAV SCROLL ─────────────────────────────── */
window.addEventListener('scroll', function () {
  var nav = document.querySelector('nav');
  if (nav) {
    if (window.scrollY > 60) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }
});

/* ─── MOBILE NAV ─────────────────────────────── */
function toggleMenu() {
  document.getElementById('mobileNav').classList.toggle('open');
}

/* ─── ENQUIRY FORM ───────────────────────────── */
function sendViaWhatsApp() {
  var name=document.getElementById('fname').value.trim(),
      phone=document.getElementById('fphone').value.trim(),
      email=document.getElementById('femail').value.trim(),
      type=document.getElementById('ftype').value,
      msg=document.getElementById('fmsg').value.trim();
  if(!name){alert('Please enter your name.');return;}
  var text='Assalamualaikum, I would like to enquire about a travel package.\n\nName: '+name+'\n';
  if(phone)text+='Phone: '+phone+'\n';
  if(email)text+='Email: '+email+'\n';
  if(type)text+='Travel Type: '+type+'\n';
  if(msg)text+='Message: '+msg;
  window.open('https://wa.me/60173540285?text='+encodeURIComponent(text),'_blank');
}

function sendViaEmail() {
  var name=document.getElementById('fname').value.trim(),
      phone=document.getElementById('fphone').value.trim(),
      email=document.getElementById('femail').value.trim(),
      type=document.getElementById('ftype').value,
      msg=document.getElementById('fmsg').value.trim();
  if(!name){alert('Please enter your name.');return;}
  var subject='Travel Enquiry'+(type?' — '+type:'')+' from '+name;
  var body='Assalamualaikum,\n\nI would like to enquire.\n\nName: '+name+'\n';
  if(phone)body+='Phone: '+phone+'\n';
  if(email)body+='Email: '+email+'\n';
  if(type)body+='Travel Type: '+type+'\n';
  if(msg)body+='\nMessage:\n'+msg;
  window.location.href='mailto:awanaidaman.ismail@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
}

/* ─── SCROLL REVEAL ──────────────────────────── */
document.addEventListener('DOMContentLoaded', function () {
  var obs = new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);} });
  },{threshold:0.1});
  document.querySelectorAll('.reveal').forEach(function(el){obs.observe(el);});

  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(e){
      var t=document.querySelector(this.getAttribute('href'));
      if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth'});}
    });
  });

  document.addEventListener('click',function(e){
    var nav=document.getElementById('mobileNav');
    if(nav&&nav.classList.contains('open')&&!nav.contains(e.target)&&!e.target.closest('.nav-hamburger'))
      nav.classList.remove('open');
  });
});

/* ─── HERO SLIDE LABEL ───────────────────────── */
var slideLabels = [
  'Kuala Lumpur, Malaysia','Bali, Indonesia','Bangkok, Thailand',
  'Singapore','Mount Fuji, Japan','Great Wall, China',
  'Sydney, Australia','Palawan, Philippines','Ha Long Bay, Vietnam','Angkor Wat, Cambodia'
];
var currentLabel = 0;
function updateLabel() {
  var el = document.getElementById('slideLabel');
  if(el) el.textContent = slideLabels[currentLabel];
  currentLabel = (currentLabel + 1) % slideLabels.length;
}
if(document.getElementById('slideLabel')){
  updateLabel();
  setInterval(updateLabel, 7000);
}

/* ─── SERVICE MODAL DATA ─────────────────────── */
var serviceData = {
  inbound: {
    emoji:'🏝️', title:'Malaysia Inbound Tours',
    rows:[
      {label:'Overview', value:'We specialise in welcoming visitors to Malaysia with fully guided, customisable inbound packages.'},
      {label:'Destinations Covered', value:'Kuala Lumpur, Langkawi, Penang, Genting Highlands, Cameron Highlands, Sabah (Kota Kinabalu, Sepilok, Sandakan), Sarawak (Kuching, Mulu Caves)'},
      {label:"What's Included", value:'Airport transfers, hotel accommodation, sightseeing tours, licensed tour guide, transport between cities'},
      {label:'Package Types', value:'Half-day city tours, full-day island trips, multi-day itineraries, private and group options'},
      {label:'Suitable For', value:'International visitors, Malaysian diaspora, corporate incentive trips'}
    ],
    waText:'Assalamualaikum, I would like to enquire about Malaysia Inbound Tour packages.'
  },
  outbound: {
    emoji:'✈️', title:'Outbound Tours',
    rows:[
      {label:'Overview', value:'We arrange complete outbound holiday packages for individuals, families, and groups travelling abroad.'},
      {label:'Popular Destinations', value:'Saudi Arabia (Umrah), Egypt, Turkey, Pakistan, Indonesia, Thailand, and all ASEAN countries'},
      {label:"What's Included", value:'Return flights, hotel accommodation, ground transport, tour guide, visa assistance, travel insurance guidance'},
      {label:'Package Types', value:'Economy, standard, and premium options — all customisable by budget and group size'},
      {label:'Suitable For', value:'Families, school groups, corporate teams, couples, solo travellers'}
    ],
    waText:'Assalamualaikum, I would like to enquire about Outbound Tour packages.'
  },
  ticketing: {
    emoji:'🎫', title:'Worldwide Ticketing',
    rows:[
      {label:'Overview', value:'We provide flight ticket booking assistance to destinations across the globe, with competitive fares.'},
      {label:'How It Works', value:'Send us your travel date, departure city, destination, number of passengers, and preferred airline — we will find the best options.'},
      {label:'Airlines We Work With', value:'AirAsia, Malaysia Airlines, Emirates, Qatar Airways, Turkish Airlines, and all major airlines'},
      {label:'Services', value:'One-way & return tickets, multi-city bookings, group bookings (10+ pax), student fares, senior fares'},
      {label:'Agents Available', value:'Ismail (+60 17-354 0285) · Umi (+60 18-213 0225) · Faisal (+60 18-919 6098)'}
    ],
    waText:'Assalamualaikum, I would like to enquire about flight ticket booking.'
  },
  custom: {
    emoji:'🧳', title:'Custom Travel',
    rows:[
      {label:'Overview', value:'Have something specific in mind? We build fully customised travel itineraries tailored to your needs.'},
      {label:'What We Can Arrange', value:'Full itinerary planning, hotel bookings (budget to 5-star), private transport, visa applications, MICE packages'},
      {label:'Perfect For', value:'Corporate retreats, school trips, family reunions, honeymoon planning, government delegations'},
      {label:'How To Start', value:'Contact us via WhatsApp with your destination, travel dates, group size, and budget — proposal within 24 hours.'}
    ],
    waText:'Assalamualaikum, I would like to enquire about a Custom Travel package.'
  }
};

function openServiceModal(key) {
  var d = serviceData[key];
  if (!d) return;
  var rows = d.rows.map(function(r){
    return '<div class="modal-row"><div class="modal-label">'+r.label+'</div><div class="modal-value">'+r.value+'</div></div>';
  }).join('');
  document.getElementById('modalTitle').innerHTML = '<span class="modal-emoji">'+d.emoji+'</span>'+d.title;
  document.getElementById('modalBody').innerHTML  = rows;
  document.getElementById('modalWaBtn').href = 'https://wa.me/60173540285?text='+encodeURIComponent(d.waText);
  document.getElementById('infoModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('infoModal').classList.remove('active');
  document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', function(){
  document.querySelectorAll('.service-card[data-key]').forEach(function(card){
    card.addEventListener('click', function(){ openServiceModal(this.getAttribute('data-key')); });
  });
  var overlay = document.getElementById('infoModal');
  if(overlay){
    overlay.addEventListener('click', function(e){ if(e.target===this) closeModal(); });
  }
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeModal(); });
});
