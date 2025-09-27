
let products = JSON.parse(localStorage.getItem('products'));


const saveProduct = (name, price, quantity) => {
    const product = {
        name: name,
        price: parseFloat(price),
        quantity: parseInt(quantity)
    };
    products.push(product);
    saveToLocalStorage();
    displayProducts();
};

const displayProducts = () => {
    const productList = document.getElementById('productList');
    productList.innerHTML = '';
    products.forEach((product, index) => {
        const item = document.createElement('li');
        item.innerHTML = `
            ${index + 1}. ${product.name} - $${product.price} x ${product.quantity}
            <button onclick="editProduct(${index})">Edit</button>
            <button onclick="deleteProduct(${index})">Delete</button>
        `;
        productList.appendChild(item);
    });
};

const editProduct = (index) => {
    const product = products[index];

    document.getElementById('productName').value = product.name;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productQuantity').value = product.quantity;

    document.getElementById('productForm').onsubmit = (event) => {
        event.preventDefault();
        updateProduct(index);
    };
};

// Function to update the product after editing
const updateProduct = (index) => {
    const name = document.getElementById('productName').value;
    const price = document.getElementById('productPrice').value;
    const quantity = document.getElementById('productQuantity').value;

    if (name && price && quantity) {
        products[index] = {
        name: name,
        price: parseFloat(price),
        quantity: parseInt(quantity)
        };
        saveToLocalStorage();
        displayProducts();
        document.getElementById('productForm').reset();
        document.getElementById('productForm').onsubmit = (event) => {
        event.preventDefault();
        const name = document.getElementById('productName').value;
        const price = document.getElementById('productPrice').value;
        const quantity = document.getElementById('productQuantity').value;
        if (name && price && quantity) {
            saveProduct(name, price, quantity);
            document.getElementById('productForm').reset();
        }
        };
    }
};


const deleteProduct = (index) => {
    products.splice(index, 1);
    saveToLocalStorage();
    displayProducts();
};


const saveToLocalStorage = () => {
    localStorage.setItem('products', JSON.stringify(products));
};

displayProducts();


document.getElementById('productForm').addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('productName').value;
    const price = document.getElementById('productPrice').value;
    const quantity = document.getElementById('productQuantity').value;

    if (name && price && quantity) {
        saveProduct(name, price, quantity);
        document.getElementById('productForm').reset();
    }
});
