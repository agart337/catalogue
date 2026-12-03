
(() => {
    const colors = [
        '#00c9e3', '#fde546', '#f97639', '#ee90af',
        '#53872e', '#f71c32', '#16ce3b', '#5b86d3'
    ];

    const svgNS = 'http://www.w3.org/2000/svg';

    async function init() {
        const grid = document.querySelector('#grid');
        const sourceMap = document.querySelector('#source-map');

        if (!grid || !sourceMap) {
            console.error('Could not find #grid or #source-map');
            return;
        }

        // Load your actual SVG file
        const response = await fetch('asia-shapes.svg');

        if (!response.ok) {
            console.error('Could not load asia-shapes.svg');
            return;
        }

        const svgText = await response.text();

        const parser = new DOMParser();
        const svgDocument = parser.parseFromString(
            svgText,
            'image/svg+xml'
        );

        const source = svgDocument.querySelector('#Asia');

        if (!source) {
            console.error('Could not find #Asia in SVG');
            return;
        }

        const paths = [...source.querySelectorAll('path[id]')];

        grid.replaceChildren();

        paths.forEach((path, index) => {

            // Measure the original country shape
            const measureSvg = document.createElementNS(svgNS, 'svg');

            measureSvg.setAttribute('viewBox', '0 0 800 600');

            measureSvg.style.cssText =
                'position:absolute;width:800px;height:600px;' +
                'visibility:hidden;overflow:visible;';

            const measurePath = path.cloneNode(true);

            measureSvg.appendChild(measurePath);
            document.body.appendChild(measureSvg);

            const bounds = measurePath.getBBox();

            measureSvg.remove();

            if (!bounds.width || !bounds.height) return;

            // Get country name from SVG ID
            const name = path.id.replaceAll('_', ' ').trim();

            // Create tile
            const tile = document.createElement('button');

            tile.type = 'button';
            tile.className = 'tile';
            tile.setAttribute('aria-label', name);

            tile.style.setProperty(
                '--country-color',
                colors[index % colors.length]
            );

            // Number
            const number = document.createElement('span');

            number.className = 'number';
            number.textContent = String(index + 1).padStart(2, '0');

            // Mini SVG
            const miniSvg = document.createElementNS(svgNS, 'svg');

            const padX = Math.max(2, bounds.width * 0.08);
            const padY = Math.max(2, bounds.height * 0.08);

            miniSvg.setAttribute(
                'viewBox',
                `${bounds.x - padX} ${bounds.y - padY} ` +
                `${bounds.width + padX * 2} ${bounds.height + padY * 2}`
            );

            miniSvg.setAttribute('aria-hidden', 'true');
            miniSvg.setAttribute('preserveAspectRatio', 'xMidYMid meet');

            const shape = path.cloneNode(true);
            shape.classList.add('shape');

            miniSvg.appendChild(shape);

            // Country name
            const label = document.createElement('span');

            label.className = 'name';
            label.textContent = name;

            tile.append(number, miniSvg, label);

            // Show name on hover
            tile.addEventListener('mouseenter', () => {
                tile.classList.add('is-named');
            });

            // Hide name when mouse leaves
            tile.addEventListener('mouseleave', () => {
                tile.classList.remove('is-named');
            });

            // Keyboard accessibility
            tile.addEventListener('focus', () => {
                tile.classList.add('is-named');
            });

            tile.addEventListener('blur', () => {
                tile.classList.remove('is-named');
            });

            grid.appendChild(tile);
        });

        console.log(`Created ${grid.children.length} country shapes`);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
