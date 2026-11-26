$(function () {
  // Pick greeting from the current hour (Morning / Afternoon / Evening)
  function timeGreeting() {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning, Visitor!';
    if (h < 17) return 'Good Afternoon, Visitor!';
    return 'Good Evening, Visitor!';
  }
  const quotes = [
    'Believe you can and you are halfway there.',
    'Dream big. Start small. Act now.',
    'Success is the sum of small efforts repeated daily.',
    'Your only limit is your mind.',
    'Push yourself, because no one else will do it for you.'
  ];
  // 1. Personalized greeting on page load
  $('#greeting').text(timeGreeting());

  // 2. Change greeting -> random motivational quote
  $('#changeBtn').on('click', function () {
    $('#greeting').text(quotes[Math.floor(Math.random() * quotes.length)]);
  });

  // 3. Toggle visibility of welcome message
  $('#toggleBtn').on('click', function () { $('#welcome').toggle(); });

  // 4. Alert when greeting is clicked
  $('#greeting').on('click', function () { alert('You clicked: ' + $(this).text()); });
});
