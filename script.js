document.addEventListener('DOMContentLoaded', () => {
    const menuItems = document.querySelectorAll('.menu-item');
    const currentTitle = document.getElementById('current-title');
    const visualGuide = document.getElementById('visual-guide');
    const visualGuide2 = document.getElementById('visual-guide-2');
    const placeholderCard = document.getElementById('placeholder-card');
    const placeholderText = document.getElementById('placeholder-text');

    const imagenesPorTema = {
        1: 'in', 2: 'Dis', 3: 'a', 4: 'mod',
        5: 'Fore', 6: 'Ins', 7: 'eli', 8: 'update',
        9: 'sele', 10: 'ope', 11: 'limit', 12: 'texto',
        13: 'num', 14: 'hora'
    };

    function cargarImagen(nombreBase) {
        placeholderCard.classList.add('hidden');

        // Primera imagen
        visualGuide.style.display = 'block';
        visualGuide.src = `img/${nombreBase}.png`;
        visualGuide.onerror = () => {
            visualGuide.style.display = 'none';
            placeholderText.textContent = `Coloca la imagen "${nombreBase}.png" en la carpeta img/`;
            placeholderCard.classList.remove('hidden');
        };

        // Segunda imagen
        visualGuide2.src = `img/${nombreBase}_C.png`;
        visualGuide2.style.display = 'block';
        visualGuide2.onerror = () => {
            visualGuide2.style.display = 'none';
        };
    }

    // Cargar tema 1 al inicio
    cargarImagen(imagenesPorTema[1]);

    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            menuItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            const temaId = item.getAttribute('data-tema');
            const temaTexto = item.querySelector('.menu-text').textContent;
            const numeroTexto = item.querySelector('.menu-number').textContent;

            currentTitle.textContent = `${parseInt(numeroTexto)}. ${temaTexto}`;

            const nombreBase = imagenesPorTema[temaId];
            if (nombreBase) cargarImagen(nombreBase);
        });
    });
});