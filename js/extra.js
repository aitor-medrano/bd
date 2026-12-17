// Los juegos se abren en una pestaña nueva
document$.subscribe(() => {
  document.querySelectorAll('.md-nav__link[href*="juegos-sql"]').forEach(a => {
    a.target = "_blank";
    a.rel = "noopener";
  });
});