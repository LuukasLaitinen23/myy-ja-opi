const mapBtn = document.querySelector<HTMLButtonElement>('#product-map-btn');
const popup = document.querySelector<HTMLElement>('#map-popup');
const closeBtn = document.querySelector<HTMLButtonElement>('#map-close-btn');
const container = document.querySelector<HTMLElement>('#map-container');

// Lukee osoitteen sivulta, jonne product.ts on sen jo kirjoittanut
const getAddress = (): string => {
  const street =
    document.querySelector('#product-street-address')?.textContent?.trim() ?? '';
  const postalCode =
    document.querySelector('#product-postal-code')?.textContent?.trim() ?? '';
  const city =
    document.querySelector('#product-city')?.textContent?.trim() ?? '';
  return `${street}, ${postalCode} ${city}, Finland`;
};

const openMap = () => {
  if (!popup || !container) return;
  const address = encodeURIComponent(getAddress());
  container.innerHTML = `
    <iframe
      title="Tuotteen sijainti kartalla"
      class="w-full h-full border-0"
      loading="lazy"
      referrerpolicy="no-referrer-when-downgrade"
      src="https://www.google.com/maps?q=${address}&z=15&output=embed">
    </iframe>`;
  popup.classList.remove('hidden');
  popup.classList.add('flex');
};

const closeMap = () => {
  if (!popup || !container) return;
  popup.classList.add('hidden');
  popup.classList.remove('flex');
  container.innerHTML = '';
};

mapBtn?.addEventListener('click', openMap);
closeBtn?.addEventListener('click', closeMap);

// sulje myös taustaa klikkaamalla
popup?.addEventListener('click', (event) => {
  if (event.target === popup) closeMap();
});

// sulje Esc-näppäimellä
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMap();
});
