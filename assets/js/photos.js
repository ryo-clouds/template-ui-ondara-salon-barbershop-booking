/* Ondara demo photos embedded as data URIs for the GitHub edition.
   Originals: Pexels, credits in photos/SOURCES.md. The Gumroad package
   ships these as separate JPG files under assets/img/.
   Per-photo data lives in assets/js/photos/*.js, loaded before this file. */
(function(){var P=window.ONDARA_PHOTOS||{};
function swap(v){return P[v]||v;}
if(window.ONDARA){(window.ONDARA.stylists||[]).forEach(function(s){s.img=swap(s.img);});}
document.querySelectorAll('img[src^="assets/img/"]').forEach(function(i){i.src=swap(i.getAttribute('src'));});
})();
