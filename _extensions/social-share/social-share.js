(function () {
  var pageUrl = encodeURIComponent(window.location.href);
  document.querySelectorAll('a[href*="__SOCIAL_SHARE_URL__"]').forEach(function (a) {
    a.href = a.href.replaceAll('__SOCIAL_SHARE_URL__', pageUrl);
  });
})();
