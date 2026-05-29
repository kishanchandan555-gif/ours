// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();
  initParticles();
  initNav();
  initLoveQuotes();
  initDaysCounter();
  initTimeline();
  initGallery();
  initMood();
  initFavorites();
  initLoveLetters();
  initWellness();
  initDreams();
  initForgiveness();
  initModals();
  initScrollObserver();
  initMusicToggle();
  startCountdowns();
});

// ===== STORAGE HELPERS =====
const getData = (key, def) => {
  try { return JSON.parse(localStorage.getItem(key)) || def; }
  catch { return def; }
};
const setData = (key, val) => localStorage.setItem(key, JSON.stringify(val));

// ===== PARTICLES CANVAS =====
function initParticles() {
  const canvas = document.getElementById('particlesCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let W, H;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.size = Math.random() * 3 + 1;
      this.speedY = -Math.random() * 0.5 - 0.1;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.opacity = Math.random() * 0.5 + 0.2;
      this.type = Math.random() > 0.7 ? 'heart' : (Math.random() > 0.5 ? 'flower' : 'star');
      this.wobble = Math.random() * Math.PI * 2;
    }
    update() {
      this.y += this.speedY;
      this.x += this.speedX + Math.sin(this.wobble) * 0.2;
      this.wobble += 0.02;
      this.opacity -= 0.001;
      if (this.y < -20 || this.opacity <= 0) {
        this.reset();
        this.y = H + 20;
        this.opacity = Math.random() * 0.5 + 0.2;
      }
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      if (this.type === 'heart') {
        ctx.font = `${this.size * 5}px serif`;
        ctx.fillText('💕', this.x, this.y);
      } else if (this.type === 'flower') {
        ctx.font = `${this.size * 4}px serif`;
        ctx.fillText('🌸', this.x, this.y);
      } else {
        ctx.fillStyle = '#fda4af';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(this.x - this.size * 0.3, this.y - this.size * 0.3, this.size * 0.3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  for (let i = 0; i < 30; i++) particles.push(new Particle());
  const root = document.documentElement;
  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  }
  loop();
}

// ===== NAVIGATION =====
function initNav() {
  const navbar = document.getElementById('navbar');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  mobileBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}

// ===== LOVE QUOTES =====
function initLoveQuotes() {
  const quotes = [
    "I loved you yesterday, I love you still. I always have, I always will. 💕",
    "You're not just my girlfriend, Chinna. You're my whole world. 🌍",
    "Every love story is beautiful, but ours is my favorite. 💗",
    "I fell in love with you because of a million tiny things. ✨",
    "You're the reason I believe in love, Chinna. 🥰",
    "In a sea of people, my eyes will always search for you. 👀💕",
    "I choose you. And I'll choose you over and over. Without pause, without doubt. 💯",
    "You and me = Forever. That's the only math I need. 🧮❤️",
    "My favorite place in the world is next to you, Chinna. 🏠💕",
    "You make my heart skip beats, and I love that feeling. 💓",
    "I never want to stop making memories with you. 📸💗",
    "You're the Chinna to my heart — small but the most precious part. 💎",
    "Every second with you is a second well spent. ⏰❤️",
    "You're not perfect, but you're perfect for me. 💕",
    "I love you more than words can say, but I'll keep trying. 💌"
  ];
  const el = document.getElementById('loveQuote');
  let idx = 0;
  function show() {
    el.style.opacity = '0';
    el.style.transform = 'translateY(10px)';
    setTimeout(() => {
      el.textContent = quotes[idx];
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
      idx = (idx + 1) % quotes.length;
    }, 500);
  }
  show();
  setInterval(show, 5000);
}

// ===== DAYS COUNTER =====
function initDaysCounter() {
  // Set your anniversary date here
  const startDate = new Date('2025-03-14');
  const now = new Date();
  const diff = now - startDate;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const months = Math.floor(days / 30.44);
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const beats = Math.floor(hours * 72);

  document.getElementById('daysCounter').textContent = days.toLocaleString();
  document.getElementById('daysTogetherHome').textContent = `${days.toLocaleString()} days of loving you 💗`;
  document.getElementById('monthsCount').textContent = months;
  document.getElementById('hoursCount').textContent = hours.toLocaleString();
  document.getElementById('beatsCount').textContent = beats.toLocaleString();
}

// ===== COUNTDOWNS =====
function startCountdowns() {
  function update() {
    const now = new Date();
    
    // Vaibhavi's birthday - adjust the date
    let birthday = new Date(now.getFullYear(), 3, 30); // September 15 - change as needed
    if (birthday < now) birthday.setFullYear(birthday.getFullYear() + 1);
    
    // Anniversary
    let anniversary = new Date(now.getFullYear(), 2, 14); // January 15 - change as needed
    if (anniversary < now) anniversary.setFullYear(anniversary.getFullYear() + 1);

    renderCountdown('birthdayCountdown', birthday - now);
    renderCountdown('anniversaryCountdown', anniversary - now);
  }

  function renderCountdown(containerId, diff) {
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hrs = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    const el = document.getElementById(containerId);
    el.innerHTML = `
      <div class="countdown-box"><span class="count-num">${days}</span><span class="count-label">Days</span></div>
      <div class="countdown-box"><span class="count-num">${hrs}</span><span class="count-label">Hours</span></div>
      <div class="countdown-box"><span class="count-num">${mins}</span><span class="count-label">Mins</span></div>
      <div class="countdown-box"><span class="count-num">${secs}</span><span class="count-label">Secs</span></div>
    `;
  }
  update();
  setInterval(update, 1000);
}

// ===== TIMELINE =====
function initTimeline() {
  const defaultMemories = [
    { date: '2025-01-29', title: 'The Day We Met 💕', message: 'The day my life changed forever. I found my Chinna.', photo: 'https://res.cloudinary.com/do6lbkf7v/image/upload/v1779971721/WhatsApp_Image_2026-05-28_at_6.04.24_PM_et7wrw.jpg' },
    { date: '2025-02-14', title: 'First Date 🌹', message: 'Butterflies in my stomach, and you were even more beautiful in person.', photo: 'https://res.cloudinary.com/do6lbkf7v/image/upload/q_auto/f_auto/v1779972062/WhatsApp_Image_2026-05-28_at_6.09.31_PM_pnzaxi.jpg' },
    { date: '2025-03-14', title: 'Said "I Love You" 💗', message: 'Three words that changed everything. I love you, Chinna.', photo: 'https://res.cloudinary.com/do6lbkf7v/image/upload/q_auto/f_auto/v1779972175/WhatsApp_Image_2026-05-28_at_6.12.39_PM_q2udxe.jpg' },
    { date: '2025-12-31', title: 'New Year Together 🎆', message: 'Welcoming the new year in each other\'s arms. The best way to start any year.', photo: 'https://res.cloudinary.com/do6lbkf7v/image/upload/q_auto/f_auto/v1779972327/WhatsApp_Image_2026-05-28_at_6.15.13_PM_ui131c.jpg' },
    { date: '2024-02-14', title: 'Valentine\'s Day ❤️', message: 'Our first Valentine\'s together. Every day with you is Valentine\'s Day.', photo: 'https://res.cloudinary.com/do6lbkf7v/image/upload/q_auto/f_auto/v1779972446/WhatsApp_Image_2026-05-28_at_6.17.11_PM_psyl9y.jpg' },
    { date: '2024-07-20', title: 'Our Trip Together 🌊', message: 'Making memories that will last a lifetime. You\'re my favorite adventure.', photo: 'https://res.cloudinary.com/do6lbkf7v/image/upload/q_auto/f_auto/v1779972573/WhatsApp_Image_2026-05-28_at_6.18.58_PM_k8r5be.jpg' },
  ];

  const memories = getData('timeline', defaultMemories);
  renderTimeline(memories);

  document.getElementById('addMemoryBtn').addEventListener('click', () => {
    document.getElementById('memoryModal').classList.remove('hidden');
  });
  document.getElementById('cancelMemory').addEventListener('click', () => {
    document.getElementById('memoryModal').classList.add('hidden');
  });
  document.getElementById('saveMemory').addEventListener('click', () => {
    const mem = {
      date: document.getElementById('memDate').value || new Date().toISOString().split('T')[0],
      title: document.getElementById('memTitle').value || 'Special Memory',
      message: document.getElementById('memMessage').value || 'A beautiful moment together.',
      photo: document.getElementById('memPhoto').value || ''
    };
    memories.push(mem);
    setData('timeline', memories);
    renderTimeline(memories);
    document.getElementById('memoryModal').classList.add('hidden');
    showToast('Memory added! 💕');
    document.getElementById('memDate').value = '';
    document.getElementById('memTitle').value = '';
    document.getElementById('memMessage').value = '';
    document.getElementById('memPhoto').value = '';
  });
}

function renderTimeline(memories) {
  const container = document.getElementById('timelineContainer');
  container.innerHTML = memories.map((m, i) => {
    const side = i % 2 === 0 ? 'left' : 'right';
    const dateObj = new Date(m.date);
    const dateStr = dateObj.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    return `
      <div class="timeline-card ${side} relative flex items-start gap-4 md:gap-8 ${side === 'left' ? 'md:flex-row' : 'md:flex-row-reverse'} mb-12" data-animate>
        <div class="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center justify-center">
          <div class="timeline-dot"></div>
        </div>
        <div class="md:w-1/2 ${side === 'left' ? 'md:pr-12' : 'md:pl-12'}">
          <div class="glass-card p-5 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            ${m.photo ? `<img src="${m.photo}" alt="${m.title}" class="w-full h-40 object-cover rounded-xl mb-3" onerror="this.style.display='none'" />` : ''}
            <p class="text-rose-300 text-sm mb-1">${dateStr}</p>
            <h3 class="font-script text-xl text-rose-500 mb-2">${m.title}</h3>
            <p class="text-rose-400 text-sm">${m.message}</p>
          </div>
        </div>
        <div class="md:w-1/2"></div>
      </div>
    `;
  }).join('');
  observeElements();
}

// ===== GALLERY =====
function initGallery() {
  const defaultPhotos = [
    { url: 'https://res.cloudinary.com/do6lbkf7v/image/upload/q_auto/f_auto/v1779972998/WhatsApp_Image_2026-05-28_at_6.21.45_PM_xd4soe.jpg', caption: 'Us being cute 💕' },
    { url: 'https://res.cloudinary.com/do6lbkf7v/image/upload/q_auto/f_auto/v1779973092/WhatsApp_Image_2026-05-28_at_6.22.05_PM_aylhz7.jpg', caption: 'Our favorite spot 🌿' },
    { url: 'https://res.cloudinary.com/do6lbkf7v/image/upload/q_auto/f_auto/v1779973128/WhatsApp_Image_2026-05-28_at_6.22.37_PM_ty2joz.jpg', caption: 'Adventures together ✈️' },
    { url: 'https://res.cloudinary.com/do6lbkf7v/image/upload/q_auto/f_auto/v1779973181/WhatsApp_Image_2026-05-28_at_6.22.53_PM_vpajfu.jpg', caption: 'Swimming lol 🤣' },
    { url: 'https://res.cloudinary.com/do6lbkf7v/image/upload/q_auto/f_auto/v1779973221/WhatsApp_Image_2026-05-28_at_6.24.40_PM_f9ovnd.jpg', caption: 'Food date! 🍕' },
    { url: 'https://res.cloudinary.com/do6lbkf7v/image/upload/q_auto/f_auto/v1779973274/WhatsApp_Image_2026-05-28_at_6.24.59_PM_h3vi1q.jpg', caption: 'My beautiful Chinna 🥰' },
    { url: 'https://res.cloudinary.com/do6lbkf7v/image/upload/q_auto/f_auto/v1779973369/WhatsApp_Image_2026-05-28_at_6.25.44_PM_mvhy44.jpg', caption: 'Cozy moments ☕' },
    { url: 'https://res.cloudinary.com/do6lbkf7v/image/upload/q_auto/f_auto/v1779973437/WhatsApp_Image_2026-05-28_at_6.25.57_PM_ceery9.jpg', caption: 'Best smile 😊' },
  ];

  const photos = getData('gallery', defaultPhotos);
  renderGallery(photos);

  document.getElementById('addPhotoBtn').addEventListener('click', () => {
    document.getElementById('photoModal').classList.remove('hidden');
  });
  document.getElementById('cancelPhoto').addEventListener('click', () => {
    document.getElementById('photoModal').classList.add('hidden');
  });
  document.getElementById('savePhoto').addEventListener('click', () => {
    const photo = {
      url: document.getElementById('photoUrl').value || 'http://static.photos/nature/320x240',
      caption: document.getElementById('photoCaption').value || 'Our moment 💕'
    };
    photos.unshift(photo);
    setData('gallery', photos);
    renderGallery(photos);
    document.getElementById('photoModal').classList.add('hidden');
    showToast('Photo added! 📸💕');
    document.getElementById('photoUrl').value = '';
    document.getElementById('photoCaption').value = '';
  });

  // Lightbox
  document.getElementById('closeLightbox').addEventListener('click', () => {
    document.getElementById('lightbox').classList.add('hidden');
    document.getElementById('lightbox').classList.remove('flex');
  });
  document.getElementById('lightbox').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) {
      document.getElementById('lightbox').classList.add('hidden');
      document.getElementById('lightbox').classList.remove('flex');
    }
  });
}

