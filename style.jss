/* ===== Base & Scrollbar ===== */
* {
  scrollbar-width: thin;
  scrollbar-color: #fda4af #fff1f2;
}
*::-webkit-scrollbar { width: 8px; }
*::-webkit-scrollbar-track { background: #fff1f2; }
*::-webkit-scrollbar-thumb { background: #fda4af; border-radius: 999px; }
html { scroll-behavior: smooth; }
body { overflow-x: hidden; }

/* ===== Particles Canvas ===== */
#particlesCanvas {
  position: fixed;
  top: 0; left: 0;
  width: 100%; height: 100%;
  pointer-events: none;
  z-index: 9999;
}

/* ===== Glassmorphism ===== */
.glass-card {
  background: rgba(255,255,255,0.45);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255,255,255,0.6);
  border-radius: 1.5rem;
  box-shadow: 0 8px 32px rgba(244,63,94,0.08);
}
.glass-mini {
  background: rgba(255,255,255,0.35);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255,255,255,0.5);
  border-radius: 1rem;
}
.glass-btn {
  background: rgba(255,255,255,0.4);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255,255,255,0.6);
}

/* ===== Navigation ===== */
#navbar {
  background: rgba(255,240,245,0.7);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(255,255,255,0.5);
}
#navbar.scrolled {
  background: rgba(255,240,245,0.92);
  box-shadow: 0 2px 24px rgba(244,63,94,0.08);
}
.nav-link {
  color: #f43f5e;
  font-weight: 500;
  font-size: 0.9rem;
  position: relative;
  transition: color 0.3s;
}
.nav-link::after {
  content: '';
  position: absolute;
  bottom: -4px; left: 0;
  width: 0; height: 2px;
  background: linear-gradient(to right, #f43f5e, #f472b6);
  border-radius: 999px;
  transition: width 0.3s;
}
.nav-link:hover::after { width: 100%; }
.nav-link:hover { color: #e11d48; }
.nav-link-mobile {
  display: block;
  padding: 0.5rem 1rem;
  color: #f43f5e;
  font-weight: 500;
  border-radius: 0.75rem;
  transition: background 0.3s;
}
.nav-link-mobile:hover { background: rgba(244,63,94,0.08); }

/* ===== Hero ===== */
.hero-title {
  animation: heroGlow 3s ease-in-out infinite alternate;
  text-shadow: 0 0 40px rgba(244,63,94,0.15);
}
@keyframes heroGlow {
  0% { text-shadow: 0 0 20px rgba(244,63,94,0.1); }
  100% { text-shadow: 0 0 60px rgba(244,63,94,0.25); }
}

/* ===== Animations ===== */
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes fadeInDown {
  from { opacity: 0; transform: translateY(-20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-15px); }
}
@keyframes heartFloat {
  0% { opacity: 1; transform: translateY(0) scale(1); }
  100% { opacity: 0; transform: translateY(-120px) scale(0.5); }
}
@keyframes sparkle {
  0%, 100% { opacity: 0.3; transform: scale(0.8); }
  50% { opacity: 1; transform: scale(1.2); }
}
@keyframes pulse-slow {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}
@keyframes typing {
  from { width: 0; }
  to { width: 100%; }
}
@keyframes blink {
  50% { border-color: transparent; }
}
@keyframes heartbeat {
  0%, 100% { transform: scale(1); }
  14% { transform: scale(1.15); }
  28% { transform: scale(1); }
  42% { transform: scale(1.1); }
  70% { transform: scale(1); }
}
@keyframes slideInLeft {
  from { opacity: 0; transform: translateX(-60px); }
  to { opacity: 1; transform: translateX(0); }
}
@keyframes slideInRight {
  from { opacity: 0; transform: translateX(60px); }
  to { opacity: 1; transform: translateX(0); }
}
@keyframes scaleIn {
  from { opacity: 0; transform: scale(0.8); }
  to { opacity: 1; transform: scale(1); }
}
@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

.animate-fade-in { animation: fadeInUp 0.8s ease-out forwards; }
.animate-fade-in-delay { animation: fadeInUp 0.8s ease-out 0.3s forwards; opacity: 0; }
.animate-fade-in-delay-2 { animation: fadeInUp 0.8s ease-out 0.6s forwards; opacity: 0; }
.animate-fade-in-delay-3 { animation: fadeInUp 0.8s ease-out 0.9s forwards; opacity: 0; }
.animate-float { animation: float 3s ease-in-out infinite; }
.animate-pulse-slow { animation: pulse-slow 2s ease-in-out infinite; }
.animate-heartbeat { animation: heartbeat 1.5s ease-in-out infinite; }

/* ===== Timeline ===== */
.timeline-card {
  opacity: 0;
  transition: all 0.6s ease-out;
}
.timeline-card.visible { opacity: 1; }
.timeline-card.left.visible { animation: slideInLeft 0.6s ease-out forwards; }
.timeline-card.right.visible { animation: slideInRight 0.6s ease-out forwards; }
.timeline-dot {
  width: 16px; height: 16px;
  background: linear-gradient(135deg, #f43f5e, #f472b6);
  border-radius: 50%;
  box-shadow: 0 0 20px rgba(244,63,94,0.3);
  position: relative;
  z-index: 2;
}
.timeline-dot::after {
  content: '';
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 2px solid rgba(244,63,94,0.2);
  animation: pulse-slow 2s ease-in-out infinite;
}

/* ===== Gallery ===== */
.gallery-item {
  break-inside: avoid;
  border-radius: 1rem;
  overflow: hidden;
  position: relative;
  cursor: pointer;
  transition: transform 0.3s;
}
.gallery-item:hover {
  transform: scale(1.02);
}
.gallery-item:hover .gallery-overlay {
  opacity: 1;
}
.gallery-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(244,63,94,0.6), transparent);
  opacity: 0;
  transition: opacity 0.3s;
  display: flex;
  align-items: flex-end;
  padding: 1rem;
}
.gallery-overlay p {
  color: white;
  font-family: 'Dancing Script', cursive;
  font-size: 1rem;
}

/* ===== Favorite Cards ===== */
.fav-card {
  background: rgba(255,255,255,0.45);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255,255,255,0.6);
  border-radius: 1.5rem;
  padding: 1.5rem;
  text-align: center;
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  cursor: default;
  position: relative;
  overflow: hidden;
}
.fav-card::before {
  content: '';
  position: absolute;
  top: -50%; left: -50%;
  width: 200%; height: 200%;
  background: radial-gradient(circle, rgba(244,63,94,0.06) 0%, transparent 70%);
  opacity: 0;
  transition: opacity 0.4s;
}
.fav-card:hover::before { opacity: 1; }
.fav-card:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 16px 40px rgba(244,63,94,0.15);
  border-color: rgba(244,63,94,0.2);
}
.fav-card .fav-emoji {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  display: block;
  animation: float 3s ease-in-out infinite;
}
.fav-card:nth-child(even) .fav-emoji { animation-delay: 0.5s; }

