export function Dropzone({ onFiles }) {
  const el = document.createElement('section');
  el.className = 'dropzone';
  el.innerHTML = `
    <input type="file" accept="image/*" multiple hidden />
    <div class="dropzone__content">
      <div class="dropzone__icon">⬆</div>
      <p class="dropzone__title">Drag &amp; drop images here</p>
      <p class="dropzone__hint">or click to browse — max 10 files</p>
      <button type="button" class="btn btn--ghost dropzone__btn">Choose files</button>
    </div>
  `;

  const input = el.querySelector('input');
  const btn = el.querySelector('.dropzone__btn');

  btn.addEventListener('click', () => input.click());
  el.addEventListener('click', (e) => {
    if (e.target === el || e.target.classList.contains('dropzone__content')) {
      input.click();
    }
  });

  input.addEventListener('change', (e) => {
    if (e.target.files.length) onFiles(Array.from(e.target.files));
    input.value = '';
  });

  ['dragenter', 'dragover'].forEach((evt) =>
    el.addEventListener(evt, (e) => {
      e.preventDefault();
      el.classList.add('dropzone--active');
    })
  );

  ['dragleave', 'drop'].forEach((evt) =>
    el.addEventListener(evt, (e) => {
      e.preventDefault();
      el.classList.remove('dropzone--active');
    })
  );

  el.addEventListener('drop', (e) => {
    const files = Array.from(e.dataTransfer.files || []);
    if (files.length) onFiles(files);
  });

  return { element: el };
}