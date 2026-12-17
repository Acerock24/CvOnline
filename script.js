document.addEventListener('DOMContentLoaded', () => {
  const cvCard = document.getElementById('cv-card');
  const langBtn = document.getElementById('btn-lang');
  const printBtn = document.getElementById('btn-print');

  if (langBtn && cvCard) {
    langBtn.addEventListener('click', () => {
      const isFlipped = cvCard.classList.toggle('is-flipped');

      if (isFlipped) {
        langBtn.textContent = 'Versión en Español';
        printBtn.textContent = 'Download / Print PDF';
        document.documentElement.lang = 'en';
        document.title = 'Alexis Villanueva — Graphic & Audiovisual Designer';
      } else {
        langBtn.textContent = 'English Version';
        printBtn.textContent = 'Descargar / Imprimir PDF';
        document.documentElement.lang = 'es';
        document.title = 'Alexis Villanueva — Diseñador Gráfico & Audiovisual';
      }
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
});