/* ===== Love Letters ===== */
.letter-card {
  background: rgba(255,255,255,0.5);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255,255,255,0.6);
  border-radius: 1.5rem;
  overflow: hidden;
  transition: all 0.4s;
}
.letter-card:hover {
  transform: scale(1.01);
  box-shadow: 0 12px 32px rgba(244,63,94,0.12);
}
.letter-content {
  font-family: 'Dancing Script', cursive;
  font-size: 1.1rem;
  line-height: 1.8;
  color: #9f1239;
  position: relative;
}
.letter-content .typing-cursor {
  display: inline-block;
  width: 2px;
  height: 1.2em;
  background: #f43f5e;
  animation: blink 0.8s infinite;
  vertical-align: text-bottom;
  margin-left: 2px;
}
.heart-beat {
  display: inline-block;
  animation: heartbeat 1.5s ease-in-out infinite;
}

/* ===== Mood Buttons ===== */
.mood-btn, .wellness-mood {
  width: 52px; height: 52px;
  border-radius: 50%;
  border: 2px solid rgba(244,63,94,0.1);
  background: rgba(255,255,255,0.5);
  font-size: 1.5rem;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}
.mood-btn:hover, .wellness-mood:hover {
  transform: scale(1.15);
  border-color: rgba(244,63,94,0.3);
  background: rgba(255,255,255,0.8);
  box-shadow: 0 4px 16px rgba(244,63,94,0.15);
}
.mood-btn.active, .wellness-mood.active {
  border-color: #f43f5e;
  background: rgba(244,63,94,0.1);
  transform: scale(1.1);
}

