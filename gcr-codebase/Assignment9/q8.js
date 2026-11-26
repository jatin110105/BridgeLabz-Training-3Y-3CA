$(function () {
  let n = 5;
  const post = (title, body) => $('<article class="post"><h3></h3><p></p></article>')
    .find('h3').text(title).end().find('p').text(body).end();

  // 1. Append a new post at the end
  $('#add').on('click', function () {
    n++; $('#posts').append(post('New Post #' + n, 'Freshly added blog content.'));
  });
  // 2. Prepend featured post at top
  $('#prepend').on('click', function () {
    $('#posts').prepend(post('Featured Post', 'Top story of the day!').addClass('featured'));
  });
  // 3. Remove last post
  $('#removeLast').on('click', function () { $('#posts .post:last').remove(); });

  // 4. Add tags: .before() puts a tag before the title, .after() puts one after the paragraph
  $('#addTag').on('click', function () {
    $('#posts .post').each(function () {
      $(this).find('h3').before('<span class="tag">#featured</span>');
      $(this).find('p').after('<span class="tag">#blog</span>');
    });
    $(this).prop('disabled', true); // avoid duplicate tags
  });

  // 5. Highlight posts containing keyword
  $('#highlight').on('click', function () {
    const k = $.trim($('#keyword').val()).toLowerCase();
    $('.post').css('background', '#fff');
    if (!k) return;
    $('.post').filter(function () { return $(this).text().toLowerCase().indexOf(k) !== -1; })
              .css('background', '#fff3b0');
  });
});
