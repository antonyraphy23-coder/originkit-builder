// New project: jump into the prompt and start typing
const prompt = document.getElementById('prompt');
const input = document.getElementById('prompt-input');
function callPrompt() {
  input.focus();
  prompt.classList.remove('called');
  void prompt.offsetWidth; // restart the glow if clicked again
  prompt.classList.add('called');
}
document.getElementById('new-project').addEventListener('click', callPrompt);

// ⌘K / Ctrl+K from anywhere on the page does the same
const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
if (!isMac) document.getElementById('new-project').title = 'New project (Ctrl+K)';
// listen in the capture phase so other key handlers can't swallow it first
window.addEventListener('keydown', e => {
  if ((isMac ? e.metaKey : e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    callPrompt();
  }
}, true);
