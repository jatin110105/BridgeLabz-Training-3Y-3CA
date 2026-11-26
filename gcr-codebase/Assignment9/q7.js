$(function () {
  const $courses = $('.course');
  // Remember original text so highlighting can be reset
  $courses.each(function () { $(this).data('orig', $(this).text()); });
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  function update() {
    const term = $.trim($('#search').val()).toLowerCase();
    let matched = 0;
    $courses.each(function () {
      const $c = $(this), text = $c.data('orig');
      if (!term || text.toLowerCase().indexOf(term) !== -1) {
        matched++;
        $c.show();                                   // 3. show matching
        if (term) {                                  // 2. highlight matched text with .css()
          $c.html(text.replace(new RegExp('(' + esc(term) + ')', 'gi'), '<span class="m">$1</span>'));
          $c.find('.m').css({ background: 'yellow', fontWeight: 'bold' });
        } else { $c.text(text); }
      } else { $c.hide(); }                          // 3. hide non-matching
    });
    $('#count').text(matched + ' of ' + $courses.length); // 4. dynamic count
  }

  $('#search').on('keyup', update);   // 1. real-time filter
  $('#clear').on('click', function () { $('#search').val(''); update(); }); // 5. reset
  update();
});
