document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Advance Smooth Grid Filtering Engine ---
    const filterButtons = document.querySelectorAll(".filter-btn");
    const videoItems = document.querySelectorAll(".video-item");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            // Active states toggling smoothly
            document.querySelector(".filter-btn.active").classList.remove("active");
            button.classList.add("active");

            const filterValue = button.getAttribute("data-filter");

            videoItems.forEach(item => {
                const category = item.getAttribute("data-category");

                if (filterValue === "all" || category === filterValue) {
                    // Reset display block immediately if hidden
                    if (item.style.display === "none") {
                        item.style.display = "block";
                    }
                    // Micro-timeout sequence for smooth rendering flow
                    requestAnimationFrame(() => {
                        item.style.opacity = "1";
                        item.style.transform = "translateY(0) scale(1)";
                        item.style.pointerEvents = "auto";
                    });
                } else {
                    item.style.opacity = "0";
                    item.style.transform = "translateY(20px) scale(0.95)";
                    item.style.pointerEvents = "none";
                    
                    // Conclude display none exactly after CSS transition finish
                    setTimeout(() => {
                        if (item.style.opacity === "0") {
                            item.style.display = "none";
                        }
                    }, 400); 
                }
            });
        });
    });

    // --- 2. Dynamic Lightbox/Modal System with Blur Transitions ---
    const lightbox = document.getElementById("videoLightbox");
    const lightboxIframe = document.getElementById("lightbox-iframe");
    const closeBtn = document.querySelector(".close-btn");

    videoItems.forEach(item => {
        item.addEventListener("click", () => {
            const videoUrl = item.getAttribute("data-video");
            
            // Appending clean stream parameters for YouTube Embed engine autoplay
            lightboxIframe.setAttribute("src", `${videoUrl}?autoplay=1&rel=0&modestbranding=1`);
            lightbox.classList.add("active");
            document.body.style.overflow = "hidden"; // Fix backdrop scrolling distortion
        });
    });

    const closeLightbox = () => {
        lightbox.classList.remove("active");
        document.body.style.overflow = ""; // Reactivate scroll
        
        // Wait for fade animation curve to conclude before fully wiping URL trace
        setTimeout(() => {
            lightboxIframe.setAttribute("src", "");
        }, 400);
    };

    closeBtn.addEventListener("click", closeLightbox);
    
    // Close on out-of-focus background click
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Native Hardware Escape Key binder
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && lightbox.classList.contains("active")) {
            closeLightbox();
        }
    });
});