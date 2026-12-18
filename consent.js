/* Microsoft Clarity : chargé uniquement si le visiteur accepte.
   Ne pas inclure sur /cv/ : Clarity y enverrait le contenu du CV (srcdoc de l'aperçu), même masqué. */
(function () {
  var CLARITY_ID = "zv1pbxxjwx";
  var KEY = "mesure-audience";
  if (!CLARITY_ID) return;

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function write(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* navigation privée */ } }

  function loadClarity() {
    if (window.clarity) return;
    window.clarity = function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
    window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.clarity.ms/tag/" + CLARITY_ID;
    document.head.appendChild(s);
  }

  function showBanner() {
    var css = document.createElement("style");
    css.textContent =
      ".consent{position:fixed;z-index:9999;left:16px;right:16px;bottom:16px;max-width:27rem;padding:16px 18px;" +
      "background:#0e0f14;color:#f7fafb;border:1px solid #23262e;font:400 .9375rem/1.5 'Space Grotesk',system-ui,sans-serif}" +
      ".consent p{margin:0 0 12px}.consent div{display:flex;gap:10px}" +
      ".consent button{flex:1;min-height:44px;padding:0 14px;border:1px solid #02d2e3;background:transparent;color:#f7fafb;font:inherit;font-weight:500;cursor:pointer}" +
      ".consent button:hover{background:#02d2e3;color:#090a0b}" +
      ".consent button:focus-visible{outline:2px solid #fff;outline-offset:2px}";
    document.head.appendChild(css);

    var box = document.createElement("section");
    box.className = "consent";
    box.setAttribute("aria-label", "Mesure d'audience");
    box.innerHTML =
      "<p>J'utilise Microsoft Clarity pour voir comment le site est utilisé (pages vues, clics, défilement) et l'améliorer. Tu es d'accord&nbsp;?</p>" +
      '<div><button type="button" data-v="non">Refuser</button><button type="button" data-v="oui">Accepter</button></div>';
    box.addEventListener("click", function (e) {
      var v = e.target.getAttribute && e.target.getAttribute("data-v");
      if (!v) return;
      write(v);
      box.remove();
      if (v === "oui") loadClarity();
    });
    document.body.appendChild(box);
  }

  var choice = read();
  if (choice === "oui") loadClarity();
  else if (choice !== "non") showBanner();
})();
