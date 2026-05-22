
const products = [

    // iPhone

    {
        id:1,
        name:"iPhone 16 Pro Max",
        category:"mobile",
        price:"$1600",
        image:"https://images.unsplash.com/photo-1695048133142-1a20484d2569"
    },

    {
        id:2,
        name:"iPhone 16 Pro",
        category:"mobile",
        price:"$1450",
        image:"https://images.unsplash.com/photo-1695048133142-1a20484d2569"
    },

    {
        id:3,
        name:"iPhone 16",
        category:"mobile",
        price:"$1200",
        image:"https://images.unsplash.com/photo-1695048133142-1a20484d2569"
    },

    {
        id:4,
        name:"iPhone 15 Pro Max",
        category:"mobile",
        price:"$1400",
        image:"https://images.unsplash.com/photo-1696446701796-da61225697cc"
    },

    {
        id:5,
        name:"iPhone 15 Pro",
        category:"mobile",
        price:"$1300",
        image:"https://images.unsplash.com/photo-1696446701796-da61225697cc"
    },

    {
        id:6,
        name:"iPhone 15",
        category:"mobile",
        price:"$1100",
        image:"https://images.unsplash.com/photo-1696446701796-da61225697cc"
    },

    {
        id:7,
        name:"iPhone 14 Pro Max",
        category:"mobile",
        price:"$1000",
        image:"https://images.unsplash.com/photo-1663499482523-1c0f3b2d7d5f"
    },

    {
        id:8,
        name:"iPhone 14 Pro",
        category:"mobile",
        price:"$950",
        image:"https://images.unsplash.com/photo-1663499482523-1c0f3b2d7d5f"
    },

    {
        id:9,
        name:"iPhone 14",
        category:"mobile",
        price:"$850",
        image:"https://images.unsplash.com/photo-1663499482523-1c0f3b2d7d5f"
    },

    // Samsung

    {
        id:10,
        name:"Samsung S26 Ultra",
        category:"mobile",
        price:"$1500",
        image:"https://images.unsplash.com/photo-1610945265064-0e34e5519bbf"
    },

    {
        id:11,
        name:"Samsung S25 Ultra",
        category:"mobile",
        price:"$1400",
        image:"https://images.unsplash.com/photo-1610945265064-0e34e5519bbf"
    },

    {
        id:12,
        name:"Samsung S24 Ultra",
        category:"mobile",
        price:"$1300",
        image:"https://images.unsplash.com/photo-1610945265064-0e34e5519bbf"
    },

    {
        id:13,
        name:"Samsung S23 Ultra",
        category:"mobile",
        price:"$1100",
        image:"https://images.unsplash.com/photo-1610945265064-0e34e5519bbf"
    },

    // Headphones

    {
        id:14,
        name:"AirPods Max",
        category:"headphone",
        price:"$550",
        image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
    },

    {
        id:15,
        name:"Sony WH-1000XM5",
        category:"headphone",
        price:"$450",
        image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
    },

    {
        id:16,
        name:"Razer BlackShark V2",
        category:"gaming",
        price:"$220",
        image:"https://images.unsplash.com/photo-1546435770-a3e426bf472b"
    },

    // Laptops

    {
        id:17,
        name:"MacBook Pro M4",
        category:"laptop",
        price:"$2400",
        image:"https://images.unsplash.com/photo-1517336714739-489689fd1ca8"
    },

    {
        id:18,
        name:"ASUS ROG Strix",
        category:"laptop",
        price:"$2100",
        image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
    },

    {
        id:19,
        name:"Lenovo Legion 9",
        category:"laptop",
        price:"$1900",
        image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
    },

    // Gaming

    {
        id:20,
        name:"PlayStation 5",
        category:"gaming",
        price:"$700",
        image:"https://images.unsplash.com/photo-1606813907291-d86efa9b94db"
    },

    {
        id:21,
        name:"Xbox Series X",
        category:"gaming",
        price:"$650",
        image:"https://images.unsplash.com/photo-1621259182978-fbf93132d53d"
    }

];

const productsContainer =
document.getElementById("products-container");

function displayProducts(items){

    productsContainer.innerHTML = "";

    items.forEach(product => {

        productsContainer.innerHTML += `

        <div class="product-card">

            <img src="${product.image}">

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>
                    Latest 2024 - 2026 Product
                </p>

                <div class="price">
                    ${product.price}
                </div>

                <button onclick="addToCart()">
                    Add To Cart
                </button>

            </div>

        </div>

        `;

    });

}

displayProducts(products);

function filterProducts(category){

    if(category === "all"){

        displayProducts(products);

    }else{

        const filtered =
        products.filter(product =>
            product.category === category
        );

        displayProducts(filtered);

    }

}

const themeToggle =
document.getElementById("theme-toggle");

themeToggle.onclick = function(){

    document.body.classList.toggle("light-mode");

}

function addToCart(){

    alert("Added To Cart 🛒");

}