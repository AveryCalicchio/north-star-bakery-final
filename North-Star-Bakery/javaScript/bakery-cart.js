// BAKERY SHOPPING CART 

// PRODUCT INFORMATION

var products = [
    // Fresh Breads
    { name: "Regular Loaf", price: 5, id: "bread1", category: "fresh-breads" },
    { name: "Sourdough Loaf", price: 10, id: "bread2", category: "fresh-breads" },

    // Pastries
    { name: "Small Pastry", price: 4, id: "pastry1", category: "pastries" },
    { name: "Medium Pastry", price: 12, id: "pastry2", category: "pastries" },
    { name: "Large Pastry", price: 25, id: "pastry3", category: "pastries" },

    // Cakes
    { name: "Small Cake", price: 50, id: "cake1", category: "cakes" },
    { name: "Medium Cake", price: 100, id: "cake2", category: "cakes" },
    { name: "Large Cake", price: 250, id: "cake3", category: "cakes" },

    // Cookies
    { name: "Simple Cookie", price: 3, id: "cookie1", category: "cookies" },
    { name: "Decorative Cookie", price: 7, id: "cookie2", category: "cookies" }
];

// LOAD AND SAVE CART

var cart = [];

function loadCart() {
    var savedCart = localStorage.getItem("bakeryCart");

    if (savedCart !== null) {
        cart = JSON.parse(savedCart);
    }
}

function saveCart() {
    localStorage.setItem("bakeryCart", JSON.stringify(cart));
}

// CREATE PRODUCT DROPDOWNS

function createProductDropdowns() {

    var categories = ["fresh-breads", "pastries", "cakes", "cookies"];

    for (var i = 0; i < categories.length; i++) {

        var section = document.getElementById(categories[i]);

        if (section !== null) {

            // Create shopping box
            var shoppingBox = document.createElement("div");
            shoppingBox.className = "shopping-box";

            // Create dropdown
            var dropdown = document.createElement("select");

            dropdown.className = "product-dropdown";

            // Add products for this category
            for (var j = 0; j < products.length; j++) {

                if (products[j].category === categories[i]) {

                    var option = document.createElement("option");

                    option.value = products[j].id;

                    option.textContent =
                        products[j].name + " - $" + products[j].price;

                    dropdown.appendChild(option);
                }
            }

            // Create quantity selector
            var quantity = document.createElement("input");

            quantity.type = "number";
            quantity.min = "1";
            quantity.value = "1";
            quantity.className = "product-quantity";

            // Create separator
            var separator = document.createElement("span");

            separator.textContent = "|";
            separator.style.margin = "0 10px";

            // Create Add to Cart button
            var addButton = document.createElement("button");

            addButton.textContent = "Add to Cart";
            addButton.type = "button";

            addButton.addEventListener("click", function() {

                var box = this.parentElement;

                var selectedId =
                    box.querySelector(".product-dropdown").value;

                var selectedQuantity =
                    Number(box.querySelector(".product-quantity").value);

                if (selectedQuantity < 1 ||
                    !Number.isInteger(selectedQuantity)) {

                    alert("Please enter a valid quantity.");
                    return;
                }

                addToCart(selectedId, selectedQuantity);

            });

            // Put everything inside shopping box
            shoppingBox.appendChild(dropdown);
            shoppingBox.appendChild(separator);
            shoppingBox.appendChild(quantity);
            shoppingBox.appendChild(addButton);

            section.appendChild(shoppingBox);
        }
    }
}

// ADD PRODUCTS TO CART

