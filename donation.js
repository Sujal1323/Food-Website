const amountInput = document.getElementById("amount");

function increaseAmount() {
    let amount = Number(amountInput.value);

    amount += 10;

    amountInput.value = amount;

    checkAmount();
}

function decreaseAmount() {
    let amount = Number(amountInput.value);

    amount -= 10;

    if (amount < 0) {
        amount = 0;
    }

    amountInput.value = amount;

    checkAmount();
}

function checkAmount() {
    const amount = Number(amountInput.value);
    const message = document.getElementById("message");

    if (amount < 10) {
        message.textContent = "Minimum donation is Rs. 10.";
        message.style.color = "red";
    } else {
        message.textContent = "";
    }
}

function donate() {

    const amount = Number(amountInput.value);
    const name = document.getElementById("name").value;
    const payment = document.querySelector(
        'input[name="payment"]:checked'
    );

    const message = document.getElementById("message");

    if (amount < 10) {
        message.textContent = "Donation must be at least Rs. 10.";
        message.style.color = "red";
        return;
    }

    if (!name) {
        message.textContent = "Please enter your name.";
        message.style.color = "red";
        return;
    }

    if (!payment) {
        message.textContent = "Please select a payment method.";
        message.style.color = "red";
        return;
    }

    message.textContent =
        `Thank you, ${name}! For your donation of Rs. ${amount} via ${payment.value}.`;

    message.style.color = "green";
}