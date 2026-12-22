export function Footer() {
  const el = document.createElement('footer');
  el.className = 'footer';
  el.innerHTML = `
    <p>PixelForge — All conversions happen locally in your browser. Nothing is uploaded.</p>
  `;
  return el;
}