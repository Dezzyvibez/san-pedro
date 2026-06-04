
        function contactDealer(carName) {
            const phone = "2348067871043"; // Real dealer number here
            const message = `Hello San Pedro Autos, I'm interested in the ${carName} I saw on your website. Is it available for inspection?`;
            window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`);
        }

        // Search Prevention
        document.querySelector('.search-form').addEventListener('submit', (e) => e.preventDefault());
    
	
	
	
	
    const backToTopBtn = document.querySelector('.back-to-top');

    // Default state: hidden on page load
    backToTopBtn.style.opacity = '0';
    backToTopBtn.style.pointerEvents = 'none';

    window.addEventListener('scroll', () => {
        // If user scrolls down past 300px, reveal button. Otherwise hide it.
        if (window.scrollY > 300) {
            backToTopBtn.style.opacity = '1';
            backToTopBtn.style.pointerEvents = 'all';
        } else {
            backToTopBtn.style.opacity = '0';
            backToTopBtn.style.pointerEvents = 'none';
        }
    });