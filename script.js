const accordionButtons = document.querySelectorAll('.accordion button');
accordionButtons.forEach((button) => {
  button.addEventListener('click', () => {
    accordionButtons.forEach((b) => b.classList.remove('active'));
    button.classList.add('active');
  });
});