function addToCart(productId, selectedQuantity) {

    var foundProduct = null;

    // Find selected product
    for (var i = 0; i < products.length; i++) {

        if (products[i].id === productId) {
            foundProduct = products[i];
            break;
        }
    }

    if (foundProduct === null) {
        return;
    }

    var alreadyInCart = false;

    // Check if product is already in cart
    for (var j = 0; j < cart.length; j++) {

        if (cart[j].id === productId) {

            cart[j].quantity += selectedQuantity;
            alreadyInCart = true;
            break;
        }
    }

    // Add new product if it is not already there
    if (alreadyInCart === false) {

        var newItem = {
            id: foundProduct.id,
            name: foundProduct.name,
            price: foundProduct.price,
            quantity: selectedQuantity
        };

        cart.push(newItem);
    }

    updateCart();
}

// CREATE SHOPPING CART PANEL

function createCartPanel() {

    var cartButton = document.createElement("button");

    cartButton.id = "cart-button";
    cartButton.textContent = "🛒 Cart (0)";
    cartButton.type = "button";

    cartButton.style.position = "fixed";
    cartButton.style.top = "15px";
    cartButton.style.right = "20px";
    cartButton.style.zIndex = "1000";

    document.body.appendChild(cartButton);

    var cartPanel = document.createElement("div");

    cartPanel.id = "cart-panel";

    cartPanel.style.display = "none";
    cartPanel.style.position = "fixed";
    cartPanel.style.top = "0";
    cartPanel.style.right = "0";
    cartPanel.style.width = "320px";
    cartPanel.style.maxWidth = "90%";
    cartPanel.style.height = "100%";
    cartPanel.style.backgroundColor = "white";
    cartPanel.style.color = "black";
    cartPanel.style.padding = "20px";
    cartPanel.style.boxSizing = "border-box";
    cartPanel.style.overflowY = "auto";
    cartPanel.style.zIndex = "1001";

    cartPanel.innerHTML = `
        <button type="button" id="close-cart">Close X</button>

        <h2>Your Shopping Cart</h2>

        <div id="cart-items"></div>

        <hr>

        <p>Item Quantity: <span id="item-count">0</span></p>

        <h3>Total: $<span id="cart-total">0.00</span></h3>

        <button type="button" id="checkout-button">
            Checkout
        </button>
    `;

    document.body.appendChild(cartPanel);

    // Open cart
    cartButton.addEventListener("click", function() {
        cartPanel.style.display = "block";
    });

    // Close cart
    document.getElementById("close-cart")
        .addEventListener("click", function() {
            cartPanel.style.display = "none";
        });

    // Go to contact page
    document.getElementById("checkout-button")
        .addEventListener("click", function() {

            if (cart.length > 0) {
                window.location.href = "contact.html";
            } else {
                alert("Please add something to your cart first!");
            }
        });
}

// UPDATE SHOPPING CART

function updateCart() {

    var cartItems = document.getElementById("cart-items");
    var cartButton = document.getElementById("cart-button");

    var total = 0;
    var quantity = 0;

    // Count all items in the cart
    for (var i = 0; i < cart.length; i++) {
        quantity += cart[i].quantity;
    }

    // Update cart button
    if (cartButton !== null) {
        cartButton.textContent = "🛒 Cart (" + quantity + ")";
    }

    if (cartItems === null) {
        updateOrderSummary();
        return;
    }

    cartItems.innerHTML = "";

    // Display each product
    for (var i = 0; i < cart.length; i++) {

        var item = cart[i];

        var itemTotal = item.price * item.quantity;

        total += itemTotal;

        var productDiv = document.createElement("div");

        productDiv.style.borderBottom = "1px solid gray";
        productDiv.style.padding = "10px";

        productDiv.innerHTML = `
            <strong>${item.name}</strong>
            <p>Price: $${item.price.toFixed(2)}</p>
            <p>Subtotal: $${itemTotal.toFixed(2)}</p>
        `;

        var minusButton = document.createElement("button");
        minusButton.textContent = "-";
        minusButton.type = "button";
        minusButton.dataset.id = item.id;

        minusButton.addEventListener("click", function() {
            changeQuantity(this.dataset.id, -1);
        });

        var quantityText = document.createElement("span");
        quantityText.textContent = " " + item.quantity + " ";

        var plusButton = document.createElement("button");
        plusButton.textContent = "+";
        plusButton.type = "button";
        plusButton.dataset.id = item.id;

        plusButton.addEventListener("click", function() {
            changeQuantity(this.dataset.id, 1);
        });

        var removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.type = "button";
        removeButton.dataset.id = item.id;

        removeButton.addEventListener("click", function() {
            removeFromCart(this.dataset.id);
        });

        productDiv.appendChild(minusButton);
        productDiv.appendChild(quantityText);
        productDiv.appendChild(plusButton);
        productDiv.appendChild(removeButton);

        cartItems.appendChild(productDiv);
    }

    document.getElementById("item-count").textContent = quantity;

    document.getElementById("cart-total").textContent =
        total.toFixed(2);

    saveCart();

    updateOrderSummary();
}

