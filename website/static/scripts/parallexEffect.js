window.addEventListener("load", () => {
    const parallaxContainers = document.querySelectorAll(".parallax-container");

    // add a parallax effect when scrolling by changing the position of the image inside the container
    function updateParallaxEffect() {
        const scrollTop = window.pageYOffset;
        const windowHeight = window.innerHeight;

        parallaxContainers.forEach(container => {
            const containerTop = container.getBoundingClientRect().top + scrollTop;
            const containerHeight = container.offsetHeight;

            const isVisible = (containerTop + containerHeight > scrollTop - 300 && containerTop < scrollTop + windowHeight + 300);

            if (!isVisible) {
                return;
            }

            const speed = parseFloat(container.dataset.speed) || 0.35;
            const img = container.querySelector('img');

            if (!img) {
                return;
            }

            const containerProgress = (scrollTop + windowHeight - containerTop) / (windowHeight + containerHeight);

            const maxShift = containerHeight * speed;
            const posY = maxShift * (containerProgress - 0.5);

            img.style.transform = `translateY(${posY}px)`;
        });
    }

    updateParallaxEffect();

    // update the parallax effect on scroll
    window.addEventListener("scroll", () => {
        updateParallaxEffect();
    });
});