function renderGallery(photos) {
  const grid = document.getElementById('galleryGrid');
  grid.innerHTML = photos.map(p => `
    <div class="gallery-item" data-animate>
      <img src="${p.url}" alt="${p.caption}" class="w-full rounded-xl object-cover" style="max-height:350px" onerror="this.src='http://static.photos/nature/320x240'" />
      <div class="gallery-overlay">
        <p>${p.caption}</p>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      document.getElementById('lightboxImg').src = img.src;
      document.getElementById('lightbox').classList.remove('hidden');
      document.getElementById('lightbox').classList.add('flex');
    });
    item.addEventListener('mouseenter', () => {
      for (let i = 0; i < 3; i++) {
        const heart = document.createElement('span');
        heart.textContent = '💕';
        heart.style.cssText = `
          position: absolute; font-size: 1.2rem;
          left: ${Math.random() * 100}%;
          top: ${Math.random() * 100}%;
          animation: heartFloat 1.5s ease-out forwards;
          pointer-events: none; z-index: 5;
        `;
        item.appendChild(heart);
        setTimeout(() => heart.remove(), 1500);
      }
    });
  });
  observeElements();
}

// ===== MOOD TRACKER =====
function initMood() {
  const savedMood = getData('mood', '');
  if (savedMood) document.getElementById('currentMood').textContent = savedMood;

  document.querySelectorAll('.mood-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const mood = btn.dataset.mood;
      document.getElementById('currentMood').textContent = mood;
      setData('mood', mood);
      showToast(`Mood set to ${mood}`);
    });
  });

  // Daily notes
  document.getElementById('saveNote').addEventListener('click', () => {
    const note = document.getElementById('dailyNote').value.trim();
    if (!note) return;
    const notes = getData('loveNotes', []);
    notes.unshift({ text: note, date: new Date().toISOString() });
    setData('loveNotes', notes);
    renderNotes(notes);
    document.getElementById('dailyNote').value = '';
    showToast('Note saved! 💕');
  });
  renderNotes(getData('loveNotes', []));
}

function renderNotes(notes) {
  document.getElementById('savedNotes').innerHTML = notes.slice(0, 10).map(n => {
    const d = new Date(n.date);
    const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return `<div class="saved-note-item"><span>${n.text}</span><span class="text-rose-300 text-xs ml-2">${dateStr}</span></div>`;
  }).join('');
}

// ===== FAVORITES =====
function initFavorites() {
  const defaultFavs = [
    { title: 'Her Smile', desc: 'The way she lights up any room 😊', icon: '😊' },
    { title: 'Her Voice', desc: 'The sweetest melody I\'ve ever heard 🎵', icon: '🎵' },
    { title: 'Her Eyes', desc: 'Deep oceans I could drown in 🌊', icon: '👀' },
    { title: 'Her Laugh', desc: 'The most contagious happiness 🤭', icon: '😂' },
    { title: 'Her Caring Nature', desc: 'She cares like no one else 💗', icon: '🤗' },
    { title: 'Our Memories', desc: 'Every moment is a treasure 📸', icon: '📸' },
    { title: 'Our Songs', desc: 'Every love song is about us 🎶', icon: '🎶' },
    { title: 'Our Chats', desc: 'Could talk to her forever 💬', icon: '💬' },
    { title: 'Our Moments', desc: 'Every second is special ⏰', icon: '💕' },
    { title: 'Her Warmth', desc: 'The warmest hug in the world 🤗', icon: '🔥' },
    { title: 'Her Strength', desc: 'The strongest person I know 💪', icon: '🌟' },
    { title: 'Her Touch', desc: 'Everything feels right 💝', icon: '✨' },
  ];
  const favs = getData('favorites', defaultFavs);
  renderFavorites(favs);

  document.getElementById('addFavBtn').addEventListener('click', () => {
    document.getElementById('favModal').classList.remove('hidden');
  });
  document.getElementById('cancelFav').addEventListener('click', () => {
    document.getElementById('favModal').classList.add('hidden');
  });
  document.getElementById('saveFav').addEventListener('click', () => {
    const fav = {
      title: document.getElementById('favTitle').value || 'Something Special',
      desc: document.getElementById('favDesc').value || 'Because I love everything about you',
      icon: document.getElementById('favIcon').value || '💕'
    };
    favs.push(fav);
    setData('favorites', favs);
    renderFavorites(favs);
    document.getElementById('favModal').classList.add('hidden');
    showToast('Love added! 💗');
    document.getElementById('favTitle').value = '';
    document.getElementById('favDesc').value = '';
    document.getElementById('favIcon').value = '';
  });
}

function renderFavorites(favs) {
  document.getElementById('favoritesGrid').innerHTML = favs.map(f => `
    <div class="fav-card" data-animate>
      <span class="fav-emoji">${f.icon}</span>
      <h4 class="font-script text-lg text-rose-500 mb-1">${f.title}</h4>
      <p class="text-rose-400 text-sm">${f.desc}</p>
    </div>
  `).join('');
  observeElements();
}

// ===== LOVE LETTERS =====
function initLoveLetters() {
  const defaultLetters = [
    { title: 'My Dearest Chinna ✉️', content: 'My beautiful Chinna,\n\nWords can never express how much you mean to me. Every day with you feels like a dream I never want to wake up from. You are my sunshine on the darkest days, my calm in every storm.\n\nI love you more than the universe loves its stars.\n\nForever yours,\nChandan 💕', date: '2024-01-01' },
    { title: 'To My Everything 💗', content: 'Dear Chinna,\n\nDo you know how special you are? You make my heart skip beats. You make me smile without even trying. Just knowing you exist makes the world a better place.\n\nThank you for being you. Thank you for loving me. Thank you for being my Chinna.\n\nWith all my love,\nYour Person ❤️', date: '2024-06-14' },
  ];
  const letters = getData('letters', defaultLetters);
  renderLetters(letters);

  document.getElementById('addLetterBtn').addEventListener('click', () => {
    document.getElementById('letterModal').classList.remove('hidden');
  });
  document.getElementById('cancelLetter').addEventListener('click', () => {
    document.getElementById('letterModal').classList.add('hidden');
  });
  document.getElementById('saveLetter').addEventListener('click', () => {
    const letter = {
      title: document.getElementById('letterTitle').value || 'Untitled Love 💌',
      content: document.getElementById('letterContent').value || 'I love you, Chinna 💕',
      date: new Date().toISOString().split('T')[0]
    };
    letters.push(letter);
    setData('letters', letters);
    renderLetters(letters);
    document.getElementById('letterModal').classList.add('hidden');
    showToast('Letter sealed with love! 💌💕');
    document.getElementById('letterTitle').value = '';
    document.getElementById('letterContent').value = '';
  });
}

function renderLetters(letters) {
  document.getElementById('lettersContainer').innerHTML = letters.map((l, i) => `
    <div class="letter-card" data-animate>
      <div class="p-6">
        <div class="flex items-center justify-between mb-3">
          <h3 class="font-script text-2xl text-rose-500">${l.title}</h3>
          <span class="text-rose-300 text-sm">${new Date(l.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
        </div>
        <div class="letter-content" data-letter="${i}" style="white-space: pre-line;">${l.content}</div>
        <div class="mt-4 text-center">
          <span class="heart-beat text-2xl">❤️</span>
        </div>
      </div>
    </div>
  `).join('');

  // Typing animation for visible letters
  setTimeout(() => {
    document.querySelectorAll('.letter-content').forEach(el => {
      const text = el.textContent;
      el.setAttribute('data-full-text', text);
    });
  }, 100);
  observeElements();
}

// ===== WELLNESS / PERIOD CARE =====
function initWellness() {
  let unlocked = getData('wellnessUnlocked', false);
  const lockBtn = document.getElementById('wellnessLock');
  const content = document.getElementById('wellnessContent');
  const lockIcon = document.getElementById('lockIcon');
  const lockText = document.getElementById('lockText');

  function updateLockUI() {
    if (unlocked) {
      content.classList.remove('hidden');
      lockText.textContent = 'Section Unlocked 🔓';
      lockIcon.setAttribute('data-lucide', 'unlock');
    } else {
      content.classList.add('hidden');
      lockText.textContent = 'Unlock Private Section';
      lockIcon.setAttribute('data-lucide', 'lock');
    }
    lucide.createIcons();
  }
  updateLockUI();

  lockBtn.addEventListener('click', () => {
    if (unlocked) {
      unlocked = false;
      setData('wellnessUnlocked', false);
    } else {
      const pwd = prompt('Enter PIN to unlock (Default: love)');
      if (pwd === 'love') {
        unlocked = true;
        setData('wellnessUnlocked', true);
        showToast('Unlocked! Take care of yourself Chinna 💗');
      } else {
        showToast('Wrong PIN! 💕');
        return;
      }
    }
    updateLockUI();
  });

  // Period tracker
  const lastPeriodInput = document.getElementById('lastPeriod');
  const cycleLengthInput = document.getElementById('cycleLength');
  const periodData = getData('periodData', { lastDate: '', cycleLength: 28 });

  if (periodData.lastDate) lastPeriodInput.value = periodData.lastDate;
  cycleLengthInput.value = periodData.cycleLength;

  document.getElementById('savePeriodData').addEventListener('click', () => {
    const data = {
      lastDate: lastPeriodInput.value,
      cycleLength: parseInt(cycleLengthInput.value)
    };
    setData('periodData', data);
    updatePeriodPredictions(data);
    showToast('Period data saved! 🌸');
  });
  if (periodData.lastDate) updatePeriodPredictions(periodData);

  // Self-care reminders
  const selfCare = [
    { emoji: '💧', text: 'Stay hydrated — drink plenty of water' },
    { emoji: '🫖', text: 'Warm tea can help with cramps' },
    { emoji: '🛁', text: 'A warm bath relaxes everything' },
    { emoji: '🍫', text: 'Dark chocolate is good for you (really!)' },
    { emoji: '😴', text: 'Rest is not laziness, it\'s self-care' },
    { emoji: '🧘', text: 'Gentle yoga helps with pain' },
    { emoji: '🔥', text: 'Use a heating pad for comfort' },
    { emoji: '💕', text: 'Remember: this is natural, you\'re strong' },
  ];
  document.getElementById('selfCareReminders').innerHTML = selfCare.map(s => `
    <div class="self-care-item"><span class="sc-emoji">${s.emoji}</span><span class="text-rose-600">${s.text}</span></div>
  `).join('');

  // Comfort messages
  const comfortMsgs = [
    "You're so strong, Chinna. I'm proud of you ❤️",
    "Take it easy today. You deserve all the comfort 🌸",
    "Sending you warm hugs and endless love, my Chinna 💗",
    "Pain or no pain, you're still the most beautiful 💕",
    "Rest, hydrate, and know that I love you always 🥰",
    "You make everything look easy, even this 💪💗",
    "My brave little Chinna, you've got this! ❤️",
  ];
  const msgEl = document.querySelector('#comfortMessage p');
  let ci = 0;
  function rotateComfort() {
    msgEl.style.opacity = '0';
    setTimeout(() => {
      msgEl.textContent = comfortMsgs[ci];
      msgEl.style.opacity = '1';
      ci = (ci + 1) % comfortMsgs.length;
    }, 400);
  }
  msgEl.style.transition = 'opacity 0.4s';
  rotateComfort();
  setInterval(rotateComfort, 6000);

  // Wellness mood log
  document.querySelectorAll('.wellness-mood').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.wellness-mood').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const moods = getData('wellnessMoods', []);
      moods.unshift({ mood: btn.dataset.wmood, date: new Date().toISOString() });
      if (moods.length > 30) moods.pop();
      setData('wellnessMoods', moods);
      renderWellnessMoods(moods);
    });
  });
  renderWellnessMoods(getData('wellnessMoods', []));
}

function updatePeriodPredictions(data) {
  if (!data.lastDate) return;
  const last = new Date(data.lastDate);
  const cycle = data.cycleLength || 28;
  const next = new Date(last.getTime() + cycle * 86400000);
  const now = new Date();
  const daysUntil = Math.ceil((next - now) / 86400000);
  const currentDay = Math.ceil((now - last) / 86400000);

  document.getElementById('nextPeriod').textContent = next.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
  document.getElementById('daysUntilPeriod').textContent = daysUntil > 0 ? `${daysUntil} days away` : 'May have started';

  document.getElementById('cycleDay').textContent = currentDay;

  let phase = '';
  if (currentDay <= 5) phase = '🌸 Menstrual';
  else if (currentDay <= 13) phase = '💧 Follicular';
  else if (currentDay <= 16) phase = '🌟 Ovulation';
  else phase = '🌙 Luteal';
  document.getElementById('cyclePhase').textContent = phase;
}

function renderWellnessMoods(moods) {
  document.getElementById('moodLog').innerHTML = moods.slice(0, 15).map(m => {
    const d = new Date(m.date);
    const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    return `<div class="mood-log-entry"><span>${m.mood}</span><span class="text-rose-300 text-xs">${dateStr}</span></div>`;
  }).join('');
}

// ===== DREAMS =====
function initDreams() {
  const defaultDreams = [
    { category: '🌍', title: 'Paris Together', desc: 'Walk along the Seine, kiss under the Eiffel Tower', img: 'http://static.photos/travel/640x360/30', completed: false },
    { category: '🌍', title: 'Maldives Vacation', desc: 'Overwater bungalow, turquoise waters, just us', img: 'http://static.photos/nature/640x360/31', completed: false },
    { category: '🎯', title: 'Learn to Cook Together', desc: 'Master Italian cuisine and have cook-offs', img: 'http://static.photos/food/320x240/32', completed: false },
    { category: '💕', title: 'Stargazing Night', desc: 'Drive somewhere dark, lay on a blanket, count stars', img: 'http://static.photos/nature/640x360/33', completed: false },
    { category: '✅', title: 'Write a Love Book', desc: 'Document our entire love story', img: 'http://static.photos/minimal/320x240/34', completed: false },
    { category: '🏠', title: 'Our First Home', desc: 'A cozy place filled with love and laughter', img: 'http://static.photos/indoor/640x360/35', completed: false },
  ];
  const dreams = getData('dreams', defaultDreams);
  renderDreams(dreams);

  document.getElementById('addDreamBtn').addEventListener('click', () => {
    document.getElementById('dreamModal').classList.remove('hidden');
  });
  document.getElementById('cancelDream').addEventListener('click', () => {
    document.getElementById('dreamModal').classList.add('hidden');
  });
  document.getElementById('saveDream').addEventListener('click', () => {
    const dream = {
      category: document.getElementById('dreamCategory').value || '✅',
      title: document.getElementById('dreamTitle').value || 'Our Dream',
      desc: document.getElementById('dreamDesc').value || 'Something beautiful we\'ll do together',
      img: document.getElementById('dreamImg').value || '',
      completed: false
    };
    dreams.push(dream);
    setData('dreams', dreams);
    renderDreams(dreams);
    document.getElementById('dreamModal').classList.add('hidden');
    showToast('Dream added! ✨💕');
    document.getElementById('dreamTitle').value = '';
    document.getElementById('dreamDesc').value = '';
    document.getElementById('dreamImg').value = '';
  });
}

function renderDreams(dreams) {
  document.getElementById('dreamsGrid').innerHTML = dreams.map((d, i) => `
    <div class="dream-card ${d.completed ? 'completed' : ''}" data-animate>
      ${d.img ? `<img src="${d.img}" alt="${d.title}" class="w-full h-40 object-cover" onerror="this.style.display='none'" />` : ''}
      <div class="p-5">
        <div class="flex items-center justify-between mb-2">
          <span class="text-2xl">${d.category}</span>
          <button class="toggle-dream text-sm ${d.completed ? 'text-green-500' : 'text-rose-300'} hover:text-rose-500 transition-colors" data-index="${i}">
            ${d.completed ? '✅ Done!' : '⬜ Mark done'}
          </button>
        </div>
        <h4 class="dream-title font-script text-xl text-rose-500 mb-1">${d.title}</h4>
        <p class="text-rose-400 text-sm">${d.desc}</p>
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.toggle-dream').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.index);
      dreams[idx].completed = !dreams[idx].completed;
      setData('dreams', dreams);
      renderDreams(dreams);
    });
  });
  observeElements();
}