// CHANGE PRODUCT QUANTITY

function changeQuantity(productId, amount) {

    for (var i = 0; i < cart.length; i++) {

        if (cart[i].id === productId) {

            cart[i].quantity = cart[i].quantity + amount;

            if (cart[i].quantity <= 0) {
                cart.splice(i, 1);
            }

            break;
        }
    }

    updateCart();
}

// Remove product completely
function removeFromCart(productId) {

    for (var i = 0; i < cart.length; i++) {

        if (cart[i].id === productId) {
            cart.splice(i, 1);
            break;
        }
    }

    updateCart();
}

// CONTACT PAGE ORDER SUMMARY
function updateOrderSummary() {

    var orderField = document.getElementById("order");

    if (orderField === null) {
        return;
    }

    orderField.readOnly = true;

    var summary = document.getElementById("order-summary");

    if (summary === null) {
        summary = document.createElement("div");
        summary.id = "order-summary";
        orderField.closest("fieldset").appendChild(summary);
    }

    summary.innerHTML = "<h3>Your Order Summary</h3>";

    var total = 0;
    var orderText = "";

    for (var i = 0; i < cart.length; i++) {

        var item = cart[i];
        var itemTotal = item.price * item.quantity;

        total += itemTotal;

        var line = document.createElement("div");
        line.className = "order-item";

        // Product name
        var name = document.createElement("p");
        name.className = "item-name";
        name.textContent = item.name;

        // Product price
        var price = document.createElement("p");
        price.className = "item-price";
        price.textContent = "$" + item.price.toFixed(2);

        // Quantity controls
        var controls = document.createElement("div");
        controls.className = "product-controls";

        var minusButton = document.createElement("button");
        minusButton.type = "button";
        minusButton.textContent = "-";

        minusButton.onclick = function(id) {
            return function() {
                changeQuantity(id, -1);
            };
        }(item.id);

        var quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        var plusButton = document.createElement("button");
        plusButton.type = "button";
        plusButton.textContent = "+";

        plusButton.onclick = function(id) {
            return function() {
                changeQuantity(id, 1);
            };
        }(item.id);

        var removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.textContent = "Remove";

        removeButton.onclick = function(id) {
            return function() {
                removeFromCart(id);
            };
        }(item.id);

        controls.appendChild(minusButton);
        controls.appendChild(quantity);
        controls.appendChild(plusButton);
        controls.appendChild(removeButton);

        // Subtotal
        var subtotal = document.createElement("p");
        subtotal.className = "item-subtotal";
        subtotal.textContent = "$" + itemTotal.toFixed(2);

        // Add everything to the row
        line.appendChild(name);
        line.appendChild(price);
        line.appendChild(controls);
        line.appendChild(subtotal);

        summary.appendChild(line);

        orderText += item.name + " x " + item.quantity + ", ";
    }

    // Order total
    var totalText = document.createElement("h3");
    totalText.textContent = "Order Total: $" + total.toFixed(2);

    summary.appendChild(totalText);

    orderField.value = orderText.replace(/, $/, "");
}

