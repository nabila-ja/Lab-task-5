const products = [
{ name: 'Dhakai Jamdani Saree', price: '₹2500' },
{ name: 'Kohinoor Silk Saree', price: '₹3200' },
{ name: 'Ganga Jamuna Set', price: '₹1800' },
{ name: 'Sonar Tori Blouse', price: '₹950' },
{ name: 'Rupali Bangle Set', price: '₹600' }
];


const list = document.getElementById('productList');
if (list) {
function showProducts(filter = '') {
list.innerHTML = '';
products
.filter(p => p.name.toLowerCase().includes(filter.toLowerCase()))
.forEach(p => {
const div = document.createElement('div');
div.className = 'product';
div.innerHTML = `<h4>${p.name}</h4><p>${p.price}</p>`;
list.appendChild(div);
});
}
showProducts();


document.getElementById('searchBox').addEventListener('input', e => {
showProducts(e.target.value);
});
}