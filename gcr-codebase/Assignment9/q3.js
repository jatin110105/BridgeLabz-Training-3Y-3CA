$(function () {
  // 1. Click question -> toggle its answer
  $('.question').on('click', function () { $(this).next('.answer').slideToggle(); });

  // 2. Hover -> change question colour (via class)
  $('.question').hover(
    function () { $(this).addClass('hover'); },
    function () { $(this).removeClass('hover'); }
  );

  // 3. Double click -> collapse ALL answers
  $('.question').on('dblclick', function () { $('.answer').slideUp(); });

  // 4. Focus on input -> highlight parent question
  $('.answer input').on('focus', function () {
    $(this).closest('.faq-item').find('.question').addClass('active');
  });

  // 5. Blur -> reset background
  $('.answer input').on('blur', function () {
    $(this).closest('.faq-item').find('.question').removeClass('active');
  });
});
