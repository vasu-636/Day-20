document.addEventListener('DOMContentLoaded', () => {
    const accordions = document.querySelectorAll('.accordion-header');

    accordions.forEach(acc => {
        acc.addEventListener('click', function() {
            // Toggle active class on header
            this.classList.toggle('active');

            // Get the next element (the accordion body)
            const body = this.nextElementSibling;

            // If it's already open, close it
            if (body.style.maxHeight) {
                body.style.maxHeight = null;
            } else {
                // Otherwise, open it
                body.style.maxHeight = body.scrollHeight + "px";
            }
            
            // Optional: Close other open accordions
            accordions.forEach(otherAcc => {
                if (otherAcc !== this && otherAcc.classList.contains('active')) {
                    otherAcc.classList.remove('active');
                    otherAcc.nextElementSibling.style.maxHeight = null;
                }
            });
        });
    });

    // Slider functionality
    const slider = document.querySelector('.trending-slider');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    if (slider && prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            slider.scrollBy({ left: -300, behavior: 'smooth' });
        });

        nextBtn.addEventListener('click', () => {
            slider.scrollBy({ left: 300, behavior: 'smooth' });
        });
    }
});
