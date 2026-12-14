(function () {
  'use strict';
  document.addEventListener('change', function (event) {
    const select = event.target.closest('[data-variant]');
    if (!select) return;
    const purchase = select.closest('[data-purchase]');
    const option = select.selectedOptions[0];
    if (!purchase || !option) return;
    purchase.querySelector('[data-price]').textContent = option.dataset.price || '';
    const compare = purchase.querySelector('[data-compare]');
    compare.textContent = option.dataset.compare || '';
    compare.hidden = !option.dataset.compare;
    const button = purchase.querySelector('[data-add]');
    button.disabled = option.dataset.available !== 'true';
    button.textContent = button.disabled ? 'Sold out' : 'Add to bag ♡';
    const grid = purchase.closest('.product-grid');
    const image = grid && grid.querySelector('.main-product-image');
    if (image && option.dataset.variantImage) {
      image.removeAttribute('srcset');
      image.src = option.dataset.variantImage;
      grid.querySelectorAll('[data-image]').forEach(function (node) {
        const active = node.dataset.image === option.dataset.variantImage;
        node.classList.toggle('selected', active);
        node.setAttribute('aria-pressed', String(active));
      });
    }
    if (document.body.classList.contains('template-product')) {
      const url = new URL(window.location.href);
      url.searchParams.set('variant', option.value);
      window.history.replaceState({}, '', url);
    }
  });
  document.addEventListener('click', function (event) {
    const thumb = event.target.closest('[data-image]');
    if (!thumb) return;
    const gallery = thumb.closest('[data-gallery]');
    const image = gallery && gallery.querySelector('.main-product-image');
    if (!image) return;
    image.removeAttribute('srcset');
    image.src = thumb.dataset.image;
    image.alt = thumb.dataset.alt || '';
    gallery.querySelectorAll('[data-image]').forEach(function (node) {
      const active = node === thumb;
      node.classList.toggle('selected', active);
      node.setAttribute('aria-pressed', String(active));
    });
  });
})();
