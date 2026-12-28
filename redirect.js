// Handle GitHub Pages 404.html SPA redirect before app boots
(function () {
  var params = new URLSearchParams(window.location.search);
  var redirect = params.get("__path");
  if (!redirect) return;
  try {
    var target = decodeURIComponent(redirect);
    if (
      target.charAt(0) === "/" &&
      target.charAt(1) !== "/" &&
      target.indexOf("\\") === -1
    ) {
      window.history.replaceState(null, "", target);
    }
  } catch (e) {}
})();
