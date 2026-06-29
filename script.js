const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn?.addEventListener('click', () => nav.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
document.querySelectorAll('.photo-card').forEach(card => {
  card.addEventListener('click', () => {
    lightboxImg.src = card.dataset.full;
    lightbox.hidden = false;
  });
});
document.getElementById('closeLightbox')?.addEventListener('click', () => lightbox.hidden = true);
lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.hidden = true; });
document.getElementById('viewAllPhotos')?.addEventListener('click', () => {
  alert('All photos are already loaded on this standalone page. Add more photos to assets/photos and duplicate a photo card in index.html.');
});
