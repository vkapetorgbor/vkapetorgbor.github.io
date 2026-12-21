/* Light / dark theme toggle. Loaded in <head> so the saved theme is
   applied before the page paints (no flash). */
(function () {
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem('theme'); } catch (e) {}
  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  root.setAttribute('data-theme', stored === 'light' || stored === 'dark' ? stored : (prefersDark ? 'dark' : 'light'));

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.querySelector('.theme-toggle');
    if (btn) {
      btn.hidden = false;
      var sync = function () {
        btn.setAttribute('aria-pressed', String(root.getAttribute('data-theme') === 'dark'));
      };
      sync();
      btn.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem('theme', next); } catch (e) {}
        sync();
      });
    }
    var year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
  });
})();
