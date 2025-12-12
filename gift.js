  const slide = document.querySelector('.slide');
  const next = document.querySelector('.next');
  const prev = document.querySelector('.prev');

  const scrollAmount = 340; // Adjust based on card width

  next.addEventListener('click', () => {
    slide.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  });

  prev.addEventListener('click', () => {
    slide.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });
