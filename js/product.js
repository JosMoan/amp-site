// product.js
// Interactividad de la página de producto: zoom de imagen, miniaturas y pestañas.
// (Esta lógica no existía en la página original; se agrega para que el
// modal de imagen, el cambio de miniaturas y las pestañas Producto/Imágenes
// funcionen correctamente).

function viewImage(src) {
  const modal = document.getElementById('image-modal');
  const modalImg = document.getElementById('modal-image');
  if (!modal || !modalImg) return;
  modalImg.src = src;
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('image-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

function toExchangeImage(thumbEl) {
  const mainImg = document.getElementById('img_main');
  if (!mainImg) return;
  mainImg.src = thumbEl.src;
}

document.addEventListener('DOMContentLoaded', function () {
  const productTab = document.getElementById('product-tab');
  const imagesTab = document.getElementById('images-tab');
  const informationSection = document.getElementById('information-section');
  const imagesSection = document.getElementById('images-section');

  function activateTab(active, inactive, showSection, hideSection) {
    active.classList.add('bg-blue-600', 'text-white');
    active.classList.remove('bg-gray-100', 'text-gray-700');
    inactive.classList.remove('bg-blue-600', 'text-white');
    inactive.classList.add('bg-gray-100', 'text-gray-700');
    showSection.classList.remove('hidden');
    hideSection.classList.add('hidden');
  }

  if (productTab && imagesTab && informationSection && imagesSection) {
    productTab.addEventListener('click', function () {
      activateTab(productTab, imagesTab, informationSection, imagesSection);
    });
    imagesTab.addEventListener('click', function () {
      activateTab(imagesTab, productTab, imagesSection, informationSection);
    });
  }

  // Cerrar el modal de imagen al hacer click fuera de la imagen
  const imageModal = document.getElementById('image-modal');
  if (imageModal) {
    imageModal.addEventListener('click', function (e) {
      if (e.target === imageModal) closeModal();
    });
  }

  // Cerrar el modal con la tecla ESC
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });
});
