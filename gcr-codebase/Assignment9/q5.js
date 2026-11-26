$(function () {
  // 1. Click manager -> highlight all direct reports (matched by data-manager)
  $('.manager').on('click', function () {
    $('.employee').removeClass('hl');
    $('.employee[data-manager="' + $(this).data('id') + '"]').addClass('hl');
  });

  // 2. Hover employee -> show contact info using .next() (sibling after .name)
  $('.employee .name').hover(
    function () { $(this).next('.contact').show(); },
    function () { $(this).next('.contact').hide(); }
  );

  // 3. Click department -> colour all members using .children()
  $('.dept-name').on('click', function () {
    $(this).parent().children('.team').children('li').css('background', '#d6eaf8');
  });

  // 4. Random employee -> highlight sibling employees
  $('#random').on('click', function () {
    const $all = $('.employee');
    $all.removeClass('sib');
    const $pick = $all.eq(Math.floor(Math.random() * $all.length));
    $pick.siblings().addClass('sib');
    alert('Random pick: ' + $pick.find('.name').text());
  });

  // 5. Collapse/expand team using .parent() and .find()
  $('.toggle-team').on('click', function () {
    $(this).parent().find('.team').slideToggle();
  });
});
