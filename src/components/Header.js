export function Header() {
  const el = document.createElement('header');
  el.className = 'header';
  el.innerHTML = `
    <div class="header__brand">
      <span class="header__logo">PF</span>
      <div>
        <h1 class="header__title">PixelForge</h1>
        <p class="header__subtitle">Convert up to 10 images — JPG · PNG · WEBP · BMP</p>
      </div>
    </div>
  `;
  return el;
}