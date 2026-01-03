document.addEventListener("DOMContentLoaded",()=>{
    displayCart();
});

function displayCart() {
    let cart =JSON.parse(localStorage.getItem("cart")) || [];
    let cartContent= document.getElementById("cartContent");
    let totalPrice = document.getElementById("totalPrice");

    cartContent.innerHTML = " ";
    let totalBill = 0;
    if (cart.length === 0 ) {
        cartContent.innerHTML = `<p class="empty-message"> Your cart is empty . Start <div id="home"><a href="./home.html">Home</a></div></p>`
        totalPrice.innerHtml = " ";
    }

        cart.map((product,i)=>{
            totalBill += product.price *80;
            let productElem =document.createElement("div");
            productElem.setAttribute("class", "product-info");
            productElem.innerHTML = `
                    <div class="img-prod">

                    <div id="imge">
                    <img src="${product.images[0]}" alt="${product.title}" />
                    </div>
                    <div class="product-details">
                    <h2> ${product.title}</h2>
                    <p> Availability : ${product.availabilityStatus}</p>
                    <p>Category: ${product.category}</p>
                    <p>Price: <i class="fa-solid fa-indian-rupee-sign"></i> 
                    ${product.price.toFixed(2) * 80}
                    </p>
                    </div>
                    
                    </div>
                    <button id="remove-btn" onclick="RemoveFromCart(${i})">Remove</button>
            `;
            cartContent.appendChild(productElem);
        });
        totalPrice.innerHTML = `<h2>Total Price: <i class="fa-solid fa-indian-rupee-sign"></i> ${totalBill.toFixed(2)}</h2>`;
    }
    function RemoveFromCart(index) {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        console.log(cart)
        cart.splice(index, 1)
        localStorage.setItem("cart", JSON.stringify(cart))
        
        console.log(cart)
        displayCart();
}