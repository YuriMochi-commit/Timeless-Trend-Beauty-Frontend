'use strict';
// Site search and click-to-enlarge images.
(function () {
  var ext = document.documentElement.dataset.site === 'jsp';
  var pages = [
    ['Wedding Guest Dresses', 'WeddingGuestDresses.html', 'weddingguestdresses.jsp'],
    ['Party Outfits', 'PartyOutfits.html', 'partyoutfits.jsp'],
    ['Beach Wear', 'BeachWear.html', 'beachwears.jsp'],
    ['Work Outfits', 'WorkOutfit.html', 'workoutfits.jsp'],
    ['Street Wear', 'StreetWear.html', 'streetwears.jsp'],
    ['Luxury Fashion', 'LuxryFashion.html', 'luxuryfashions.jsp'],
    ['Men Fashion', 'ManFashion.html', 'menfashion.jsp'],
    ['Women Fashion', 'WomenFashion.html', 'womenfashion.jsp'],
    ['Men Hair Style / Face Shape', 'MenHairStyle.html', 'menfaceshape.jsp'],
    ['Women Hair Style / Face Shape', 'WomenHairStyle.html', 'womenfaceshape.jsp'],
    ['Skincare', 'SkinCare.html', 'skincares.jsp'],
    ['Men Makeup', 'MenMakeUp.html', 'menmakeup.jsp'],
    ['Women Makeup', 'WomenMakeUp.html', 'womenmakeup.jsp'],
    ['Bob Cut', 'BobCut.html', 'bobcut.jsp'], ['Butterfly Cut', 'ButterflyCut.html', 'butterflycut.jsp'],
    ['Curls Cut', 'CurlsCut.html', 'curlscut.jsp'], ['Fade Cut', 'FadeCut.html', 'fadecut.jsp'],
    ['Fringe Cut', 'FringeCut.html', 'fringe.jsp'], ['Hime Cut', 'HimeCut.html', 'himecut.jsp'],
    ['Layered Cut', 'LayeredCut.html', 'layeredcut.jsp'], ['Long Trim', 'LongTrim.html', 'longtrim.jsp'],
    ['Side Parted', 'SideParted.html', 'sideparted.jsp'], ['Two Block Cut', 'TwoBlock.html', 'twoblock.jsp'],
    ['Under Cut', 'UnderCut.html', 'undercut.jsp'], ['Wolf Cut', 'WolfCut.html', 'wolfcut.jsp'],
    ['Body Shape and BMI Calculator', 'BMI.html', 'bmi.jsp'],
    ['About Us', 'about.html', 'aboutus.jsp'], ['Contact', 'contact.html', 'contact.jsp']
  ];
  var input = document.getElementById('site-search');
  var list = document.getElementById('site-results');
  function matches() {
    var q = input.value.trim().toLowerCase();
    return q ? pages.filter(function (p) { return p[0].toLowerCase().indexOf(q) !== -1; }) : [];
  }
  if (input && list) {
    input.addEventListener('input', function () {
      list.innerHTML = '';
      list.hidden = !input.value.trim();
      var found = matches();
      found.forEach(function (p) {
        var li = document.createElement('li'), a = document.createElement('a');
        a.textContent = p[0];
        a.href = p[ext ? 2 : 1];
        li.appendChild(a);
        list.appendChild(li);
      });
      if (!found.length) list.innerHTML = '<li class="empty">No results</li>';
    });
    input.form.addEventListener('submit', function (e) {
      e.preventDefault();
      var found = matches();
      if (found.length) location.href = found[0][ext ? 2 : 1];
    });
    document.addEventListener('click', function (e) { if (!input.form.contains(e.target)) list.hidden = true; });
  }
  function close() { var v = document.querySelector('.ttb-viewer'); if (v) v.remove(); }
  document.addEventListener('click', function (e) {
    if (e.target.closest('.ttb-viewer')) return close();
    var zoom = e.target.closest('.courses .img-box, .js-zoom');
    if (!zoom || (e.target.closest('a[href]') && !e.target.closest('.js-zoom'))) return;
    var scope = zoom.closest('.courses') || zoom;
    var img = scope.querySelector('img');
    if (!img) return;
    e.preventDefault();
    var viewer = document.createElement('div');
    viewer.className = 'ttb-viewer';
    viewer.appendChild(Object.assign(document.createElement('img'), { src: img.src, alt: img.alt }));
    document.body.appendChild(viewer);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
