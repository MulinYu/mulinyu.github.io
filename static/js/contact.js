const emailButton = document.querySelector('.copy-email');
const address = document.getElementById('email-address');
const copyStatus = emailButton.querySelector('.copy-status');
let resetStatus;

emailButton.hidden = false;
emailButton.addEventListener('click', async () => {
  clearTimeout(resetStatus);
  try {
    await navigator.clipboard.writeText(address.textContent.trim());
    emailButton.classList.add('copied');
    copyStatus.textContent = 'Copied';
  } catch {
    // Keep the address selectable when clipboard access is unavailable.
    window.getSelection().selectAllChildren(address);
    emailButton.classList.remove('copied');
    copyStatus.textContent = 'Selected';
  }
  resetStatus = setTimeout(() => {
    copyStatus.textContent = 'Copy';
    emailButton.classList.remove('copied');
  }, 2400);
});
