document.addEventListener("DOMContentLoaded", ()=>{
    let productId=localStorage.getItem("productId");
    let products=JSON.parse(localStorage.getItem("products"));
    let productDetails=document.getElementById("productDetails");
    // console.log(productId)
    // console.log(product)
    if(products && productId){
        let selectedProduct=products.find((v)=>{
            return v.id==productId;
        });
        console.log(selectedProduct)

        if (selectedProduct){
            let price = Math.round(selectedProduct.price *80)
            productDetails.innerHTML=`
        <main>
        <div id="tophalf">
        <div id="pimg">
        <img src="${selectedProduct.images[0]} "/>
        </div>
        <div id="pdetail">
            <h2 id="title"> ${selectedProduct.title}<h2>
            <p id="brand"> <strong>Brand:</strong> ${selectedProduct.brand}</p>
            <p id="category"> <strong>Category:</strong> ${selectedProduct.category}</p>
            <p id="descrip"><strong>Description:</strong> ${selectedProduct.description}</p>
            <p id="price"> <strong>Price: </strong> <i class="fa-solid fa-indian-rupee-sign"></i> ${selectedProduct.price}</p>
            <p id="returnPolicy"> <strong>Return Policy:</strong>${selectedProduct.returnPolicy}</p>
            <p id="stock"> <strong>Stock:</strong>${selectedProduct.stock}</p>

            <div id="butn">
            <button id="addTocart">Add to Cart</button>
            <button id="backToHome" > Back to Home</button>
            </div>
            </div>
            </div>
            
            <div id="review">
            <h1> Customer Reviews</h1>
            <hr>
            ${selectedProduct.reviews.map(
                (review)=>`
                <div id="rating" > ${"❤️".repeat(review.rating)} ${"❤️".repeat (
                    5 - review.rating
                )}</div>
                <p id="comment">${review.comment}</p>
                <p id="nam"> By <strong> ${review.reviewerName
                }</strong>  on ${new Date (review.date)}</p>
                <hr>
                `
            )}
            
            </div>
        </main>
            `;

            document.getElementById("addTocart").addEventListener("click",()=>{
                addToCart(selectedProduct);
            });
            document.getElementById("backToHome").addEventListener("click",()=>{
                window.location.href="./home.html";
            })

        }else{
            productDetails.innerHTML= `<p> No product found</p>`;
        }
    // console.log(selectedProduct)

    }else{
        productDetails.innerHTML= `<p> No product found</p>`;
    }
});

function addToCart(product){
    let cart=JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product)
    localStorage.setItem("cart",JSON.stringify(cart))
    alert("Product added to cart successfully !!!")
}