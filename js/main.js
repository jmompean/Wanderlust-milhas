document.querySelectorAll('.wl-faq-item').forEach((item) => {
  const question = item.querySelector('.wl-faq-question');
  const icon = item.querySelector('.wl-faq-icon');

  question.addEventListener('click', () => {
    const isOpen = item.classList.contains('is-open');

    document.querySelectorAll('.wl-faq-item.is-open').forEach((openItem) => {
      openItem.classList.remove('is-open');
      openItem.querySelector('.wl-faq-icon').textContent = '+';
    });

    if (!isOpen) {
      item.classList.add('is-open');
      icon.textContent = '–';
    }
  });
});
