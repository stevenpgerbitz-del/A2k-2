const dialog = document.getElementById('dialog');
const dialogBody = document.getElementById('dialog-body');
const messages = {
  steven: '<h2>Steven Gerbitz</h2><p>Sample KJ profile using your supplied portrait.</p><p>No verified hosting schedule has been added. This is a visual preview only.</p>',
  kj: '<h2>KJ profile preview</h2><p>Fictional host details for design testing only.</p>',
  venue: '<h2>Venue details preview</h2><p>Fictional venue information for design testing only.</p>',
  directions: '<h2>Directions</h2><p>Real directions will be connected to verified venue addresses later.</p>',
  signin: '<h2>Join the lounge</h2><p>Authentication will be connected after the design is approved.</p>'
};
document.addEventListener('click', event => {
  const button = event.target.closest('[data-dialog]');
  if (!button) return;
  dialogBody.innerHTML = messages[button.dataset.dialog];
  dialog.showModal();
});
document.getElementById('close').addEventListener('click', () => dialog.close());
document.getElementById('search').addEventListener('submit', event => {
  event.preventDefault();
  document.getElementById('venues').scrollIntoView({behavior:'smooth'});
});
document.getElementById('build').addEventListener('click', () => {
  dialogBody.innerHTML = `<h2>Build 036</h2><p>Viewport: ${innerWidth} × ${innerHeight}</p><p>Screen: ${screen.width} × ${screen.height}</p>`;
  dialog.showModal();
});
