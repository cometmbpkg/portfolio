(function () {
  "use strict";

  if (window.hljs) window.hljs.highlightAll();

  (function () {
    var videos = Array.prototype.slice.call(document.querySelectorAll("video[data-autoplay]"));
    if (!videos.length) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    function play(v) {
      v.muted = true;
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
    }

    if (!("IntersectionObserver" in window)) { videos.forEach(play); return; }
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) play(e.target); else e.target.pause();
      });
    }, { threshold: 0.25 });
    videos.forEach(function (v) { seen.observe(v); });
  })();

  var links = Array.prototype.slice.call(document.querySelectorAll("a[data-lightbox]"));
  if (!links.length) return;

  var box, img, caption, count, closeBtn, index = 0, lastFocus = null;

  function build() {
    box = document.createElement("div");
    box.className = "lightbox";
    box.hidden = true;
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Image viewer");

    closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "lightbox__close";
    closeBtn.textContent = "close";
    closeBtn.setAttribute("aria-label", "Close image viewer");

    count = document.createElement("span");
    count.className = "lightbox__count";

    img = document.createElement("img");
    img.alt = "";

    caption = document.createElement("p");
    caption.className = "lightbox__caption";

    box.appendChild(count);
    box.appendChild(closeBtn);
    box.appendChild(img);
    box.appendChild(caption);
    document.body.appendChild(box);

    box.addEventListener("click", close);
    document.addEventListener("keydown", onKey);
  }

  function show(i) {
    index = (i + links.length) % links.length;
    var link = links[index];
    var thumb = link.querySelector("img");
    var fig = link.closest("figure");
    var cap = fig && fig.querySelector("figcaption");
    img.src = link.href;
    img.alt = thumb ? thumb.alt : "";
    caption.textContent = cap ? cap.textContent : "";
    count.textContent = links.length > 1 ? (index + 1) + " / " + links.length : "";
  }

  function open(i) {
    if (!box) build();
    lastFocus = document.activeElement;
    show(i);
    box.hidden = false;
    document.body.classList.add("has-lightbox");
    closeBtn.focus();
  }

  function close() {
    if (!box || box.hidden) return;
    box.hidden = true;
    img.removeAttribute("src");
    document.body.classList.remove("has-lightbox");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function onKey(e) {
    if (box.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); show(index + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); show(index - 1); }
    else if (e.key === "Tab") { e.preventDefault(); closeBtn.focus(); }
  }

  links.forEach(function (link, i) {
    link.addEventListener("click", function (e) {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      open(i);
    });
  });
})();
