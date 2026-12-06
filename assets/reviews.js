/* ── EDIT REVIEWS HERE ── Paste real Google reviews. Keep the format. */
const REVIEWS = [
  {
    text: "Really good Dj even for a Latin party completely in Spanish great job!",
    author: "Anggi Garcia",
    source: "google",
    note: "Latin party"
  },
  {
    text: "Nick is the best of the best when it comes to DJing and MCing! He brings life to the party and always does a phenomenal job! Nick MC'd my wedding, kept the night on track, and hyped our guests! Highly recommend if you are looking for someone great to Dj or MC your next event!",
    author: "Helena Bou",
    source: "google",
    note: "Wedding MC"
  },
  {
    text: "I have attended a fair few of Nick's events throughout the years and he is consistently one of the best DJs I have seen perform. His understanding of the crowd and different styles of music based on the occasion is next level. My preference is RnB and EDM but Nick does it all! Highly recommend.",
    author: "Matthew Jay",
    source: "google",
    note: "Wedding in Thailand"
  },
  {
    text: "Nick is the best of the best when it comes to DJing and MCing! He brings life to the party and always does a phenomenal job! Nick also MC'd our wedding, kept the night on track, and hyped our guests! Highly recommend if you are looking for someone great to Dj or MC your next event!",
    author: "Helena &amp; Michael",
    source: "bridebook",
    note: "Married May 2026 &middot; Bridebook"
  },
  {
    text: "We cannot speak highly enough of our experience with Nick at our Christmas party last year. From start to finish, his service was absolutely top-notch. Nick quickly became our new favourite DJ, demonstrating an exceptional ability to accommodate our needs and preferences. He curated a fantastic playlist that kept our guests dancing all night long, and managed everything with remarkable ease and professionalism — truly no fuss whatsoever! We eagerly anticipate having him back for our next event!",
    author: "Serina Sperling",
    source: "testimonial",
    note: "Corporate Christmas party"
  },
  {
    text: "Absolutely incredible DJ! From start to finish, the music selection was perfect and kept everyone on the dance floor all night. Professional, reliable, and knew exactly how to read the crowd and create an amazing atmosphere. The sound quality and setup were top-notch, and they made the event unforgettable. Highly recommend for any wedding, party, or special event — truly a 5-star experience!",
    author: "Pepe's Pizzeria",
    source: "google",
    note: "Venue"
  },
  {
    text: "Nick is an amazing DJ who knows exactly how to read a crowd and keep the energy and atmosphere going. He plays off the vibe of the room, interacts with everyone and is always happy to take song requests. He knows how to get everyone involved and keep the good times rolling. Highly recommend Nick to anyone looking for a DJ who goes above and beyond!",
    author: "Trent Fitzpatrick",
    source: "google",
    note: "Vision PT Christmas party"
  },
  {
    text: "DJ Nick is a fantastic DJ, he listened to every request and timed everything perfectly. He's an impeccable guy and an even better DJ.",
    author: "Lucas Ullmann",
    source: "google",
    note: ""
  },
  {
    text: "We had DJ Nick Pap play at both a 50th birthday and a child's christening, and he was incredible at both. He really read the room and uplifted the whole vibe by mixing different genres to suit everyone in the room, all ages and all cultures. It kept everyone dancing, laughing and having fun from start to finish. Fun, exciting, professional and so easy to deal with. Highly recommend Nick for any event!",
    author: "Dana Stankovic",
    source: "google",
    note: "50th & christening"
  },
  {
    text: "Nick Pap brings a whole other level to any event! A true professional in his field that knows how to work a crowd. If your looking to hold an event that your guests will remember for a long time and hold it as the new standard, then DJ Nick Pap is your man! I can not recommend highly enough.",
    author: "Mathew Ghobrial",
    source: "google",
    note: ""
  },
  {
    text: "Nick is reliable, professional and knows how to win the crowd. He took onboard our song suggestions before the event, and during the event responded according to the crowd. This was our second event with Nick, and I'll have him again!!",
    author: "Patricia Ullmann",
    source: "google",
    note: ""
  },
  {
    text: "Worked with Nick back when I was bartending and he was DJing at our venue. Always brought great energy, knew how to read the crowd and kept everyone on the dance floor. Great DJ and an even better bloke. Highly recommend!",
    author: "Peter Pelekanos",
    source: "google",
    note: ""
  },
  {
    text: "The music was absolutely perfect for the night, creating a fantastic atmosphere and keeping everyone entertained. A great selection of songs that helped make a very special 60th celebration even more memorable!",
    author: "Anna Dimitratos",
    source: "google",
    note: "60th birthday"
  },
  {
    text: "Great DJ, kept the energy going all night and knew exactly what to play to get everyone involved. Easy to deal with, professional and made the whole night run smoothly. Would definitely recommend!",
    author: "Louis D'Arrigo",
    source: "google",
    note: "Boat birthday party"
  },
  {
    text: "I've used this DJ for a couple of parties now and they've been fantastic every time. Great music selection, professional, easy to deal with, and really knew how to keep the crowd entertained all night. Would highly recommend him for any parties or events.",
    author: "Jacob Demetriou",
    source: "google",
    note: "21st birthday"
  },
  {
    text: "Our clients always have a great time when Nick is the DJ for their event. We highly recommend his services and we'll continue to work with him.",
    author: "Tommie Tsiamis",
    source: "google",
    note: "Event agency"
  },
  {
    text: "Nick was accommodating with playing the music I liked for my birthday! He also added his own touch and we all had a fantastic night. Nick is friendly and is a great DJ!",
    author: "Fiona Tzouramanis",
    source: "google",
    note: "Birthday"
  },
  {
    text: "Nick is highly professional, reliable and most importantly knows how to get the space moving. Would highly recommend.",
    author: "James Raad",
    source: "google",
    note: "Venue patron"
  },
  {
    text: "Nick was awesome, great energy, track selection and vibe for the night. Definitely recommend!",
    author: "Theodore",
    source: "google",
    note: ""
  },
  {
    text: "One of the best DJs I have come across! We had a great night! Thank you for keeping us on the dance floor!",
    author: "Silvi",
    source: "google",
    note: ""
  },
  {
    text: "Really great experience from start to finish. Fantastic tunes, great atmosphere and just an overall brilliant DJ!",
    author: "Louis Karpathios",
    source: "google",
    note: ""
  },
  {
    text: "Thank you DJ Nick for entertaining us on Saturday. You had us on the dance floor all night.",
    author: "P. An",
    source: "google",
    note: ""
  }
];

