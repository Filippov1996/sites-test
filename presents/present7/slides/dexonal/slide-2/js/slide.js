$(function () {
  const btn = document.getElementById('goNext');
  const slide = document.querySelector('.t-slide');

  btn.addEventListener('click', () => {
    setTimeout(() => {
      app.nav.go('slide-3');
    }, 1000);
  });
});
