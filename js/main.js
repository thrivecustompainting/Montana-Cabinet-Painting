// Montana Cabinet Painting site behavior
(function () {
  var PHONE = "(406) 207-7830";

  // Mobile menu: toggle, close on link tap, Escape, tap outside, or widening past the breakpoint
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    var setOpen = function (open, returnFocus) {
      nav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      if (!open && returnFocus) toggle.focus();
    };
    toggle.addEventListener("click", function () { setOpen(!nav.classList.contains("open")); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) setOpen(false, true);
    });
    document.addEventListener("click", function (e) {
      if (nav.classList.contains("open") && !nav.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
    });
    window.matchMedia("(min-width: 881px)").addEventListener("change", function (mq) { if (mq.matches) setOpen(false); });
  }

  // Before/after slider
  document.querySelectorAll("[data-ba]").forEach(function (ba) {
    var range = ba.querySelector(".ba-range");
    var set = function () {
      var v = Number(range.value);
      ba.style.setProperty("--pos", v + "%");
      range.setAttribute("aria-valuetext", v + "% before, " + (100 - v) + "% after");
    };
    range.addEventListener("input", set);
    set();
  });

  // Desktop browsers usually can't send texts. Text buttons take the visitor to the number,
  // focus it, and briefly highlight it; the URL hash updates so Back returns them.
  var isTouch = window.matchMedia("(pointer: coarse)").matches;
  var fallback = document.getElementById("sms-fallback");
  if (!isTouch && fallback) {
    fallback.hidden = false;
    document.querySelectorAll("a.js-sms").forEach(function (a) {
      a.setAttribute("title", "Text " + PHONE + " from your phone");
      a.addEventListener("click", function (e) {
        e.preventDefault();
        if (location.hash !== "#contact") history.pushState(null, "", "#contact");
        fallback.scrollIntoView({ behavior: "smooth", block: "center" });
        fallback.focus({ preventScroll: true });
        fallback.classList.remove("flash");
        void fallback.offsetWidth;
        fallback.classList.add("flash");
      });
    });
  }

  // Copy phone number, with a fallback and a spoken status
  var copyBtn = document.querySelector(".copy-phone");
  var status = document.querySelector(".copy-status");
  if (copyBtn) {
    var say = function (msg) { if (status) status.textContent = msg; };
    var legacyCopy = function () {
      var t = document.createElement("textarea");
      t.value = PHONE; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
      document.body.removeChild(t);
      return ok;
    };
    copyBtn.addEventListener("click", function () {
      var done = function () { say("Copied " + PHONE); setTimeout(function () { say(""); }, 2500); };
      var fail = function () { if (legacyCopy()) done(); else say("Couldn't copy. The number is " + PHONE + "."); };
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(PHONE).then(done, fail);
        else fail();
      } catch (err) { fail(); }
    });
  }

  // Sticky mobile text button: only once the hero buttons scroll away, and not over the contact section
  var mobileCta = document.querySelector(".mobile-cta");
  var heroCta = document.getElementById("hero-cta");
  var contact = document.getElementById("contact");
  if (mobileCta && heroCta && contact && "IntersectionObserver" in window) {
    var heroVisible = true, contactVisible = false;
    var update = function () { mobileCta.classList.toggle("is-visible", !heroVisible && !contactVisible); };
    new IntersectionObserver(function (entries) { heroVisible = entries[0].isIntersecting; update(); }).observe(heroCta);
    new IntersectionObserver(function (entries) { contactVisible = entries[0].isIntersecting; update(); }).observe(contact);
  } else if (mobileCta) {
    mobileCta.classList.add("is-visible");
  }

  // Footer year
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
