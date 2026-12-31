const calc = document.getElementById("calc");

if (calc) {
    calc.addEventListener("click", function () {

        const priceInput = document.getElementById("price").value;
        const monthsInput = document.getElementById("months").value;
        const serversInput = document.getElementById("servers").value;

        console.log("Before Conversion:");
        console.log("Price:", typeof priceInput);
        console.log("Months:", typeof monthsInput);
        console.log("Servers:", typeof serversInput);

        const price = Number(priceInput);
        const months = Number(monthsInput);
        const serverCount = Number(serversInput);

        console.log("After Conversion:");
        console.log("Price:", typeof price);
        console.log("Months:", typeof months);
        console.log("Servers:", typeof serverCount);

        if (
            priceInput === "" ||
            monthsInput === "" ||
            serversInput === "" ||
            !Number.isFinite(price) ||
            !Number.isFinite(months) ||
            !Number.isFinite(serverCount) ||
            price < 0 ||
            months <= 0 ||
            serverCount <= 0
        ) {
            document.getElementById("total").textContent =
                "Please enter valid values.";
            return;
        }

        const subtotal = price * months * serverCount;
        const gst = subtotal * 0.18;
        const grandTotal = subtotal + gst;

        document.getElementById("total").innerHTML =
            "Subtotal: ₹" + subtotal.toFixed(2) + "<br>" +
            "18% GST: ₹" + gst.toFixed(2) + "<br>" +
            "<strong>Grand Total: ₹" +
            grandTotal.toFixed(2) + "</strong>";
    });
}


const starterPrice = 299;
const businessPrice = 499;
const proPrice = 899;

function monthlyTotal(price, months) {
    return price * months;
}

function yearlyTotal(price, discountPercent = 20) {

    const total = price * 12;
    const discount = total * discountPercent / 100;

    return total - discount;
}