(function () {
  const track = document.getElementById('reviewsCarousel');
  const dotsWrap = document.getElementById('reviewsDots');
  if (!track || !REVIEWS.length) return;

  const verified = '<svg class="g-verified" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path fill="#4285F4" d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z"/><path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z"/><path fill="#FBBC05" d="M11.69 28.18C11.25 26.86 11 25.45 11 24s.25-2.86.69-4.18v-5.7H4.34C2.85 17.09 2 20.45 2 24s.85 6.91 2.34 9.88l7.35-5.7z"/><path fill="#EA4335" d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z"/></svg>';

  // A page can pick which review shows first: data-first="Author name" on the carousel
  const first = REVIEWS.findIndex(r => r.author === track.dataset.first);
  if (first > 0) REVIEWS.unshift(REVIEWS.splice(first, 1)[0]);

  REVIEWS.forEach((r, i) => {
    const slide = document.createElement('div');
    slide.className = 'review-slide' + (i === 0 ? ' active' : '');
    slide.innerHTML =
      '<div class="review-stars">★★★★★</div>' +
      '<p class="review-text">"' + r.text + '"</p>' +
      '<div class="review-author">' + (r.source === 'google' ? verified : '') + '<span>' + r.author + (r.note ? ' &middot; ' + r.note : '') + (r.source === 'testimonial' ? ' &middot; Client testimonial' : '') + '</span></div>';
    track.appendChild(slide);
  });

  const slides = track.querySelectorAll('.review-slide');
  let cur = 0, timer = null, paused = false, userControlled = false, counter = null;
  if (REVIEWS.length > 1) {
    dotsWrap.innerHTML =
      '<button type="button" class="reviews-nav-btn" data-dir="-1" aria-label="Previous review">&#8249;</button>' +
      '<span class="reviews-count" aria-live="polite"></span>' +
      '<button type="button" class="reviews-nav-btn" data-dir="1" aria-label="Next review">&#8250;</button>';
    counter = dotsWrap.querySelector('.reviews-count');
    dotsWrap.querySelectorAll('.reviews-nav-btn').forEach(b =>
      b.addEventListener('click', () => { userControlled = true; go(cur + Number(b.dataset.dir)); }));
  }

  // Longer reviews stay up longer: ~8s minimum, up to 20s
  function delayFor(i) { return Math.min(20000, Math.max(8000, 4000 + REVIEWS[i].text.length * 45)); }

  function go(n) {
    slides[cur].classList.remove('active');
    cur = (n + slides.length) % slides.length;
    slides[cur].classList.add('active');
    if (counter) counter.textContent = (cur + 1) + ' / ' + slides.length;
    schedule();
  }
  function schedule() {
    clearTimeout(timer);
    if (slides.length < 2 || paused || userControlled) return;
    timer = setTimeout(() => go(cur + 1), delayFor(cur));
  }
  function pause() { paused = true; clearTimeout(timer); }
  function resume() { paused = false; schedule(); }

  // Pause while someone is reading (hover, focus or touch)
  const section = track.closest('section') || track;
  section.addEventListener('mouseenter', pause);
  section.addEventListener('mouseleave', resume);
  section.addEventListener('focusin', pause);
  section.addEventListener('focusout', resume);

  // Swipe left/right on phones
  let startX = null;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; pause(); }, { passive: true });
  track.addEventListener('touchend', e => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    startX = null;
    if (Math.abs(dx) > 40) { userControlled = true; go(cur + (dx < 0 ? 1 : -1)); }
  }, { passive: true });

  // Keyboard arrows when the carousel area has focus
  section.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { userControlled = true; go(cur + 1); }
    if (e.key === 'ArrowLeft') { userControlled = true; go(cur - 1); }
  });

  if (counter) counter.textContent = '1 / ' + slides.length;
  schedule();
})();
