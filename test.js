let products = [
    {
        productName: 'Iphone',
        price: 20000,
        category: 'A',
        quantity: 1
    },
    {
        productName: 'Galaxy',
        price: 20000,
        category: 'A',
        quantity: 1
    },
    {
        productName: 'Samsung',
        price: 20000,
        category: 'A',
        quantity: 1
    },
    {
        productName: 'Oppo',
        price: 20000,
        category: 'A',
        quantity: 1
    }
];

let newProduct = {
    productName: 'Iphone',
    price: 40000,
    category: 'A',
    quantity: 1
}

products = products.filter(item => item.productName !== newProduct.productName);

console.log(products.length);


const number = [55, 67, 98, 32, 15, 67, 88];
const filterNumber = number.filter(num => num !== 98);
console.log(filterNumber);