export function ConvertButton({ onClick }) {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = 'btn btn--primary';
  el.textContent = 'Convert & Download';

  el.addEventListener('click', onClick);

  return {
    element: el,
    setBusy(busy) {
      el.disabled = busy;
      el.textContent = busy ? 'Converting…' : 'Convert & Download';
    }
  };
}