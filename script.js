// ORDER BUTTON FUNCTION
document.querySelectorAll(".order-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        const itemName = button.dataset.item;

        alert(
            "Thank you for choosing " +
            itemName +
            "! Please contact the shop to complete your order."
        );

    });

});