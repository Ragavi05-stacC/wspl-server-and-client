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
