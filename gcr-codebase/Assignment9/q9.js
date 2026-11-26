// jq1 = jQuery 1.12.4, jq3 = jQuery 3.7.1 (both live together thanks to noConflict(true))
console.log('v1:', jq1.fn.jquery, ' v2:', jq3.fn.jquery);

/* ---------- Version 1: carousel rotation + active widget highlight ---------- */
jq1(function ($) {
  const $s = $('#carousel .slide'); let i = 0;
  $s.eq(0).show();
  setInterval(function () {                     // 1. rotate every 3 seconds
    $s.eq(i).fadeOut(300, function () { i = (i + 1) % $s.length; $s.eq(i).fadeIn(300); });
  }, 3000);
  $('.widget').on('click', function () {        // 3. highlight active widget
    $('.widget').removeClass('active'); $(this).addClass('active');
  });
});

/* ---------- Version 2: modal popups + tooltips ---------- */
jq3(function ($) {
  $('#openModal').on('click', function (e) { e.stopPropagation(); $('#modal').fadeIn(); });   // 2. modal
  $('#closeModal').on('click', function () { $('#modal').fadeOut(); });
  $('#modal').on('click', function (e) { if (e.target === this) $(this).fadeOut(); });

  $('.tip').on('mouseenter', function (e) {      // 4. tooltips on hover
    $('#tip').text($(this).data('tip')).css({ top: e.pageY + 12, left: e.pageX + 12 }).show();
  }).on('mousemove', function (e) {
    $('#tip').css({ top: e.pageY + 12, left: e.pageX + 12 });
  }).on('mouseleave', function () { $('#tip').hide(); });
});
