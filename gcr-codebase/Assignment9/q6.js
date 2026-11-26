$(function () {
  // 5. Insert a success message dynamically into the DOM
  function msg(text) {
    const $m = $('<div class="msg"></div>').text(text).appendTo('#messages');
    setTimeout(() => $m.fadeOut(400, () => $m.remove()), 3000);
  }
  // Notifications are enabled while at least one topic is subscribed
  function refreshStatus() {
    $('#status').text($('.topic.subscribed').length ? 'Enabled' : 'Disabled');
  }

  // Attach .on() click handlers to a topic's buttons (used for old AND new topics)
  function bindTopic($li) {
    const name = $li.find('.t').text();
    // 1. Subscribe -> enable notifications
    $li.find('.sub').on('click', function () {
      $li.addClass('subscribed'); refreshStatus(); msg('Subscribed to ' + name);
    });
    // 2. Unsubscribe -> disable notifications
    $li.find('.unsub').on('click', function () {
      $li.removeClass('subscribed'); refreshStatus(); msg('Unsubscribed from ' + name);
    });
    // 4. Remove -> detach handlers with .off(), then remove the item
    $li.find('.remove').on('click', function () {
      $li.find('button').off('click');
      $li.removeClass('subscribed').fadeOut(300, function () { $li.remove(); refreshStatus(); });
      msg('Removed ' + name);
    });
  }
  $('.topic').each(function () { bindTopic($(this)); });

  // 3. Dynamically add topics and attach .on() events to them
  $('#add').on('click', function () {
    const name = $.trim($('#newTopic').val());
    if (!name) { msg('Please enter a topic name'); return; }
    const $li = $('<li class="topic"><span class="t"></span> <button class="sub">Subscribe</button><button class="unsub">Unsubscribe</button><button class="remove">Remove</button></li>');
    $li.find('.t').text(name);
    $('#topics').append($li);
    bindTopic($li);
    $('#newTopic').val('');
    msg('Topic "' + name + '" added');
  });
});
