// Beautiful Women Style — homepage filters + hide unfilled ad slots.
(function () {
  // Filter pills on the homepage grid.
  var pills = document.querySelectorAll('.filter-pill');
  var cards = document.querySelectorAll('.look-card');
  pills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      pills.forEach(function (p) { p.classList.remove('active'); });
      pill.classList.add('active');
      var filter = pill.getAttribute('data-filter');
      cards.forEach(function (card) {
        card.style.display = (filter === 'all' || card.getAttribute('data-board') === filter) ? '' : 'none';
      });
    });
  });

  // Hide ad slots that stay unfilled after 8 seconds.
  setTimeout(function () {
    document.querySelectorAll('.ad-slot').forEach(function (slot) {
      var iframe = slot.querySelector('iframe');
      var filled = false;
      if (iframe) {
        try {
          var doc = iframe.contentDocument || (iframe.contentWindow && iframe.contentWindow.document);
          if (doc && doc.body && doc.body.innerHTML.trim() !== '') { filled = true; }
        } catch (e) {
          filled = true; // cross-origin iframe: assume it served something
        }
        if (iframe.offsetHeight > 0) { filled = true; }
      }
      if (!filled) { slot.style.display = 'none'; }
    });
  }, 8000);
})();
