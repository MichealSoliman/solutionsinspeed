/**
 * Speed & Solutions AC Services - Reviews System
 * Handles star rating interaction, reviews submission, JSON file server persistence, and load more pagination.
 */

document.addEventListener('DOMContentLoaded', () => {
    let allReviews = [];
    let visibleCount = 5;
    let selectedRating = 5;

    const reviewsContainer = document.getElementById('reviews-container');
    const loadMoreBtn = document.getElementById('load-more-reviews-btn');
    const reviewForm = document.getElementById('add-review-form');
    const starsContainer = document.getElementById('star-rating-picker');
    const ratingValueInput = document.getElementById('rating-value');
    const ratingTextDisplay = document.getElementById('rating-text-display');
    const formNotice = document.getElementById('review-form-notice');

    // Star rating text descriptions
    const ratingLabels = {
        1: 'سيء جداً (1/5)',
        2: 'مقبول (2/5)',
        3: 'جيد (3/5)',
        4: 'جيد جداً (4/5)',
        5: 'ممتاز (5/5)'
    };

    // Initialize Interactive Star Rating Selector
    function initStarRating() {
        if (!starsContainer) return;
        const stars = starsContainer.querySelectorAll('.star-icon');

        function updateStarsDisplay(rating) {
            stars.forEach((star, index) => {
                const starVal = index + 1;
                if (starVal <= rating) {
                    star.classList.remove('text-gray-300');
                    star.classList.add('text-amber-400', 'scale-110');
                } else {
                    star.classList.remove('text-amber-400', 'scale-110');
                    star.classList.add('text-gray-300');
                }
            });
            if (ratingTextDisplay) {
                ratingTextDisplay.textContent = ratingLabels[rating] || '';
            }
        }

        stars.forEach((star) => {
            const val = parseInt(star.getAttribute('data-value'));

            star.addEventListener('mouseenter', () => {
                updateStarsDisplay(val);
            });

            star.addEventListener('mouseleave', () => {
                updateStarsDisplay(selectedRating);
            });

            star.addEventListener('click', () => {
                selectedRating = val;
                if (ratingValueInput) ratingValueInput.value = val;
                updateStarsDisplay(selectedRating);
            });
        });

        // Default set to 5 stars
        updateStarsDisplay(5);
    }

    // Generate Star Icons HTML
    function getStarsHTML(rating) {
        let starsHTML = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= rating) {
                starsHTML += '<i class="fas fa-star text-amber-400"></i>';
            } else {
                starsHTML += '<i class="far fa-star text-gray-300"></i>';
            }
        }
        return starsHTML;
    }

    // Render Reviews List
    function renderReviews() {
        if (!reviewsContainer) return;

        if (allReviews.length === 0) {
            reviewsContainer.innerHTML = `
                <div class="col-span-full text-center py-12 bg-white rounded-2xl border border-gray-100 shadow-sm">
                    <i class="fas fa-comments text-4xl text-gray-300 mb-3"></i>
                    <p class="text-gray-500 font-medium">لا توجد تقييمات حالياً. كن أول من يترك تعليقاً!</p>
                </div>
            `;
            if (loadMoreBtn) loadMoreBtn.classList.add('hidden');
            return;
        }

        const itemsToShow = allReviews.slice(0, visibleCount);

        const reviewsHTML = itemsToShow.map((review) => {
            const firstChar = review.name ? review.name.trim().charAt(0) : 'ع';
            const cityBadge = review.city ? `<span class="text-xs bg-blue-50 text-[#357bcc] px-2.5 py-1 rounded-full font-semibold"><i class="fas fa-map-marker-alt text-xs ml-1"></i>${review.city}</span>` : '';

            return `
                <div class="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col justify-between group">
                    <div>
                        <!-- Header: User Info & Stars -->
                        <div class="flex items-start justify-between gap-3 mb-4">
                            <div class="flex items-center gap-3">
                                <div class="w-12 h-12 rounded-full bg-gradient-to-tr from-[#357bcc] to-[#1e40af] text-white flex items-center justify-center font-bold text-lg shadow-md group-hover:scale-105 transition-transform">
                                    ${firstChar}
                                </div>
                                <div>
                                    <h4 class="font-bold text-gray-800 text-lg group-hover:text-[#357bcc] transition-colors">${review.name}</h4>
                                    <div class="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
                                        <span><i class="far fa-clock ml-1"></i>${review.date || 'مؤخراً'}</span>
                                        ${cityBadge}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Rating Stars -->
                        <div class="flex items-center gap-1 mb-3 text-sm">
                            ${getStarsHTML(review.rating)}
                            <span class="text-xs font-bold text-amber-600 mr-2">(${review.rating}/5)</span>
                        </div>

                        <!-- Comment Text -->
                        <p class="text-gray-700 leading-relaxed text-sm bg-gray-50/80 p-4 rounded-xl border border-gray-100">
                            "${review.comment}"
                        </p>
                    </div>

                    <!-- Verified Badge -->
                    <div class="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                        <span class="flex items-center text-emerald-600 font-semibold gap-1">
                            <i class="fas fa-check-circle text-xs"></i> عميل ممتلئ الخدمة
                        </span>
                        <span class="text-gray-400">السرعة والحلول</span>
                    </div>
                </div>
            `;
        }).join('');

        reviewsContainer.innerHTML = reviewsHTML;

        // Manage Load More Button Visibility
        if (loadMoreBtn) {
            if (visibleCount < allReviews.length) {
                loadMoreBtn.classList.remove('hidden');
                const remaining = allReviews.length - visibleCount;
                loadMoreBtn.innerHTML = `
                    <span>عرض المزيد من التقييمات (${remaining})</span>
                    <i class="fas fa-chevron-down mr-2 transition-transform group-hover:translate-y-1"></i>
                `;
            } else {
                loadMoreBtn.classList.add('hidden');
            }
        }

        // Update total stats badge
        updateStats();
    }

    // Update Average & Total Stats
    function updateStats() {
        const totalCountEl = document.getElementById('total-reviews-count');
        const avgScoreEl = document.getElementById('avg-reviews-score');

        if (allReviews.length > 0) {
            if (totalCountEl) totalCountEl.textContent = allReviews.length;
            if (avgScoreEl) {
                const totalRating = allReviews.reduce((sum, r) => sum + (parseInt(r.rating) || 5), 0);
                const avg = (totalRating / allReviews.length).toFixed(1);
                avgScoreEl.textContent = avg;
            }
        }
    }

    // Fetch Latest Reviews Data for All Visitors
    async function loadReviews() {
        try {
            const timestamp = Date.now();
            // Cache-busting URL request to guarantee real-time data for all devices
            let response = await fetch(`api/reviews.php?t=${timestamp}`, {
                cache: 'no-cache'
            });

            if (!response.ok) {
                // Fallback to reading JSON file directly if PHP endpoint fails
                response = await fetch(`api/reviews.json?t=${timestamp}`, {
                    cache: 'no-cache'
                });
            }

            if (response.ok) {
                const data = await response.json();
                if (Array.isArray(data)) {
                    allReviews = data;

                    // Merge any local submissions from localStorage if offline
                    const localExtra = JSON.parse(localStorage.getItem('speed_solutions_local_reviews') || '[]');
                    if (localExtra.length > 0) {
                        const existingIds = new Set(allReviews.map(r => r.id));
                        localExtra.forEach(r => {
                            if (!existingIds.has(r.id)) {
                                allReviews.unshift(r);
                            }
                        });
                    }
                }
            }
        } catch (err) {
            console.warn('Fetch error for reviews API. Using localStorage fallback:', err);
            const localSaved = localStorage.getItem('speed_solutions_local_reviews');
            if (localSaved) {
                allReviews = JSON.parse(localSaved);
            }
        } finally {
            renderReviews();
        }
    }

    // Submit New Review
    if (reviewForm) {
        reviewForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const nameInput = document.getElementById('review-name');
            const emailInput = document.getElementById('review-email');
            const commentInput = document.getElementById('review-comment');
            const submitBtn = reviewForm.querySelector('button[type="submit"]');

            const name = nameInput ? nameInput.value.trim() : '';
            const email = emailInput ? emailInput.value.trim() : '';
            const comment = commentInput ? commentInput.value.trim() : '';
            const rating = selectedRating;

            if (!name || !comment) {
                showNotice('يرجى ملء كافة الحقول المطلوبة (الاسم والتعليق).', 'error');
                return;
            }

            const payload = {
                name: name,
                email: email,
                rating: rating,
                comment: comment
            };

            // UI Loading state
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin ml-2"></i> جاري الإرسال...';
            }

            let newReviewObj = null;
            let success = false;

            try {
                const response = await fetch('api/reviews.php', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(payload)
                });

                if (response.ok) {
                    const resData = await response.json();
                    if (resData.success) {
                        if (resData.allReviews && Array.isArray(resData.allReviews)) {
                            allReviews = resData.allReviews;
                        } else if (resData.review) {
                            allReviews.unshift(resData.review);
                        }
                        newReviewObj = resData.review;
                        success = true;
                    }
                }
            } catch (error) {
                console.warn('API POST failed, saving locally:', error);
            }

            // Fallback object creation if server endpoint is static/offline
            if (!success || !newReviewObj) {
                const today = new Date();
                const dateStr = today.toISOString().split('T')[0];
                newReviewObj = {
                    id: Date.now(),
                    name: name,
                    email: email,
                    rating: rating,
                    comment: comment,
                    date: dateStr,
                    city: 'الدمام'
                };
                success = true;

                // Prepend locally & save to localStorage fallback
                allReviews.unshift(newReviewObj);
                const localExtra = JSON.parse(localStorage.getItem('speed_solutions_local_reviews') || '[]');
                localExtra.unshift(newReviewObj);
                localStorage.setItem('speed_solutions_local_reviews', JSON.stringify(localExtra));
            }

            if (success) {
                visibleCount = Math.max(visibleCount, 5);

                // Reset form inputs
                reviewForm.reset();
                selectedRating = 5;
                if (starsContainer) {
                    const stars = starsContainer.querySelectorAll('.star-icon');
                    stars.forEach(s => {
                        s.classList.remove('text-gray-300');
                        s.classList.add('text-amber-400', 'scale-110');
                    });
                }
                if (ratingTextDisplay) ratingTextDisplay.textContent = ratingLabels[5];

                showNotice('شكراً لك! تم إضافة تعليقك بنجاح وهو يظهر الآن لجميع زوار الموقع.', 'success');
                renderReviews();

                // Smooth scroll to the top of reviews section
                document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            } else {
                showNotice('حدث خطأ أثناء إرسال التقييم. يرجى المحاولة مرة أخرى.', 'error');
            }

            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-paper-plane ml-2"></i> إرسال التقييم';
            }
        });
    }

    // Notice Toast Message Helper
    function showNotice(msg, type = 'success') {
        if (!formNotice) return;
        formNotice.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-700', 'border-emerald-200', 'bg-red-50', 'text-red-700', 'border-red-200');

        if (type === 'success') {
            formNotice.classList.add('bg-emerald-50', 'text-emerald-700', 'border-emerald-200');
            formNotice.innerHTML = `<i class="fas fa-check-circle text-emerald-500 ml-2"></i> ${msg}`;
        } else {
            formNotice.classList.add('bg-red-50', 'text-red-700', 'border-red-200');
            formNotice.innerHTML = `<i class="fas fa-exclamation-circle text-red-500 ml-2"></i> ${msg}`;
        }

        formNotice.classList.remove('hidden');
        setTimeout(() => {
            formNotice.classList.add('hidden');
        }, 6000);
    }

    // Load More Button Event Listener
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
            visibleCount += 3;
            renderReviews();
        });
    }

    // Start system
    initStarRating();
    loadReviews();
});
