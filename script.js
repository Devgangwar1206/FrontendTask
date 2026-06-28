const productContainer = document.getElementById("products");

async function getProducts() {

    try{

        const response = await fetch("https://dummyjson.com/products?limit=194");

        const data = await response.json();

        displayProducts(data.products);

    }

    catch(error){

        console.log(error);

    }

}

function displayProducts(products){

    products.forEach(product=>{

        const card=document.createElement("div");

        card.className="card";

        card.innerHTML=`

        <img src="${product.thumbnail}" alt="${product.title}">

        <div class="details">

            <h2>${product.title}</h2>

            <p>${product.description.substring(0,60)}...</p>

            <p class="price">$${product.price}</p>

            <p class="rating">⭐ ${product.rating}</p>

            <p>Stock : ${product.stock}</p>

        </div>

        `;

        productContainer.appendChild(card);

    });

}

getProducts();