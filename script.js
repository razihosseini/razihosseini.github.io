
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  nav.querySelectorAll('a').forEach(link =>
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    })
  );
}

// Profile image: try assets folder first, then project root.
const profileImage = document.querySelector('.profile-photo');
const profileFrame = document.querySelector('.profile-frame');

if (profileImage && profileFrame) {
  const imagePaths = [
    './assets/photo_Razi.jpg',
    './photo_Razi.jpg'
  ];

  let imagePathIndex = 0;

  profileImage.addEventListener('error', () => {
    imagePathIndex++;

    if (imagePathIndex < imagePaths.length) {
      profileImage.src = imagePaths[imagePathIndex];
    } else {
      profileFrame.classList.add('image-missing');
    }
  });
}

// Back to top button appears after scrolling 320px.
const backToTop = document.querySelector('.back-to-top');

if (backToTop) {
  const updateBackToTop = () => {
    backToTop.classList.toggle(
      'visible',
      window.scrollY > 320
    );
  };

  window.addEventListener(
    'scroll',
    updateBackToTop,
    { passive: true }
  );

  updateBackToTop();

  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Automatically update copyright year.
const year = document.getElementById('year');

if (year) {
  year.textContent = new Date().getFullYear();
}


// Book cover: show a placeholder until assets/book-cover.jpg exists.
const bookCover = document.querySelector('.book-cover');
const bookImage = bookCover && bookCover.querySelector('img');

if (bookImage) {
  const markMissing = () => bookCover.classList.add('image-missing');
  bookImage.addEventListener('error', markMissing);
  if (bookImage.complete && bookImage.naturalWidth === 0) markMissing();
}

// FocalDesk screenshots open larger in a simple lightbox.
const lightbox = document.getElementById('lightbox');

if (lightbox) {
  const lightboxImage = lightbox.querySelector('img');

  document.querySelectorAll('.shot').forEach(shot =>
    shot.addEventListener('click', () => {
      const img = shot.querySelector('img');
      lightboxImage.src = img.src;
      lightboxImage.alt = img.alt;
      lightbox.showModal();
    })
  );

  lightbox.addEventListener('click', () => lightbox.close());
}
