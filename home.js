let products=[]
function fetchData(){
    fetch("https://dummyjson.com/products").then((res)=>{
        return res.json()
    }).then((val)=>{
        // console.log(val.products)
        products=val.products;
        localStorage.setItem("products",JSON.stringify(products))
        fetchProduct(products)

    })
}
function fetchProduct(product){
    let output=" ";
    product.map((v)=>{
        let price=Math.ceil((v.price)*80)
        let rate=Math.round(v.rating)
        // console.log(v)
        output+=`<main>
        <div id="prodImage">
            <img src="${v.images[0]}" /> </div>

            <p id="title"> ${v.title}</p>
            <div id="rating"> <span id="rating-box"> Rating:${"⭐️ ".repeat(rate)} </span> </div>
            <div id="pricebox"><strong>Price:</strong> <span id="cost><i class="fa-solid fa-indian-rupee-sign"></i>${price}</span></div>
            <div> <button id="view" onclick="viewMore(${v.id})" > View More </button></div>
            </main>`;
    });
    document.getElementById("containerBox").innerHTML=output;
}
    document
    .getElementById("searchProduct")
    .addEventListener("input", function searchItem(event){
        let searchTerm = event.target.value.toLowerCase();
        let filterProduct = products.filter((val)=>{
            return(
                val.title.toLowerCase().includes(searchTerm) ||
                val.category.toLowerCase().includes(searchTerm)
            );
        });
        fetchProduct(filterProduct);
    });

        function viewMore(productId){
            localStorage.setItem("productId",productId);
            window.location.href="./viewMore.html";
        }

fetchData();

// Check authentication status
function checkAuthStatus() {
    const currentUser = localStorage.getItem('currentUser');
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const userProfile = document.getElementById('userProfile');
    const userName = document.getElementById('userName');
    
    if (currentUser) {
        const user = JSON.parse(currentUser);
        
        // Hide login/register buttons
        if (loginBtn) loginBtn.style.display = 'none';
        if (registerBtn) registerBtn.style.display = 'none';
        
        // Show user profile
        if (userProfile) {
            userProfile.style.display = 'flex';
            userName.textContent = user.fullName.split(' ')[0]; // Show first name only
        }
    } else {
        // Show login/register buttons
        if (loginBtn) loginBtn.style.display = 'flex';
        if (registerBtn) registerBtn.style.display = 'flex';
        
        // Hide user profile
        if (userProfile) userProfile.style.display = 'none';
    }
}

// Logout function
function logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('sessionExpiry');
    checkAuthStatus();
    window.location.reload();
}

// Check session expiry
function checkSessionExpiry() {
    const expiry = localStorage.getItem('sessionExpiry');
    if (expiry) {
        const expiryDate = new Date(expiry);
        if (new Date() > expiryDate) {
            logout();
        }
    }
}

// Initialize auth check
document.addEventListener('DOMContentLoaded', function() {
    checkAuthStatus();
    checkSessionExpiry();
    
    // Check auth every minute
    setInterval(checkSessionExpiry, 60000);
});

// Add to cart with user check
function addToCartWithAuth(product) {
    const currentUser = localStorage.getItem('currentUser');
    
    if (!currentUser) {
        // Show login modal or redirect
        if (confirm('You need to login to add items to cart. Would you like to login now?')) {
            window.location.href = './auth/login.html';
        }
        return;
    }
    
    // Proceed with adding to cart
    addToCart(product); // Your existing addToCart function
}