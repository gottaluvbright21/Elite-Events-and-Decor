// Shared JavaScript for Elite Events & Decor
document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
  }

  // Search and filter services as the visitor types.
  const search = document.getElementById('service-search');
  const serviceCards = [...document.querySelectorAll('.service-card')];
  const noResults = document.getElementById('no-results');
  if (search) search.addEventListener('input', () => {
    const term = search.value.trim().toLowerCase();
    let visible = 0;
    serviceCards.forEach(card => {
      const match = (card.dataset.search + ' ' + card.textContent).toLowerCase().includes(term);
      card.hidden = !match;
      if (match) visible++;
    });
    if (noResults) noResults.hidden = visible !== 0;
  });

  // Gallery lightbox.
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  if (lightbox && lightboxImage) {
    document.querySelectorAll('.gallery-item').forEach(button => button.addEventListener('click', () => {
      lightboxImage.src = button.dataset.full;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    }));
    const close = () => {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      lightboxImage.removeAttribute('src');
    };
    lightbox.querySelector('.lightbox-close').addEventListener('click', close);
    lightbox.addEventListener('click', event => { if (event.target === lightbox) close(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
  }

  // Client-side validation and AJAX-style demonstration.
  // A real server endpoint is required to store or email submissions.
  function handleForm(formId, statusId, successText, prepareEmail) {
    const form = document.getElementById(formId);
    const status = document.getElementById(statusId);
    if (!form || !status) return;
    form.addEventListener('submit', async event => {
      event.preventDefault();
      status.textContent = '';
      if (!form.checkValidity()) {
        form.reportValidity();
        status.textContent = 'Please complete all required fields correctly.';
        return;
      }
      const data = Object.fromEntries(new FormData(form).entries());
      status.textContent = 'Your information has been checked. ' + successText;
      if (prepareEmail) {
        const subject = encodeURIComponent(data.subject || 'Event enquiry');
        const body = encodeURIComponent(Object.entries(data).map(([key, value]) => `${key}: ${value}`).join('\n'));
        const mailto = `mailto:hello@eliteevents.example?subject=${subject}&body=${body}`;
        status.innerHTML = 'Your details are ready. <a href="' + mailto + '">Open your email app</a> to send the message.';
      } else {
        // Demonstrates asynchronous processing; connect a backend/API for real delivery.
        await new Promise(resolve => setTimeout(resolve, 400));
        form.reset();
        status.textContent = 'Demo submission complete. No information was sent or stored.';
      }
    });
  }
  handleForm('enquiry-form', 'enquiry-status', 'This is a demonstration; no information was sent.', false);
  handleForm('contact-form', 'contact-status', '', true);
});
