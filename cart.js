// document.addEventListener("DOMContentLoaded",()=>{
//     displayCart();
// });

// function displayCart() {
//     let cart =JSON.parse(localStorage.getItem("cart")) || [];
//     let cartContent= document.getElementById("cartContent");
//     let totalPrice = document.getElementById("totalPrice");

//     cartContent.innerHTML = " ";
//     let totalBill = 0;
//     if (cart.length === 0 ) {
//         cartContent.innerHTML = `<p class="empty-message"> Your cart is empty . Start <div id="home"><a href="./home.html">Home</a></div></p>`
//         totalPrice.innerHtml = " ";
//     }

//         cart.map((product,i)=>{
//             totalBill += product.price *80;
//             let productElem =document.createElement("div");
//             productElem.setAttribute("class", "product-info");
//             productElem.innerHTML = `
//                     <div class="img-prod">

//                     <div id="imge">
//                     <img src="${product.images[0]}" alt="${product.title}" />
//                     </div>
//                     <div class="product-details">
//                     <h2> ${product.title}</h2>
//                     <p> Availability : ${product.availabilityStatus}</p>
//                     <p>Category: ${product.category}</p>
//                     <p>Price: <i class="fa-solid fa-indian-rupee-sign"></i> 
//                     ${product.price.toFixed(2) * 80}
//                     </p>
//                     </div>
                    
//                     </div>
//                     <button id="remove-btn" onclick="RemoveFromCart(${i})">Remove</button>
//             `;
//             cartContent.appendChild(productElem);
//         });
        
//         totalPrice.innerHTML = `<h2>Total Price: <i class="fa-solid fa-indian-rupee-sign"></i> ${totalBill.toFixed(2)}</h2>`;
//     }
//     function RemoveFromCart(index) {
//         let cart = JSON.parse(localStorage.getItem("cart")) || [];
//         console.log(cart)
//         cart.splice(index, 1)
//         localStorage.setItem("cart", JSON.stringify(cart))
        
//         console.log(cart)
//         displayCart();
// }





// Check authentication before showing cart
if (!window.auth || !window.auth.protectPage()) {
    // Will redirect to login page if not authenticated
    // The protectPage function handles the redirection
}

// Add this to cart.js at the beginning
function requireLogin() {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        alert('Please login to view your cart');
        window.location.href = './auth/login.html';
        return false;
    }
    return true;
}

// Call this at the beginning of your cart page
document.addEventListener('DOMContentLoaded', function() {
    if (!requireLogin()) {
        return;
    }
    // Rest of your cart code...
});


document.addEventListener("DOMContentLoaded", () => {
    displayCart();
    updateCartCount();
});

function displayCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let cartContent = document.getElementById("cartContent");
    let emptyCart = document.getElementById("emptyCart");
    let cartSummary = document.getElementById("cartSummary");
    let totalItems = document.getElementById("totalItems");
    
    // Update cart count
    totalItems.textContent = cart.length;
    
    // Update cart icon count in home page (if we're in same domain)
    updateCartIconCount(cart.length);
    
    // Clear content
    cartContent.innerHTML = '';
    
    if (cart.length === 0) {
        emptyCart.style.display = 'block';
        cartSummary.style.display = 'none';
        return;
    }
    
    // Show cart content
    emptyCart.style.display = 'none';
    cartSummary.style.display = 'block';
    
    let subtotal = 0;
    let animationDelay = 0;
    
    cart.forEach((product, index) => {
        subtotal += product.price * 80;
        
        let productElem = document.createElement("div");
        productElem.className = "product-info";
        productElem.style.animationDelay = `${animationDelay}s`;
        animationDelay += 0.1;
        
        productElem.innerHTML = `
            <div class="img-prod">
                <div id="imge">
                    <img src="${product.images[0]}" alt="${product.title}" />
                </div>
                <div class="product-details">
                    <h2>${product.title}</h2>
                    <p><i class="fas fa-check-circle"></i> Availability: ${product.availabilityStatus}</p>
                    <p><i class="fas fa-tag"></i> Category: ${product.category}</p>
                    <p><i class="fas fa-indian-rupee-sign"></i> Price: ₹${(product.price * 80).toFixed(2)}</p>
                </div>
            </div>
            <button id="remove-btn" onclick="removeFromCart(${index})">
                Remove from Cart
            </button>
        `;
        
        cartContent.appendChild(productElem);
    });
    
    // Calculate summary
    const tax = subtotal * 0.18;
    const total = subtotal + tax;
    
    // Update summary
    document.getElementById('subtotal').textContent = `₹${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `₹${tax.toFixed(2)}`;
    document.getElementById('totalAmount').textContent = `₹${total.toFixed(2)}`;
}

function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    
    // Animation effect
    const productElement = document.querySelectorAll('.product-info')[index];
    productElement.style.animation = 'slideOutRight 0.5s ease-out forwards';
    
    setTimeout(() => {
        cart.splice(index, 1);
        localStorage.setItem("cart", JSON.stringify(cart));
        
        // Update cart
        displayCart();
        
        // Show confirmation
        showConfirmation();
        
        // Update cart count in all pages
        updateCartIconCount(cart.length);
    }, 300);
}

function showConfirmation() {
    const modal = document.getElementById('confirmationModal');
    modal.style.display = 'flex';
    
    // Auto close after 3 seconds
    setTimeout(closeModal, 3000);
}

function closeModal() {
    const modal = document.getElementById('confirmationModal');
    modal.style.display = 'none';
}

function proceedToCheckout() {
    alert('Checkout functionality will be implemented soon!');
    // In a real application, this would redirect to checkout page
}

// Update cart icon count across all pages
function updateCartIconCount(count) {
    // Update cart icon in current page
    const cartIcon = document.querySelector('.fa-cart-shopping');
    if (cartIcon && cartIcon.nextElementSibling) {
        cartIcon.nextElementSibling.textContent = count;
    }
    
    // Update in localStorage for other pages to read
    localStorage.setItem('cartCount', count);
    
    // Update cart icon in home page if it exists in same window
    const allCartIcons = document.querySelectorAll('.fa-cart-shopping');
    allCartIcons.forEach(icon => {
        if (icon.nextElementSibling) {
            icon.nextElementSibling.textContent = count;
        }
    });
}

// Function to initialize cart count from localStorage
function initializeCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    updateCartIconCount(cart.length);
}

// Add slide out animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);

// Initialize when page loads
initializeCartCount();