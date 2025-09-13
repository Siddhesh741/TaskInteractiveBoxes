
document.addEventListener('DOMContentLoaded', function() {
    setSelectedProduct(2);
});

// Function to expand product card
function expandProductCard(productNum) {
    const productCard = document.getElementById('product-' + productNum);
    const detailsSection = document.getElementById('details-' + productNum);
    
    
    if (productCard.classList.contains('active')) {
        setSelectedProduct(productNum);
        return;
    }
    

    const allCards = document.querySelectorAll('.product-card');
    allCards.forEach(card => {
        card.classList.remove('active');
    });
    
    const allDetails = document.querySelectorAll('.card-details');
    allDetails.forEach(detail => {
        detail.classList.remove('show');
    });
    

    productCard.classList.add('active');
    detailsSection.classList.add('show');
    
    setSelectedProduct(productNum);
}

// Function to set the selected product
function setSelectedProduct(productNum) {

    const allCheckboxes = document.querySelectorAll('.circle-checkbox');
    allCheckboxes.forEach((checkbox, index) => {
        if (index + 1 === productNum) {
            checkbox.classList.add('checked');
        } else {
            checkbox.classList.remove('checked');
        }
    });
    
    // Update total price
    const totalElement = document.querySelector('.total-price span:last-child');
    if (productNum === 1) {
        totalElement.textContent = '$18.00 USD';
    } else if (productNum === 2) {
        totalElement.textContent = '$24.00 USD';
    } else if (productNum === 3) {
        totalElement.textContent = '$36.00 USD';
    }
    
    // Highlight the selected card
    const allCards = document.querySelectorAll('.product-card');
    allCards.forEach((card, index) => {
        if (index + 1 === productNum) {
            card.classList.add('active');
        } else {
            card.classList.remove('active');
        }
    });
}

// Function to toggle dropdown visibility
function toggleDropdown(dropdownId) {
    const dropdown = document.getElementById(dropdownId);
    const allDropdowns = document.querySelectorAll('.dropdown-options');
    
    allDropdowns.forEach(d => {
        if (d.id !== dropdownId && d.classList.contains('show')) {
            d.classList.remove('show');
        }
    });
    
    dropdown.classList.toggle('show');
}

// Function to select an option from dropdown
function selectOption(optionId, value) {
    const dropdown = document.querySelector(`[onclick*="${optionId}"]`);
    const selectedSpan = dropdown.querySelector('.dropdown-selected');
    selectedSpan.textContent = value;
    
    const allDropdowns = document.querySelectorAll('.dropdown-options');
    allDropdowns.forEach(d => {
        d.classList.remove('show');
    });
}

document.addEventListener('click', function(event) {
    const allDropdowns = document.querySelectorAll('.dropdown-options');
    let isDropdown = false;
    
    event.composedPath().forEach(element => {
        if (element.classList && element.classList.contains('dropdown-options')) {
            isDropdown = true;
        }
        if (element.classList && element.classList.contains('custom-dropdown')) {
            isDropdown = true;
        }
    });
    
    if (!isDropdown) {
        allDropdowns.forEach(d => {
            d.classList.remove('show');
        });
    }
});