// SAVE CUSTOMER INFORMATION

function saveCustomerInformation() {

    var allergies = [];
    var selected = document.querySelectorAll('input[name="allergy"]:checked');

    for (var i = 0; i < selected.length; i++) {
        allergies.push(selected[i].value);
    }

    var customer = {
        name: document.getElementById("full_name").value,
        phone: document.getElementById("phone_number").value,
        cardName: document.getElementById("card_name").value,
        demoCard: document.getElementById("card_number").value === "4242 4242 4242 4242",
        allergies: allergies,
        otherAllergy: document.getElementById("other_allergy_text").value
    };

    localStorage.setItem("bakeryCustomer", JSON.stringify(customer));
}

// Load saved customer information

function loadCustomerInformation() {

    var nameField = document.getElementById("full_name");

    if (nameField === null) {
        return;
    }

    var customer = JSON.parse(localStorage.getItem("bakeryCustomer") || "{}");
    var checkout = JSON.parse(localStorage.getItem("bakeryCheckout") || "{}");

    // Transfer previously saved checkout information
    if (customer.allergies === undefined) {

        customer.cardName = checkout.cardName;
        customer.demoCard = checkout.demoCard;
        customer.allergies = checkout.allergies;
        customer.otherAllergy = checkout.otherAllergy;
    }

    nameField.value = customer.name || "";
    document.getElementById("phone_number").value = customer.phone || "";
    document.getElementById("card_name").value = customer.cardName || "";
    document.getElementById("other_allergy_text").value = customer.otherAllergy || "";

    // Restore fictional payment information
    if (customer.demoCard === true) {

        document.getElementById("card_number").value = "4242 4242 4242 4242";
        document.getElementById("card_expiration").value =
            "12/" + String(new Date().getFullYear() + 3).slice(-2);
        document.getElementById("card_cvv").value = "123";
    }

    // Restore allergy selections
    var allergies = document.querySelectorAll('input[name="allergy"]');

    allergies.forEach(function(checkbox) {
        checkbox.checked = (customer.allergies || []).includes(checkbox.value);
    });

    updateAllergySelection();

    saveCustomerInformation();
    localStorage.removeItem("bakeryCheckout");
}

// UPDATE ALLERGY SELECTION

function updateAllergySelection() {

    var count = document.querySelectorAll('input[name="allergy"]:checked').length;
    var other = document.getElementById("other_allergy").checked;
    var otherText = document.getElementById("other_allergy_text");

    document.getElementById("allergy-summary").textContent =
        count === 0 ? "Select allergies" : count + " selected";

    document.getElementById("other-allergy-container").hidden = !other;

    otherText.required = other;

    if (!other) {
        otherText.value = "";
    }
}

// FORM VALIDATION

