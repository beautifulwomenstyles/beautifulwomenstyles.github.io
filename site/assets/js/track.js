// Beautiful Women Style — lightweight local tracking only.
// TRACK_URL is empty: events are kept in window.__bwsTrack for the visit and sent nowhere.
const TRACK_URL = '';
window.__bwsTrack = window.__bwsTrack || [];
function bwsTrack(event, data) {
  var entry = { event: event, data: data || {}, at: new Date().toISOString() };
  window.__bwsTrack.push(entry);
  if (TRACK_URL) {
    try {
      navigator.sendBeacon(TRACK_URL, JSON.stringify(entry));
    } catch (e) { /* tracking is best-effort only */ }
  }
}
document.addEventListener('click', function (e) {
  var link = e.target && e.target.closest ? e.target.closest('a') : null;
  if (link) { bwsTrack('click', { href: link.getAttribute('href') }); }
});
