(function () {
  "use strict";

  var images = window.TIMEFOCUS_IMAGES || {};

  function dataUrl(path) {
    var encoded = images[path];
    if (!encoded) return null;
    var mime = "image/jpeg";
    if (path.endsWith(".png")) mime = "image/png";
    else if (path.endsWith(".ico")) mime = "image/x-icon";
    return "data:" + mime + ";base64," + encoded;
  }

  function apply(root) {
    root.querySelectorAll("img[src]").forEach(function (img) {
      var path = (img.getAttribute("src") || "").split("?")[0];
      var url = dataUrl(path);
      if (url) img.setAttribute("src", url);
    });
    root.querySelectorAll("link[rel='icon'], link[rel='apple-touch-icon']").forEach(function (link) {
      var path = (link.getAttribute("href") || "").split("?")[0];
      var url = dataUrl(path);
      if (url) link.setAttribute("href", url);
    });
  }

  apply(document);
  document.addEventListener("DOMContentLoaded", function () {
    apply(document);
  });
})();
