
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

if (toggle && nav) {
  function closeMenu(returnFocus = false) {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    if (returnFocus) toggle.focus();
  }
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(link =>
    link.addEventListener('click', () => closeMenu())
  );
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) closeMenu(true);
  });
  document.addEventListener('click', event => {
    if (nav.classList.contains('open') && !nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });
  window.matchMedia('(min-width: 1101px)').addEventListener('change', event => {
    if (event.matches) closeMenu();
  });
}

// Profile image: try assets folder first, then project root.
const profileImage = document.querySelector('.profile-photo');
const profileFrame = document.querySelector('.profile-frame');

if (profileImage && profileFrame) {
  const imagePaths = [
    './assets/photo_Razi.webp',
    './assets/photo_Razi.jpg',
    './photo_Razi.jpg'
  ];

  let imagePathIndex = 0;

  const handleProfileError = () => {
    imagePathIndex++;

    if (imagePathIndex < imagePaths.length) {
      profileImage.src = imagePaths[imagePathIndex];
    } else {
      profileFrame.classList.add('image-missing');
    }
  };
  profileImage.addEventListener('error', handleProfileError);
  if (profileImage.complete && profileImage.naturalWidth === 0) handleProfileError();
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
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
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
  bookImage.addEventListener('load', () => bookCover.classList.remove('image-missing'));
  bookImage.addEventListener('error', markMissing);
  if (bookImage.complete && bookImage.naturalWidth === 0) markMissing();
}

// Sort gallery entries by their ISO date, newest first. Undated entries stay last.
const gallery = document.querySelector('.gallery');
if (gallery) {
  const entries = Array.from(gallery.querySelectorAll('.photo'));
  const dateKey = photo => {
    const value = photo.querySelector('time[datetime]')?.getAttribute('datetime') || '';
    return /^\d{4}(?:-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12]\d|3[01]))?)?$/.test(value) ? value : '';
  };
  const sorted = [...entries].sort((a, b) => dateKey(b).localeCompare(dateKey(a)));
  if (sorted.some((photo, index) => photo !== entries[index])) {
    sorted.forEach(photo => gallery.appendChild(photo));
  }
}

// Hide only gallery photos that fail to load. Real entries remain visible.
const photos = document.querySelectorAll('.gallery .photo');
const galleryEmpty = document.querySelector('.gallery-empty');
const refreshGallery = () => {
  if (galleryEmpty) galleryEmpty.hidden = [...photos].some(photo => !photo.hidden);
};
photos.forEach(photo => {
  const img = photo.querySelector('img');
  if (!img) { photo.hidden = true; return; }
  const markMissing = () => { photo.hidden = true; refreshGallery(); };
  img.addEventListener('error', markMissing);
  if (img.complete && img.naturalWidth === 0) markMissing();
});
refreshGallery();

// Enlarge gallery photos and FocalDesk screenshots, with an explicit close button.
const lightbox = document.getElementById('lightbox');
if (lightbox) {
  const lightboxImage = lightbox.querySelector('img');
  const closeButton = lightbox.querySelector('.lightbox-close');
  let opener;
  document.querySelectorAll('.shot').forEach(shot => {
    shot.addEventListener('click', () => {
      const img = shot.querySelector('img');
      if (!img || !img.naturalWidth) return;
      opener = shot;
      lightboxImage.src = shot.dataset.fullSrc || img.currentSrc || img.src;
      lightboxImage.alt = img.alt;
      lightbox.showModal();
    });
  });
  closeButton?.addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener('close', () => {
    opener?.focus();
    lightboxImage.removeAttribute('src');
  });
}
