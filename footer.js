const copyEmail = document.querySelector('.copy-email');
const copyStatus = document.querySelector('.copy-status');

copyEmail.addEventListener('click', async () => {
  const address = copyEmail.querySelector('span');
  try {
    await navigator.clipboard.writeText(address.textContent);
    copyStatus.textContent = 'Email address copied.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(address);
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = 'Email address selected. Press Ctrl+C or Command+C to copy.';
  }
});
