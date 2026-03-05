// ==========================================
// 99acres Style Portal Logic
// ==========================================

document.addEventListener('DOMContentLoaded', () => {

    // --- Hero Tabs Logic ---
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Just visual feedback for now. In a real app, this would refresh the search criteria below it.
        });
    });

    // --- Horizontal Carousel Logic ---
    const track = document.getElementById('projectCarousel');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    if (track && prevBtn && nextBtn) {
        // Calculate scroll amount. Usually we want to scroll by one card width + gap.
        const scrollAmount = 300;

        nextBtn.addEventListener('click', () => {
            track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });

        prevBtn.addEventListener('click', () => {
            track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });

        // Optional: Hide/Show buttons based on scroll position
        track.addEventListener('scroll', () => {
            if (track.scrollLeft === 0) {
                prevBtn.style.opacity = '0.5';
                prevBtn.style.cursor = 'default';
            } else {
                prevBtn.style.opacity = '1';
                prevBtn.style.cursor = 'pointer';
            }

            // Note: Detecting exact end of scroll reliably usually requires comparing scrollLeft + clientWidth >= scrollWidth - 1
            if (Math.ceil(track.scrollLeft + track.clientWidth) >= track.scrollWidth) {
                nextBtn.style.opacity = '0.5';
                nextBtn.style.cursor = 'default';
            } else {
                nextBtn.style.opacity = '1';
                nextBtn.style.cursor = 'pointer';
            }
        });

        // Trigger initial check
        track.dispatchEvent(new Event('scroll'));
    }
});