/* ===== Dream Cards ===== */
.dream-card {
  background: rgba(255,255,255,0.45);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255,255,255,0.6);
  border-radius: 1.5rem;
  overflow: hidden;
  transition: all 0.4s;
  cursor: default;
}
.dream-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 32px rgba(244,63,94,0.12);
}
.dream-card.completed {
  opacity: 0.7;
}
.dream-card.completed .dream-title {
  text-decoration: line-through;
}

/* ===== Forgiveness ===== */
.forgiveness-card {
  background: rgba(255,255,255,0.45);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255,255,255,0.6);
  border-radius: 1.5rem;
  padding: 1.5rem;
  animation: fadeInUp 0.5s ease-out;
}

/* ===== Modal ===== */
.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 150;
  background: rgba(0,0,0,0.4);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  animation: fadeInUp 0.3s ease-out;
}
.modal-input {
  width: 100%;
  background: rgba(255,255,255,0.5);
  border: 1px solid rgba(244,63,94,0.15);
  border-radius: 0.75rem;
  padding: 0.75rem 1rem;
  color: #9f1239;
  outline: none;
  transition: border-color 0.3s;
  font-family: 'Quicksand', sans-serif;
}
.modal-input:focus { border-color: #fda4af; }
.modal-input::placeholder { color: #fda4af; }

/* ===== Toast ===== */
#toast.show {
  transform: translateY(0);
  opacity: 1;
}

/* ===== Wellness Self Care ===== */
.self-care-item {
  background: rgba(255,255,255,0.35);
  border: 1px solid rgba(255,255,255,0.5);
  border-radius: 1rem;
  padding: 1rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  transition: transform 0.3s;
}
.self-care-item:hover { transform: translateX(4px); }
.self-care-item .sc-emoji { font-size: 1.5rem; }

/* ===== Mood Log ===== */
.mood-log-entry {
  background: rgba(255,255,255,0.35);
  border: 1px solid rgba(255,255,255,0.5);
  border-radius: 0.75rem;
  padding: 0.5rem 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.9rem;
}

/* ===== Section Transitions ===== */
section {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s ease-out, transform 0.6s ease-out;
}
section.section-visible {
  opacity: 1;
  transform: translateY(0);
}
#home { opacity: 1; transform: none; }

/* ===== Responsive ===== */
@media (max-width: 768px) {
  .fav-card .fav-emoji { font-size: 2rem; }
  .timeline-card .timeline-dot { display: none; }
}

/* ===== Countdown boxes ===== */
.countdown-box {
  background: rgba(255,255,255,0.35);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255,255,255,0.5);
  border-radius: 1rem;
  padding: 0.75rem 0.5rem;
  text-align: center;
}
.countdown-box .count-num {
  font-size: 1.5rem;
  font-weight: 700;
  color: #f43f5e;
  display: block;
}
.countdown-box .count-label {
  font-size: 0.7rem;
  color: #fda4af;
  text-transform: uppercase;
}

/* Saved note item */
.saved-note-item {
  background: rgba(255,255,255,0.4);
  border: 1px solid rgba(255,255,255,0.5);
  border-radius: 0.75rem;
  padding: 0.75rem;
  font-size: 0.9rem;
  color: #9f1239;
}