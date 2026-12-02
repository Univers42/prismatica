/* Runs in <head> before first paint.
   1. Marks the page as scripted, and puts it in still mode when the visitor chose "Pause animations" or the system
      asks for reduced motion.
   2. On the home page, decides whether the scroll journey can run, so the page does not jump when its script arrives.
   3. Gives the page scripts one way to write their own static markup under the site's Trusted Types rule. Text that
      comes from outside these scripts is escaped by the caller or set with textContent, never passed through here. */
(function (d) {
  d.classList.replace('no-js', 'js');
  var m = null; try { m = localStorage.getItem('asap-motion'); } catch (e) {}
  if (m === 'off' || (m === null && matchMedia('(prefers-reduced-motion: reduce)').matches)) d.classList.add('still');
  if (d.hasAttribute('data-home') && 'WebGL2RenderingContext' in window && !d.classList.contains('still') && !/[?&]static/.test(location.search)) d.classList.add('jr');
  var policy = null;
  try { if (window.trustedTypes) policy = window.trustedTypes.createPolicy('asap-static-markup', { createHTML: function (s) { return s; } }); } catch (e) {}
  window.asapHTML = function (s) { return policy ? policy.createHTML(s) : s; };
})(document.documentElement);
