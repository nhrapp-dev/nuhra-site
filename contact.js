(function () {
  var nodes = document.querySelectorAll("[data-protected-mail]");
  if (!nodes.length) return;

  var address = ["contact", "nuhra", "fr"].join("@").replace("@fr", ".fr");
  nodes.forEach(function (node) {
    var link = document.createElement("a");
    link.href = "mailto:" + address;
    link.textContent = address;
    node.replaceChildren(link);
  });
})();
