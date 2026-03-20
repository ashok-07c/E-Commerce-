let cart = [];
let items = document.querySelectorAll(".items");
let btns = document.querySelectorAll(".add");
let view = document.querySelector("#viewCart");
btns.forEach((btn) => {
    btn.addEventListener("click",() => {
        let ele = btn.parentElement;
        cart.push(ele.outerHTML)
        localStorage.setItem("userCart", JSON.stringify(cart));
        alert("Item added to cart");
    })
});
view.addEventListener("click",() => {
    window.location.href = '/cart/cart.html'
})