function formatRupees(amount) {

    return "₹" + amount.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function comparePlans() {

    const plans = [
        { name: "Starter Plan", price: starterPrice },
        { name: "Business Plan", price: businessPrice },
        { name: "Pro Plan", price: proPrice }
    ];

    let output = "";

    plans.forEach(function (plan) {

        const monthly = monthlyTotal(plan.price, 1);
        const yearly = yearlyTotal(plan.price);

        output += `
            <div class="comparison-card">
                <h3>${plan.name}</h3>
                <p>Monthly: ${formatRupees(monthly)}</p>
                <p>Yearly: ${formatRupees(yearly)}</p>
                <p class="discount">20% Yearly Discount</p>
            </div>
        `;
    });

    const comparisonOutput =
        document.getElementById("comparison-output");

    if (comparisonOutput) {
        comparisonOutput.innerHTML = output;
    }

    console.log("Hosting Plan Comparison");
    console.log(output);
}

comparePlans();

function selectPlan(planName, price) {

    const priceInput = document.getElementById("price");

    if (priceInput) {
        priceInput.value = price;
    }

    console.log("Selected Plan:", planName);
    console.log("Monthly Price:", price);

    alert(planName + " Plan selected!");
}



const servers = [

    {
        name: "Server 1",
        city: "Chennai",
        status: "Online",
        load: 45
    },

    {
        name: "Server 2",
        city: "Coimbatore",
        status: "Down",
        load: 0
    },

    {
        name: "Server 3",
        city: "Bangalore",
        status: "Online",
        load: 70
    },

    {
        name: "Server 4",
        city: "Salem",
        status: "Down",
        load: 0
    },

    {
        name: "Server 5",
        city: "Tiruchengode",
        status: "Online",
        load: 30
    }

];



const serverOutput = document.getElementById("server-output");

let downCount = 0;
let onlineCount = 0;

servers.forEach(function (server, index) {


    if (server.status === "Down") {
        downCount++;
    } else {
        onlineCount++;
    }


    if (serverOutput) {

        serverOutput.innerHTML += `
            <div class="server-box"
                 onclick="showServerDetails(${index})">

                <h3>${server.name}</h3>

                <p>City: ${server.city}</p>

                <p>Status:
                    <span class="${server.status.toLowerCase()}">
                        ${server.status}
                    </span>
                </p>

                <p>Server Load: ${server.load}%</p>

                <p>Click to view details 👆</p>

            </div>
        `;
    }


    console.log(
        server.name +
        " | City: " + server.city +
        " | Status: " + server.status +
        " | Load: " + server.load + "%"
    );

});



if (document.getElementById("total-servers")) {
    document.getElementById("total-servers").textContent =
        servers.length;
}

if (document.getElementById("online-servers")) {
    document.getElementById("online-servers").textContent =
        onlineCount;
}

if (document.getElementById("down-servers")) {
    document.getElementById("down-servers").textContent =
        downCount;
}

console.log("Total Servers:", servers.length);
console.log("Online Servers:", onlineCount);
console.log("Down Servers:", downCount);



const clientJson = `{
    "name": "Ragavi",
    "plan": "Business",
    "domains": [
        "ragavi.com",
        "wsplhosting.com",
        "myportfolio.in"
    ],
    "contact": {
        "phone": "9876543210",
        "email": "ragavi@example.com"
    }
}`;


const client = JSON.parse(clientJson);

console.log("Client Name:", client.name);

console.log(
    "First Domain:",
    client.domains?.[0] ?? "Not available"
);

console.log(
    "Contact Phone:",
    client.contact?.phone ?? "Not available"
);



const clientOutput = document.getElementById("client-output");

if (clientOutput) {

    clientOutput.innerHTML = `

        <div class="client-box"
             onclick="showClientDetails()">

            <h3>${client.name}</h3>

            <p>Hosting Plan: ${client.plan}</p>

            <p>Click to view client profile 👆</p>

        </div>

    `;
}
function showServerDetails(index) {

    const server = servers[index];

    if (!server) return;

    document.getElementById("popup-title").textContent =
        server.name + " Details";

    document.getElementById("popup-details").innerHTML = `

        <p><strong>Server Name:</strong> ${server.name}</p>

        <p><strong>City:</strong> ${server.city}</p>

        <p><strong>Status:</strong> ${server.status}</p>

        <p><strong>Server Load:</strong> ${server.load}%</p>

    `;

    document.getElementById("details-popup").style.display = "flex";
}

function showClientDetails() {

    document.getElementById("popup-title").textContent =
        "Client Profile Details";

    document.getElementById("popup-details").innerHTML = `

        <p><strong>Client Name:</strong> ${client.name}</p>

        <p><strong>Hosting Plan:</strong> ${client.plan}</p>

        <p><strong>Domains:</strong>
            ${client.domains.join(", ")}
        </p>

        <p><strong>Phone:</strong>
            ${client.contact?.phone ?? "Not available"}
        </p>

        <p><strong>Email:</strong>
            ${client.contact?.email ?? "Not available"}
        </p>

    `;

    document.getElementById("details-popup").style.display = "flex";
}



function closePopup() {

    document.getElementById("details-popup").style.display =
        "none";

}



const monthlyBtn = document.querySelector("#monthly-btn");
const yearlyBtn = document.querySelector("#yearly-btn");

const starterPriceElement = document.querySelector("#starter-price");
const businessPriceElement = document.querySelector("#business-price");
const proPriceElement = document.querySelector("#pro-price");

let currentBilling = "monthly";

function updateBilling(type) {

    currentBilling = type;

    if (type === "monthly") {

        starterPriceElement.textContent = "₹299/month";
        businessPriceElement.textContent = "₹499/month";
        proPriceElement.textContent = "₹899/month";

        monthlyBtn.classList.add("active");
        yearlyBtn.classList.remove("active");

    } else {

        starterPriceElement.textContent = "₹2990/year";
        businessPriceElement.textContent = "₹4990/year";
        proPriceElement.textContent = "₹8990/year";

        yearlyBtn.classList.add("active");
        monthlyBtn.classList.remove("active");
    }
}

if (
    monthlyBtn &&
    yearlyBtn &&
    starterPriceElement &&
    businessPriceElement &&
    proPriceElement
) {

    monthlyBtn.addEventListener("click", function () {
        updateBilling("monthly");
    });

    yearlyBtn.addEventListener("click", function () {
        updateBilling("yearly");
    });
}


function selectPlan(planName, price) {

    const priceInput = document.getElementById("price");

    let selectedPrice = price;

    if (currentBilling === "yearly") {
        selectedPrice = price * 10;
    }

    if (priceInput) {
        priceInput.value = selectedPrice;
    }

    console.log("Selected Plan:", planName);
    console.log("Billing:", currentBilling);
    console.log("Selected Price:", selectedPrice);

    alert(
        planName + " Plan selected!\n" +
        "Billing: " + currentBilling + "\n" +
        "Price: ₹" + selectedPrice
    );
}


const promoInput = document.getElementById("promo-code");
const applyPromoBtn = document.getElementById("apply-promo");
const promoMessage = document.getElementById("promo-message");

let selectedPlan = "";
let selectedPlanPrice = 0;
let promoApplied = false;

function selectPlan(planName, price) {

    selectedPlan = planName;
    selectedPlanPrice = price;

    const priceInput = document.getElementById("price");

    let finalPrice = price;

    if (currentBilling === "yearly") {
        finalPrice = price * 10;
    }

    if (priceInput) {
        priceInput.value = finalPrice;
    }

    promoApplied = false;

    if (promoMessage) {
        promoMessage.textContent = "";
    }

    console.log("Selected Plan:", selectedPlan);
    console.log("Billing:", currentBilling);
    console.log("Price:", finalPrice);

    alert(planName + " Plan selected!");
}

if (applyPromoBtn) {

    applyPromoBtn.addEventListener("click", function () {

        const enteredCode = promoInput.value.trim().toUpperCase();

        promoApplied = false;

        if (enteredCode === "") {
            promoMessage.textContent = "Please enter a promo code.";
            promoMessage.style.color = "red";
            return;
        }

        if (enteredCode !== "WSPL10") {
            promoMessage.textContent = "Invalid promo code. Please try again.";
            promoMessage.style.color = "red";
            return;
        }

        if (currentBilling !== "yearly") {
            promoMessage.textContent =
                "WSPL10 is valid only for yearly billing.";
            promoMessage.style.color = "red";
            return;
        }

        if (selectedPlan !== "Business" && selectedPlan !== "Pro") {
            promoMessage.textContent =
                "WSPL10 is valid only for Business or Pro yearly plans.";
            promoMessage.style.color = "red";
            return;
        }

        const yearlyPrice = selectedPlanPrice * 10;
        const discount = yearlyPrice * 0.10;
        const finalPrice = yearlyPrice - discount;

        promoApplied = true;

        promoMessage.textContent =
            "Success! 10% discount applied. Final Price: ₹" +
            finalPrice.toFixed(2);

        promoMessage.style.color = "green";

        const priceInput = document.getElementById("price");

        if (priceInput) {
            priceInput.value = finalPrice;
        }

        console.log("Promo Code: WSPL10");
        console.log("Discount: ₹" + discount);
        console.log("Final Price: ₹" + finalPrice);

    });
}

 // Contact Sales Form Validation

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    const fields = [
        {
            id: "name",
            errorId: "name-error"
        },
        {
            id: "company",
            errorId: "company-error"
        },
        {
            id: "email",
            errorId: "email-error"
        },
        {
            id: "phone",
            errorId: "phone-error"
        },
        {
            id: "plan",
            errorId: "plan-error"
        },
        {
            id: "message",
            errorId: "message-error"
        }
    ];

    const status = document.getElementById("status");

    // Validate one field
    function validateField(field) {

        const input = document.getElementById(field.id);
        const error = document.getElementById(field.errorId);

        const value = input.value.trim();

        let errorMessage = "";

        if (value === "") {

            errorMessage = "This field is required";

        } else if (
            field.id === "email" &&
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        ) {

            errorMessage = "Please enter a valid email address";

        } else if (
            field.id === "phone" &&
            !/^\d{10}$/.test(value)
        ) {

            errorMessage = "Please enter a valid 10-digit phone number";

        }

        error.textContent = errorMessage;

        if (errorMessage !== "") {
            input.classList.add("invalid");
            return false;
        } else {
            input.classList.remove("invalid");
            return true;
        }
    }

    // Validate fields while typing
    fields.forEach(function (field) {

        const input = document.getElementById(field.id);

        input.addEventListener("input", function () {

            validateField(field);
            status.textContent = "";

        });

        // Also validate when a select option changes
        if (input.tagName === "SELECT") {

            input.addEventListener("change", function () {

                validateField(field);
                status.textContent = "";

            });

        }

    });

    // Validate before submitting
    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let isValid = true;

        fields.forEach(function (field) {

            if (!validateField(field)) {
                isValid = false;
            }

        });

        if (!isValid) {

            status.textContent = "";
            return;

        }

        status.textContent =
            "Thank you! Your sales enquiry has been submitted successfully.";

        status.style.color = "green";

    });

}

