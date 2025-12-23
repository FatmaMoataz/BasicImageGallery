        // Gallery data - images with titles and descriptions
        const galleryImages = [
            {
                src: "https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
                title: "Mountain Landscape",
                desc: "Beautiful mountain view with clear sky and reflective lake"
            },
            {
                src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
                title: "Forest Pathway",
                desc: "Sunlight filtering through trees on a peaceful forest path"
            },
            {
                src: "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
                title: "Coastal Cliffs",
                desc: "Dramatic ocean waves crashing against rocky cliffs"
            },
            {
                src: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w-1200&q=80",
                title: "Northern Lights",
                desc: "Aurora borealis dancing across the night sky"
            },
            {
                src: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
                title: "Desert Dunes",
                desc: "Rolling sand dunes under a bright desert sun"
            },
            {
                src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
                title: "Starry Night",
                desc: "Milky Way galaxy visible in a clear night sky"
            }
        ];

        // Current image index
        let currentIndex = 0;

        // DOM Elements
        const mainImage = document.getElementById('mainImage');
        const imageTitle = document.getElementById('imageTitle');
        const imageDesc = document.getElementById('imageDesc');
        const thumbnailContainer = document.getElementById('thumbnailContainer');
        const currentIndexSpan = document.getElementById('currentIndex');
        const totalImagesSpan = document.getElementById('totalImages');
        
        // Navigation buttons
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const prevControlBtn = document.getElementById('prevControlBtn');
        const nextControlBtn = document.getElementById('nextControlBtn');
        const firstBtn = document.getElementById('firstBtn');
        const lastBtn = document.getElementById('lastBtn');
        
        // Lightbox elements
        const lightbox = document.getElementById('lightbox');
        const lightboxImage = document.getElementById('lightboxImage');
        const lightboxTitle = document.getElementById('lightboxTitle');
        const lightboxDesc = document.getElementById('lightboxDesc');
        const openLightboxBtn = document.getElementById('openLightbox');
        const closeLightbox = document.querySelector('.close-lightbox');
        const lightboxPrevBtn = document.getElementById('lightboxPrev');
        const lightboxNextBtn = document.getElementById('lightboxNext');

        // Initialize the gallery
        function initGallery() {
            // Set total images count
            totalImagesSpan.textContent = galleryImages.length;
            
            // Create thumbnails
            galleryImages.forEach((image, index) => {
                const col = document.createElement('div');
                col.className = 'col-6 col-md-4 col-lg-6';
                
                const thumbnail = document.createElement('img');
                thumbnail.src = image.src;
                thumbnail.alt = image.title;
                thumbnail.className = index === 0 ? 'thumbnail active' : 'thumbnail';
                thumbnail.dataset.index = index;
                
                thumbnail.addEventListener('click', () => {
                    setCurrentImage(index);
                });
                
                col.appendChild(thumbnail);
                thumbnailContainer.appendChild(col);
            });
            
            // Set initial image
            setCurrentImage(0);
            
            // Update counter
            updateCounter();
        }

        // Set current image by index
        function setCurrentImage(index) {
            // Ensure index is within bounds
            if (index < 0) index = galleryImages.length - 1;
            if (index >= galleryImages.length) index = 0;
            
            currentIndex = index;
            
            // Update main image
            mainImage.src = galleryImages[currentIndex].src;
            imageTitle.textContent = galleryImages[currentIndex].title;
            imageDesc.textContent = galleryImages[currentIndex].desc;
            
            // Update thumbnails
            document.querySelectorAll('.thumbnail').forEach((thumb, idx) => {
                if (idx === currentIndex) {
                    thumb.classList.add('active');
                } else {
                    thumb.classList.remove('active');
                }
            });
            
            // Update counter
            updateCounter();
        }

        // Update counter display
        function updateCounter() {
            currentIndexSpan.textContent = currentIndex + 1;
        }

        // Navigate to next image
        function nextImage() {
            setCurrentImage(currentIndex + 1);
        }

        // Navigate to previous image
        function prevImage() {
            setCurrentImage(currentIndex - 1);
        }

        // Open lightbox
        function openLightbox() {
            lightbox.style.display = 'flex';
            lightboxImage.src = galleryImages[currentIndex].src;
            lightboxTitle.textContent = galleryImages[currentIndex].title;
            lightboxDesc.textContent = galleryImages[currentIndex].desc;
        }

        // Close lightbox
        function closeLightboxFunc() {
            lightbox.style.display = 'none';
        }

        // Navigate in lightbox
        function lightboxNext() {
            setCurrentImage(currentIndex + 1);
            lightboxImage.src = galleryImages[currentIndex].src;
            lightboxTitle.textContent = galleryImages[currentIndex].title;
            lightboxDesc.textContent = galleryImages[currentIndex].desc;
        }

        function lightboxPrev() {
            setCurrentImage(currentIndex - 1);
            lightboxImage.src = galleryImages[currentIndex].src;
            lightboxTitle.textContent = galleryImages[currentIndex].title;
            lightboxDesc.textContent = galleryImages[currentIndex].desc;
        }

        // Event Listeners
        prevBtn.addEventListener('click', prevImage);
        nextBtn.addEventListener('click', nextImage);
        prevControlBtn.addEventListener('click', prevImage);
        nextControlBtn.addEventListener('click', nextImage);
        
        firstBtn.addEventListener('click', () => setCurrentImage(0));
        lastBtn.addEventListener('click', () => setCurrentImage(galleryImages.length - 1));
        
        openLightboxBtn.addEventListener('click', openLightbox);
        closeLightbox.addEventListener('click', closeLightboxFunc);
        lightboxPrevBtn.addEventListener('click', lightboxPrev);
        lightboxNextBtn.addEventListener('click', lightboxNext);
        
        // Close lightbox when clicking outside the image
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightboxFunc();
            }
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            // Left arrow key
            if (e.key === 'ArrowLeft') {
                if (lightbox.style.display === 'flex') {
                    lightboxPrev();
                } else {
                    prevImage();
                }
            }
            
            // Right arrow key
            if (e.key === 'ArrowRight') {
                if (lightbox.style.display === 'flex') {
                    lightboxNext();
                } else {
                    nextImage();
                }
            }
            
            // Escape key
            if (e.key === 'Escape' && lightbox.style.display === 'flex') {
                closeLightboxFunc();
            }
        });

        // Initialize gallery on page load
        document.addEventListener('DOMContentLoaded', initGallery);