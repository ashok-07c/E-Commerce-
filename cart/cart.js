{
    let savedCart = JSON.parse(localStorage.getItem("userCart")) || [];
    let displayContainer = document.querySelector("#items");
    let checkout = document.querySelector(".checkout");
    let amt = 0;

    if(savedCart.length === 0){
        displayContainer.innerHTML = `Cart is Empty`;
    }
    displayContainer.innerHTML = "";
    savedCart.forEach((itemHTML) => {
        displayContainer.innerHTML += itemHTML;
    });

    let items = document.querySelectorAll(".item");
    let count = items.length;

    items.forEach((item, index) => {
        let btn = item.querySelector("button");
        let priceElement = item.querySelector(".price");

        if (btn) {
            btn.innerHTML = "Remove from cart";
            
            // Add the listener here after changing text
            btn.addEventListener("click", () => {
                let currentPrice = parseInt(priceElement.innerText) || 0;
                amt -= currentPrice;
                count--;

                // Update the array and storage
                savedCart.splice(index, 1);
                localStorage.setItem("userCart", JSON.stringify(savedCart));

                item.remove();
                
                if(checkout.style.display === "flex") {
                    updateCheckout();
                }
            });
        }

        if (priceElement) {
            amt += parseInt(priceElement.innerText) || 0;
        }
    });

    function updateCheckout() {
        checkout.innerHTML = `
            <p>No. of Items: ${count}</p>
            <br>
            <p>Total amount: ₹${amt.toLocaleString('en-IN')}</p>
            <p>Order Succesfull</p>`;
    }

    let buy = document.querySelector(".buy");
    buy.addEventListener("click", () => {
        displayContainer.style.display = "none";
        checkout.style.display = "flex";
        checkout.style.flexDirection = "column";
        updateCheckout();
        buy.style.display = 'none'
    });
    buy.addEventListener("click",()=>{
        setTimeout(()=>{
             window.location.href = '/main/index.html';
        },2000)
    })
    let viewitems = document.querySelector("#viewItems");
    viewitems.addEventListener("click", () => {
        window.location.href = '/main/index.html';
    });
}