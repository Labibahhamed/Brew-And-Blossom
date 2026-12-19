// Function to calculate the total order price

function calculateOrder() {

    // Get the selected item's price
    const drinkPrice = Number(
        document.getElementById("drink").value
    );

    // Get the quantity entered by the user
    const quantity = Number(
        document.getElementById("quantity").value
    );

    // Get the result paragraph
    const result = document.getElementById("result");

    // Check if quantity is valid
    if (
        quantity < 1 ||
        quantity > 20 ||
        !Number.isInteger(quantity)
    ) {

        result.textContent =
            "Please enter a whole-number quantity from 1 to 20.";

        return;
    }

    // Calculate total price
    const total = drinkPrice * quantity;

    // Display the final amount
    result.textContent =
        "Your estimated total is Rs. " +
        total.toLocaleString("en-PK") + ".";

}