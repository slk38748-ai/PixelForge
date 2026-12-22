import { Header } from './components/Header.js';
import { Dropzone } from './components/Dropzone.js';
import { FileList } from './components/FileList.js';
import { FormatSelector } from './components/FormatSelector.js';
import { ConvertButton } from './components/ConvertButton.js';
import { Footer } from './components/Footer.js';
import { validateFiles } from './utils/validators.js';
import { convertImage, triggerDownload } from './utils/converter.js';

export function App() {
  const state = {
    files: [],
    targetFormat: 'image/png',
    isConverting: false,
    message: '',
    messageType: ''
  };

  const root = document.createElement('div');
  root.className = 'app';

  // Layout
  root.appendChild(Header());
  const main = document.createElement('main');
  main.className = 'main';
  root.appendChild(main);
  root.appendChild(Footer());

  // Inner structure
  const dropzone = Dropzone({
    onFiles: (fileList) => {
      const { valid, errors } = validateFiles(fileList, state.files.length);
      if (valid.length) {
        state.files = [...state.files, ...valid];
        setMessage(`${valid.length} file(s) added.`, 'success');
      }
      if (errors.length) setMessage(errors.join(' '), 'error');
      renderList();
    }
  });

  const formatSelector = FormatSelector({
    value: state.targetFormat,
    onChange: (val) => {
      state.targetFormat = val;
    }
  });

  const listContainer = document.createElement('div');
  listContainer.className = 'list-container';

  const convertBtn = ConvertButton({
    onClick: async () => {
      if (!state.files.length || state.isConverting) return;
      state.isConverting = true;
      convertBtn.setBusy(true);
      setMessage('Converting…', 'info');

      let success = 0;
      let failed = 0;

      for (const file of state.files) {
        try {
          const result = await convertImage(file, state.targetFormat);
          triggerDownload(result.blob, result.name);
          success++;
        } catch (err) {
          console.error(err);
          failed++;
        }
      }

      state.isConverting = false;
      convertBtn.setBusy(false);
      setMessage(
        failed
          ? `${success} converted, ${failed} failed.`
          : `${success} file(s) converted and downloaded.`,
        failed ? 'error' : 'success'
      );
    }
  });

  const messageEl = document.createElement('p');
  messageEl.className = 'message';

  const controls = document.createElement('section');
  controls.className = 'controls';
  controls.appendChild(formatSelector.element);
  controls.appendChild(convertBtn.element);
  controls.appendChild(messageEl);

  main.appendChild(dropzone.element);
  main.appendChild(controls);
  main.appendChild(listContainer);

  function setMessage(text, type) {
    state.message = text;
    state.messageType = type;
    messageEl.textContent = text;
    messageEl.className = `message message--${type}`;
  }

  function renderList() {
    listContainer.innerHTML = '';
    listContainer.appendChild(
      FileList({
        files: state.files,
        onRemove: (index) => {
          state.files.splice(index, 1);
          renderList();
        },
        onClear: () => {
          state.files = [];
          renderList();
          setMessage('', '');
        }
      }).element
    );
  }

  renderList();
  return root;
}