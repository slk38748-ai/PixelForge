import { formatBytes } from '../utils/validators.js';

export function FileList({ files, onRemove, onClear }) {
  const el = document.createElement('section');
  el.className = 'file-list';

  if (!files.length) {
    el.innerHTML = `<p class="file-list__empty">No files selected yet.</p>`;
    return { element: el };
  }

  const header = document.createElement('div');
  header.className = 'file-list__header';
  header.innerHTML = `
    <span class="file-list__count">${files.length} file(s)</span>
  `;
  const clearBtn = document.createElement('button');
  clearBtn.className = 'btn btn--link';
  clearBtn.textContent = 'Clear all';
  clearBtn.addEventListener('click', onClear);
  header.appendChild(clearBtn);
  el.appendChild(header);

  const ul = document.createElement('ul');
  ul.className = 'file-list__items';

  files.forEach((file, i) => {
    const li = document.createElement('li');
    li.className = 'file-item';
    li.innerHTML = `
      <span class="file-item__name">${file.name}</span>
      <span class="file-item__meta">${formatBytes(file.size)}</span>
    `;
    const remove = document.createElement('button');
    remove.className = 'btn btn--icon';
    remove.title = 'Remove';
    remove.textContent = '✕';
    remove.addEventListener('click', () => onRemove(i));
    li.appendChild(remove);
    ul.appendChild(li);
  });

  el.appendChild(ul);
  return { element: el };
}