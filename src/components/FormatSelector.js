const FORMATS = [
  { label: 'PNG', value: 'image/png' },
  { label: 'JPG', value: 'image/jpeg' },
  { label: 'WEBP', value: 'image/webp' },
  { label: 'BMP', value: 'image/bmp' }
];

export function FormatSelector({ value, onChange }) {
  const el = document.createElement('div');
  el.className = 'format-selector';

  const label = document.createElement('label');
  label.className = 'format-selector__label';
  label.textContent = 'Convert to:';
  el.appendChild(label);

  const group = document.createElement('div');
  group.className = 'format-selector__group';

  FORMATS.forEach((fmt) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip' + (fmt.value === value ? ' chip--active' : '');
    btn.textContent = fmt.label;
    btn.dataset.value = fmt.value;

    btn.addEventListener('click', () => {
      group.querySelectorAll('.chip').forEach((c) => c.classList.remove('chip--active'));
      btn.classList.add('chip--active');
      onChange(fmt.value);
    });

    group.appendChild(btn);
  });

  el.appendChild(group);
  return { element: el };
}