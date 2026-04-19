export const cart = [];

export function addToCart(productId){
let matchingIteam;

const selectedQuantity = document.querySelector(`.js-quantity-selector-${productId}`).value;

cart.forEach((cartItem)=>{
if(productId === cartItem.productId){
    matchingIteam = cartItem;
}});

if(matchingIteam){
    matchingIteam.quantity += Number(selectedQuantity);
}
else{
    
cart.push({productId: productId,
    quantity: Number(selectedQuantity)
});}
}