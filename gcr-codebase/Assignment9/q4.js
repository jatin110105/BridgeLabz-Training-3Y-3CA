$(function () {
  // helper: banner in manual list chosen by the dropdown (specific banner)
  const target = () => $('#list .' + $('#target').val());

  $('#hide').on('click', () => target().hide());        // 1. hide
  $('#show').on('click', () => target().show());        // 2. show
  $('#slideUp').on('click', () => target().slideUp());  // 3. slide up / down
  $('#slideDown').on('click', () => target().slideDown());
  $('#fadeOut').on('click', () => target().fadeOut());  // 4. fade out / in
  $('#fadeIn').on('click', () => target().fadeIn());

  // 5. Auto-rotate banners every 5 seconds using fadeOut / fadeIn
  const $slides = $('#rotator .slide');
  let i = 0;
  $slides.eq(0).show();
  setInterval(function () {
    $slides.eq(i).fadeOut(400, function () {
      i = (i + 1) % $slides.length;
      $slides.eq(i).fadeIn(400);
    });
  }, 5000);
});
