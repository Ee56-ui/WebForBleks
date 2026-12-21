document.addEventListener("DOMContentLoaded", function() {
    
    const searchInput = document.getElementById("searchInput");
    
    const resultsContainer = document.getElementById("searchResults");
    
    if (!searchInput || !resultsContainer) return;
    
    searchInput.addEventListener("input", function() {
        
        const query = this.value.toLowerCase().trim();
        
        resultsContainer.innerHTML = "";
        
        if (query === "") return;
        
        const results = searchData.filter(item => {
            
            return (
                item.title.toLowerCase().includes(query) ||
                item.description.toLowerCase().includes(query)
            );
            
        });
        
        if (results.length === 0) {
            
            resultsContainer.innerHTML = '<p class="invalid-message">Invalid!</p>';
            
            return;
            
        }
        
        results.forEach(item => {
            
            const result = document.createElement("a");
            
            result.href = item.page;
            
            result.innerHTML = `
                <h4>${item.title}</h4>
                <p>${item.description}</p>
            `;
            
            resultsContainer.appendChild(result);
            
        });
        
    });
    
});




document.querySelectorAll(".product-card").forEach(card => {
    
    const sizeSelector = card.querySelector(".teaSize");
    
    const productImage = card.querySelector(".product-image img");
    
    const priceDisplay = card.querySelector(".price");
    
    if (!sizeSelector || !productImage || !priceDisplay) {
        return;
    }
    
    sizeSelector.addEventListener("change", function() {
        
        const selectedOption =
            sizeSelector.options[sizeSelector.selectedIndex];
        
        // Change product image
        productImage.src = selectedOption.dataset.image;
        
        // Change product price
        priceDisplay.textContent =
            "₦" + Number(sizeSelector.value).toLocaleString("en-NG");
        
    });
    
});



document.addEventListener("DOMContentLoaded", function() {
    
    const slider = document.querySelector(".testimonial-slides");
    const prev = document.querySelector(".prev");
    const next = document.querySelector(".next");
    
    if (!slider || !prev || !next) return;
    
    const totalSlides = slider.children.length;
    
    let currentSlide = 0;
    let autoSlide;
    
    function showSlide(index) {
        
        currentSlide = Math.max(0, Math.min(index, totalSlides - 1));
        
        slider.scrollTo({
            left: currentSlide * slider.clientWidth,
            behavior: "smooth"
        });
        
    }
    
    // Previous button
    prev.addEventListener("click", function() {
        showSlide(currentSlide - 1);
    });
    
    // Next button
    next.addEventListener("click", function() {
        showSlide(currentSlide + 1);
    });
    
    // Automatic sliding
    function startAutoSlide() {
        
        autoSlide = setInterval(function() {
            
            if (currentSlide === totalSlides - 1) {
                showSlide(0);
            } else {
                showSlide(currentSlide + 1);
            }
            
        }, 5000);
        
    }
    
    startAutoSlide();
    
});
