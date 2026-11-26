$(function () {
  // 4. Attribute selector: style products that have a data-discount attribute
  $('.product[data-discount]').each(function () {
    $(this).find('h3').append(' <small style="color:#e67e22">(' + $(this).attr('data-discount') + ' OFF)</small>');
  });

  // 1 & 5. Click product -> highlight; alert if out of stock (data attribute)
  $('.product').on('click', function () {
    $(this).toggleClass('highlight');
    if (Number($(this).data('stock')) === 0) {
      alert($(this).find('h3').first().text() + ' is out of stock!');
    }
  });

  // 2. Hover -> show / hide extra details
  $('.product').hover(
    function () { $(this).find('.details').slideDown(150); },
    function () { $(this).find('.details').slideUp(150); }
  );

  // 3. Favorite icon toggles "selected" class (stopPropagation so product isn't highlighted)
  $('.fav').on('click', function (e) {
    e.stopPropagation();
    $(this).toggleClass('selected');
  });
});
