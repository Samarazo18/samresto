

// cart array para sa lahat ng inorder //
let cart = [];

// senior discount rate (12%)//
let discountRate = 0.12;



// function add to cart //
function addToCart(itemName, itemPrice, qtyId) {

    // kunin yung quantity na input ng user
    let quantity = parseInt(document.getElementById(qtyId).value);

    // check kung may value > 0
    if (quantity > 0) {

        // ilagay sa cart array
        cart.push({
            name: itemName,   // pangalan ng item
            price: itemPrice, // presyo ng item
            qty: quantity     // ilang quantity
        });

        // alert para ma-confirm
        alert(itemName + " added to cart!");

        // reset input sa zero
        document.getElementById(qtyId).value = 0;

        // ipakita ang cart sa page
        displayCart();
    } else {
        // kapag zero o walang nilagay
        alert("Maglagay muna ng quantity bago mag Add to Cart!");
    }
}



// function display cart//
function displayCart() {

    // kunin yung div para sa cart
    let cartDiv = document.getElementById("cart");

    // kung walang cart div, wag mag continue
    if (!cartDiv) return;

    // lagyan ng title
    cartDiv.innerHTML = "<h3>🛒 Cart</h3>";

    // loop sa lahat ng items sa cart
    cart.forEach(function(product, index) {

        // compute total ng item
        let itemTotal = product.price * product.qty;

        // i-display
        cartDiv.innerHTML += "<p>" + product.name +
            " x " + product.qty +
            " = ₱" + itemTotal.toFixed(2) + "</p>";
    });
}



// funvction to proceed to chexk out po
function proceedOrder(seniorCheckboxId, originalId, discountId, finalId) {

    // check kung walang laman ang cart
    if (cart.length === 0) {
        alert("Wala ka pang inorder! Add to cart muna.");
        return;
    }

    // variable para sa total
    let total = 0;

    // compute total ng lahat sa cart
    cart.forEach(function(product) {
        total += product.price * product.qty;
    });

    // check kung naka-check ang senior citizen
    let isSenior = document.getElementById(seniorCheckboxId).checked;

    // compute discount kung senior
    let discount = isSenior ? total * discountRate : 0;

    // compute final total
    let finalTotal = total - discount;

    // i-display ang original total
    document.getElementById(originalId).innerText = total.toFixed(2);

    // i-display ang discount
    document.getElementById(discountId).innerText = discount.toFixed(2);

    // i-display ang final total
    document.getElementById(finalId).innerText = finalTotal.toFixed(2);

    // clear cart after checkout
    cart = [];

    // refresh cart display
    displayCart();

    // success message
    alert("Order Successful! Salamat po 😊");
}