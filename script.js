document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            const icon = mobileMenuBtn.querySelector('i');
            if (mobileMenu.classList.contains('hidden')) {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            } else {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            }
        });
    }

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 10) {
            navbar.classList.add('shadow-md', 'bg-white/95');
            navbar.classList.remove('bg-white/90');
        } else {
            navbar.classList.remove('shadow-md', 'bg-white/95');
            navbar.classList.add('bg-white/90');
        }
    });

    // Handle Review Submission (for reviews.html)
    const reviewForm = document.getElementById('review-form');
    const reviewsContainer = document.getElementById('reviews-container');

    if (reviewForm) {
        // Load existing reviews
        loadReviews();

        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const rating = document.getElementById('rating').value;
            const message = document.getElementById('message').value;
            
            const review = {
                id: Date.now(),
                name,
                rating,
                message,
                date: new Date().toLocaleDateString()
            };

            saveReview(review);
            reviewForm.reset();
            loadReviews(); // Refresh the list
            alert('Thank you for your review!');
        });
    }

    function saveReview(review) {
        let reviews = JSON.parse(localStorage.getItem('tourGoRidesReviews')) || [];
        reviews.unshift(review); // Add to top
        localStorage.setItem('tourGoRidesReviews', JSON.stringify(reviews));
    }

    function loadReviews() {
        if (!reviewsContainer) return;
        
        const reviews = JSON.parse(localStorage.getItem('tourGoRidesReviews')) || [];
        reviewsContainer.innerHTML = '';

        if (reviews.length === 0) {
            reviewsContainer.innerHTML = '<p class="text-gray-500 text-center italic">No reviews yet. Be the first to leave one!</p>';
            return;
        }

        reviews.forEach(review => {
            const reviewElement = document.createElement('div');
            reviewElement.className = 'bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow';
            reviewElement.innerHTML = `
                <div class="flex items-center justify-between mb-4">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 bg-brand-100 rounded-full flex items-center justify-center text-brand-600 font-bold text-lg">
                            ${review.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <h4 class="font-bold text-gray-900">${review.name}</h4>
                            <p class="text-xs text-gray-500">${review.date}</p>
                        </div>
                    </div>
                    <div class="flex text-yellow-400 text-sm">
                        ${generateStars(review.rating)}
                    </div>
                </div>
                <p class="text-gray-600 leading-relaxed">${review.message}</p>
            `;
            reviewsContainer.appendChild(reviewElement);
        });
    }

    function generateStars(rating) {
        let stars = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= rating) {
                stars += '<i class="fa-solid fa-star"></i>';
            } else {
                stars += '<i class="fa-regular fa-star text-gray-300"></i>';
            }
        }
        return stars;
    }
    
    // Smooth Scroll for specific links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
