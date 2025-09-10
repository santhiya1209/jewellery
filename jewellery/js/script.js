/*navbar*/
document.getElementById('menuToggle').addEventListener('click', function() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
});
/*craft*/
document.addEventListener('DOMContentLoaded', () => {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const card = event.target.closest('.card');
            const productTitle = card.querySelector('.card-title').textContent;
            alert(`${productTitle} has been added to your cart!`);
        });
    });
});
/*newarrivalscart*/
document.addEventListener('DOMContentLoaded', () => {
    const cartPopup = document.getElementById('cartPopup');
    const closeBtn = document.querySelector('.close-btn');
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');

    // Function to open the modal
    function openPopup() {
        cartPopup.style.display = 'block';
    }

    // Function to close the modal
    function closePopup() {
        cartPopup.style.display = 'none';
    }

    // Event listeners for "Add to Cart" buttons
    addToCartBtns.forEach(button => {
        button.addEventListener('click', openPopup);
    });

    // Event listener for the close button
    closeBtn.addEventListener('click', closePopup);

    // Event listener to close the modal when clicking outside of it
    window.addEventListener('click', (event) => {
        if (event.target === cartPopup) {
            closePopup();
        }
    });
});
/*cart*/
document.addEventListener('DOMContentLoaded', () => {
    const minusBtn = document.querySelector('.minus-btn');
    const plusBtn = document.querySelector('.plus-btn');
    const quantityValue = document.querySelector('.quantity-value');
    const itemPriceElement = document.querySelector('.item-price');
    const subtotalAmountElement = document.querySelector('.subtotal-amount');
    const removeAllBtn = document.querySelector('.remove-all');
    const cartItem = document.querySelector('.cart-item');
    const buyNowBtn = document.querySelector('.buy-now-btn');

    const itemPrice = 150000;
    let quantity = 1;

    // Function to update the subtotal
    const updateSubtotal = () => {
        const subtotal = quantity * itemPrice;
        subtotalAmountElement.textContent = `Rs. ${subtotal.toLocaleString()}`;
    };

    // Increment quantity
    plusBtn.addEventListener('click', () => {
        quantity++;
        quantityValue.textContent = quantity;
        updateSubtotal();
    });

    // Decrement quantity
    minusBtn.addEventListener('click', () => {
        if (quantity > 1) {
            quantity--;
            quantityValue.textContent = quantity;
            updateSubtotal();
        }
    });

    // Remove all items from the cart
    removeAllBtn.addEventListener('click', (e) => {
        e.preventDefault();
        cartItem.style.display = 'none';
        buyNowBtn.style.display = 'none';
        subtotalAmountElement.textContent = 'Rs. 0';
        alert('All items have been removed from the cart.');
    });

    // Initial subtotal calculation
    updateSubtotal();
});
/*payment*/
document.addEventListener('DOMContentLoaded', () => {
    const paymentOptions = document.querySelectorAll('input[name="payment-method"]');
    
    paymentOptions.forEach(option => {
        option.addEventListener('change', (event) => {
            // Logic to handle selection change, e.g., show additional fields
            console.log(`Payment method changed to: ${event.target.value}`);
            
            // Example: Add a class to the parent container for styling
            document.querySelectorAll('.payment-box').forEach(box => {
                box.classList.remove('selected');
            });
            event.target.closest('.payment-box').classList.add('selected');
        });
    });

    const paymentForm = document.querySelector('.payment-form');
    paymentForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent default form submission
        // Implement form validation and submission logic here
        console.log('Form submitted!');
        // Example: Get selected payment method
        const selectedMethod = document.querySelector('input[name="payment-method"]:checked').value;
        alert(`Processing payment via ${selectedMethod}.`);
        
        // In a real application, you would send this data to a server
        // fetch('/process-payment', { method: 'POST', body: new FormData(paymentForm) });
    });
});
/*register*/
document.addEventListener('DOMContentLoaded', function() {
    const fileInput = document.getElementById('attachments');
    const fileChosenText = document.querySelector('.file-chosen-text');

    fileInput.addEventListener('change', function() {
        if (this.files && this.files.length > 0) {
            let fileNames = [];
            for (let i = 0; i < this.files.length; i++) {
                fileNames.push(this.files[i].name);
            }
            fileChosenText.textContent = fileNames.join(', ');
        } else {
            fileChosenText.textContent = 'No file chosen';
        }
    });
});