// ===== FORGIVENESS =====
function initForgiveness() {
  const entries = getData('forgiveness', []);

  document.getElementById('sendForgiveness').addEventListener('click', () => {
    const note = document.getElementById('forgivenessNote').value.trim();
    if (!note) return;
    entries.unshift({ text: note, date: new Date().toISOString() });
    setData('forgiveness', entries);
    renderForgiveness(entries);
    document.getElementById('forgivenessNote').value = '';
    showToast('Forgiveness sent with love 🕊️💕');
  });

  renderForgiveness(entries);
}

function renderForgiveness(entries) {
  document.getElementById('forgivenessWall').innerHTML = entries.map(e => {
    const d = new Date(e.date);
    const dateStr = d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    return `
      <div class="forgiveness-card">
        <p class="text-rose-600 mb-2">${e.text}</p>
        <p class="text-rose-300 text-sm">${dateStr} 🕊️</p>
      </div>
    `;
  }).join('');
}

// ===== locked Wellness Section =====
// ===== MUSIC TOGGLE =====
function initMusicToggle() {
  const audio = new Audio('Kushagra__Bharath_-_Finding_Her__Lyrics_.mp3');
  audio.loop = true;
  audio.volume = 0.5;

  let playing = false;
  const toggle = document.getElementById('musicToggle');
  const icon = document.getElementById('musicIcon');

  toggle.addEventListener('click', () => {
    playing = !playing;
    if (playing) {
      audio.play();
      icon.setAttribute('data-lucide', 'volume-2');
      showToast('♪ Now playing: Finding Her 🎵');
    } else {
      audio.pause();
      icon.setAttribute('data-lucide', 'volume-x');
      showToast('Music paused 🎵');
    }
    lucide.createIcons();
  });
}

// ===== MODALS =====
function initModals() {
  // Close modals on overlay click
  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.add('hidden');
    });
  });
}

// ===== TOAST =====
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== SCROLL OBSERVER =====
function initScrollObserver() {
  // Make home visible immediately
  document.getElementById('home').classList.add('section-visible');
  observeSections();
}

function observeSections() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('section-visible');
      }
    });
  }, { threshold: 0.05 });

  document.querySelectorAll('section').forEach(s => observer.observe(s));
}

function observeElements() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0) translateX(0)';
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('[data-animate]').forEach(el => {
    observer.observe(el);
  });
}