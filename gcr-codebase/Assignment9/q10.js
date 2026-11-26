$(function () {
  // Simulated list of already-registered emails (for uniqueness check)
  const existing = ['test@gmail.com', 'admin@site.com', 'jatin@gla.ac.in', 'user@mail.com', 'demo@demo.com'];

  // 5. Mark a field valid/invalid with red border using .css()
  function mark(id, ok, msg) {
    $('#' + id).css('border', ok ? '2px solid green' : '2px solid red');
    $('#e-' + id).text(ok ? '' : msg);
    return ok;
  }

  $('#regForm').on('submit', function (e) {
    e.preventDefault();
    const name = $.trim($('#name').val());
    const email = $.trim($('#email').val()).toLowerCase();
    const pass = $('#password').val();

    // 1. Name not empty
    const n = mark('name', name !== '', 'Name is required');

    // 2. Email format + uniqueness
    let em = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    let emMsg = 'Invalid email format';
    if (em && existing.indexOf(email) !== -1) { em = false; emMsg = 'Email already registered'; }
    em = mark('email', em, emMsg);

    // 3. Password >= 8 chars
    const p = mark('password', pass.length >= 8, 'Minimum 8 characters');

    // 4. Success message if all valid
    if (n && em && p) {
      $('#result').html('<p class="ok">Registration successful! Welcome, ' + $('<i>').text(name).html() + '.</p>');
      existing.push(email);
    } else { $('#result').empty(); }
  });
});
