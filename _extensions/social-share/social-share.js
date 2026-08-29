(function () {
  function applyShareUrl() {
    var url = encodeURIComponent(window.location.href);
    document.querySelectorAll('a[href*="__SOCIAL_SHARE_URL__"], a[onclick*="__SOCIAL_SHARE_URL__"]').forEach(function (a) {
      var href = a.getAttribute('href');
      var onclick = a.getAttribute('onclick');

      if (href) {
        a.setAttribute('href', href.replace(/__SOCIAL_SHARE_URL__/g, url));
      }

      if (onclick) {
        a.setAttribute('onclick', onclick.replace(/__SOCIAL_SHARE_URL__/g, url));
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyShareUrl);
  } else {
    applyShareUrl();
  }

  // Quarto may normalize external links later; run once more after full load.
  window.addEventListener('load', applyShareUrl);
})();