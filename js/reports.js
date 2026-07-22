// ==========================================
// Reports Module - Part 1
// ==========================================

// Local Storage Data

let materials =
JSON.parse(localStorage.getItem("materials")) || [];

let vendors =
JSON.parse(localStorage.getItem("vendors")) || [];

let purchaseOrders =
JSON.parse(localStorage.getItem("purchaseOrders")) || [];

let payments =
JSON.parse(localStorage.getItem("payments")) || [];

// ==========================================
// Dashboard Cards
// ==========================================

function loadCards(){

    document.getElementById("totalMaterials").innerText =
    materials.length;

    document.getElementById("totalVendors").innerText =
    vendors.length;

    document.getElementById("totalPO").innerText =
    purchaseOrders.length;

    let inventoryValue = 0;

    materials.forEach(material=>{

        inventoryValue +=

        Number(material.stock) *

        Number(material.price);

    });

    document.getElementById("inventoryValue").innerText =

    "₹" +

    inventoryValue.toLocaleString("en-IN");

}

// ==========================================
// Recent Purchase Orders
// ==========================================

function loadPurchaseOrders(){

    const tbody =

    document.querySelector("#poTable tbody");

    tbody.innerHTML = "";

    purchaseOrders
    .slice(-5)
    .reverse()
    .forEach(po=>{

        tbody.innerHTML += `

        <tr>

            <td>${po.poNumber}</td>

            <td>${po.vendor}</td>

            <td>${po.material}</td>

            <td>${po.quantity}</td>

            <td>

                <span class="approved">

                ${po.status}

                </span>

            </td>

        </tr>

        `;

    });

}

// ==========================================
// Low Stock Materials
// ==========================================

function loadLowStock(){

    const tbody =

    document.querySelector("#lowStockTable tbody");

    tbody.innerHTML="";

    materials.forEach(material=>{

        if(Number(material.stock)<=10){

            tbody.innerHTML += `

            <tr>

                <td>${material.id}</td>

                <td>${material.name}</td>

                <td>${material.category}</td>

                <td>${material.stock}</td>

                <td>

                    <span class="low-stock">

                    Low Stock

                    </span>

                </td>

            </tr>

            `;

        }

    });

}
// ==========================================
// Recent Payments
// ==========================================

function loadPayments(){

    const tbody =
    document.querySelector("#paymentTable tbody");

    tbody.innerHTML = "";

    payments
    .slice(-5)
    .reverse()
    .forEach(payment=>{

        tbody.innerHTML += `

        <tr>

            <td>${payment.paymentNumber}</td>

            <td>${payment.invoiceNumber}</td>

            <td>${payment.vendor}</td>

            <td>₹${Number(payment.amount).toLocaleString("en-IN")}</td>

            <td>${payment.paymentMethod}</td>

            <td>

                <span class="paid">

                    ${payment.status}

                </span>

            </td>

        </tr>

        `;

    });

}

// ==========================================
// Search Report
// ==========================================

function searchReport(){

    const search =
    document.getElementById("search")
    .value
    .toLowerCase();

    const tables = document.querySelectorAll("tbody");

    tables.forEach(tbody=>{

        const rows = tbody.querySelectorAll("tr");

        rows.forEach(row=>{

            row.style.display =

            row.innerText.toLowerCase().includes(search)

            ?

            ""

            :

            "none";

        });

    });

}

// ==========================================
// Refresh Reports
// ==========================================

function refreshReports(){

    materials =
    JSON.parse(localStorage.getItem("materials")) || [];

    vendors =
    JSON.parse(localStorage.getItem("vendors")) || [];

    purchaseOrders =
    JSON.parse(localStorage.getItem("purchaseOrders")) || [];

    payments =
    JSON.parse(localStorage.getItem("payments")) || [];

    loadCards();

    loadPurchaseOrders();

    loadLowStock();

    loadPayments();

}

// ==========================================
// Auto Refresh
// ==========================================

setInterval(function(){

    refreshReports();

},1000);

// ==========================================
// Storage Listener
// ==========================================

window.addEventListener("storage",function(){

    refreshReports();

});

// ==========================================
// Initial Load
// ==========================================

loadCards();

loadPurchaseOrders();

loadLowStock();

loadPayments();