document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.container');
    const sections = document.querySelectorAll('.section');
    let currentSectionIndex = 0;
    let isScrolling = false;
    const scrollDuration = 1000; // Длительность анимации в мс

    // Функция для плавной анимации
    function easeInOutQuad(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t + b;
        t--;
        return -c / 2 * (t * (t - 2) - 1) + b;
    }

    function customSmoothScroll(targetPosition) {
        if (isScrolling) return;
        isScrolling = true;

        const startPosition = container.scrollTop;
        const distance = targetPosition - startPosition;
        let startTime = null;

        function animation(currentTime) {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const run = easeInOutQuad(timeElapsed, startPosition, distance, scrollDuration);
            container.scrollTop = run;
            if (timeElapsed < scrollDuration) {
                requestAnimationFrame(animation);
            } else {
                container.scrollTop = targetPosition;
                isScrolling = false;
            }
        }

        requestAnimationFrame(animation);
    }

    container.addEventListener('wheel', (event) => {
        event.preventDefault();
        if (isScrolling) return;

        const scrollDirection = event.deltaY;

        if (scrollDirection > 0) { // Прокрутка вниз
            if (currentSectionIndex < sections.length - 1) {
                currentSectionIndex++;
                const targetSection = sections[currentSectionIndex];
                customSmoothScroll(targetSection.offsetTop);
            }
        } else { // Прокрутка вверх
            if (currentSectionIndex > 0) {
                currentSectionIndex--;
                const targetSection = sections[currentSectionIndex];
                customSmoothScroll(targetSection.offsetTop);
            }
        }
    }, { passive: false });
});