function validateFullName(name) {

    var nameParts = name.trim().split(/\s+/);
    var namePattern = /^[A-Za-zÀ-ÿ]+(?:[-'][A-Za-zÀ-ÿ]+)*$/;

    if (nameParts.length < 2) {
        return false;
    }

    for (var i = 0; i < nameParts.length; i++) {

        if (!namePattern.test(nameParts[i])) {
            return false;
        }
    }

    return true;
}

function setupFormValidation() {

    var orderField = document.getElementById("order");

    if (orderField === null) {
        return;
    }

    var form = orderField.closest("form");
    var nameField = document.getElementById("full_name");
    var phoneField = document.getElementById("phone_number");
    var cardName = document.getElementById("card_name");
    var cardNumber = document.getElementById("card_number");
    var expiration = document.getElementById("card_expiration");
    var cvv = document.getElementById("card_cvv");
    var otherCheckbox = document.getElementById("other_allergy");
    var otherText = document.getElementById("other_allergy_text");
    var submitButton = form.querySelector("button[type='submit']");

    form.noValidate = true;

    // Format and save customer information
    form.addEventListener("input", function(event) {

        var field = event.target;

        if (field === cardName) {

            field.value = field.value.replace(/[^A-Za-zÀ-ÿ\s'-]/g, "");

        } else if (field === cardNumber) {

            field.value = field.value.replace(/\D/g, "").slice(0, 16)
                .replace(/(.{4})/g, "$1 ").trim();

        } else if (field === expiration) {

            var digits = field.value.replace(/\D/g, "").slice(0, 4);

            field.value = digits.length > 2
                ? digits.slice(0, 2) + "/" + digits.slice(2)
                : digits;

        } else if (field === cvv) {

            field.value = field.value.replace(/\D/g, "").slice(0, 3);
        }

        if (field.name === "allergy") {
            updateAllergySelection();
        }

        saveCustomerInformation();
    });

    // Validate order information
    form.addEventListener("submit", function(event) {

        event.preventDefault();

        form.querySelectorAll(".form-error").forEach(function(error) {
            error.remove();
        });

        var valid = true;

        // Check full name
        if (!validateFullName(nameField.value)) {

            showError(nameField, "Please enter your first and last name.");
            valid = false;
        }

        // Check phone number
        if (phoneField.value.replace(/\D/g, "").length !== 10) {

            showError(phoneField, "Please enter a valid 10-digit phone number.");
            valid = false;
        }

        // Check cardholder name
        if (!validateFullName(cardName.value)) {

            showError(cardName, "Please enter the full name on the card.");
            valid = false;
        }

        // Check card number
        if (!/^\d{16}$/.test(cardNumber.value.replace(/\s/g, ""))) {

            showError(cardNumber, "Please enter a valid 16-digit card number.");
            valid = false;
        }

        // Check expiration date
        if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiration.value)) {

            showError(expiration, "Please enter a valid expiration date.");
            valid = false;

        } else {

            var parts = expiration.value.split("/");
            var today = new Date();

            var monthsAhead =
                (2000 + Number(parts[1]) - today.getFullYear()) * 12
                + Number(parts[0]) - today.getMonth() - 1;

            if (monthsAhead < 0) {

                showError(expiration, "This card has expired.");
                valid = false;

            } else if (monthsAhead > 120) {

                showError(expiration, "Expiration cannot exceed 10 years.");
                valid = false;
            }
        }

        // Check CVV
        if (!/^\d{3}$/.test(cvv.value)) {

            showError(cvv, "Please enter a valid 3-digit CVV.");
            valid = false;
        }

        // Check other allergies
        if (otherCheckbox.checked && otherText.value.trim() === "") {

            showError(otherText, "Please specify your other allergies.");
            valid = false;
        }

        // Check cart
        if (cart.length === 0) {

            showError(submitButton, "Your cart is empty.");
            valid = false;
        }

        // Stop submission if information is invalid
        if (valid === false) {
            return;
        }

        // Clear payment information
        cardName.value = "";
        cardNumber.value = "";
        expiration.value = "";
        cvv.value = "";

        // Save remaining customer information
        saveCustomerInformation();

        // Clear cart after successful order
        cart = [];

        updateCart();

        // Display confirmation
        var confirmation = document.createElement("h3");

        confirmation.textContent = "Thank you for your order!";
        confirmation.style.color = "green";

        form.insertAdjacentElement("afterend", confirmation);

        // Prevent duplicate submission
        submitButton.disabled = true;
    });
}

// Display validation errors

function showError(field, message) {

    var error = document.createElement("small");

    error.className = "form-error";
    error.textContent = message;
    error.style.color = "red";
    error.style.display = "block";

    field.insertAdjacentElement("afterend", error);
}

// START THE WEBSITE

document.addEventListener("DOMContentLoaded", function() {

    loadCart();

    createProductDropdowns();

    createCartPanel();

    loadCustomerInformation();

    setupFormValidation();

    updateCart();

});