// Preserve custom paths like /projects/offload and /admin on GitHub Pages
(function () {
  var p = window.location.pathname || "/";
  if (p.charAt(0) !== "/" || p.charAt(1) === "/" || p.indexOf("\\") !== -1) {
    p = "/";
  }
  var path = p + window.location.search + window.location.hash;
  window.location.replace("/?__path=" + encodeURIComponent(path));
})();
