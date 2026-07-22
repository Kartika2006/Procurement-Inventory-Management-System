// ==========================================
// Inventory Module
// ==========================================

// Materials
let materials =
JSON.parse(localStorage.getItem("materials")) || [];

// Table Body
const tbody =
document.querySelector("#inventoryTable tbody");

// ==========================================
// Display Inventory
// ==========================================

function displayInventory(){

    tbody.innerHTML="";

    let totalStock=0;

    let totalValue=0;

    let lowStock=0;

    materials.forEach(material=>{

        const stock=
        Number(material.stock);

        const price=
        Number(material.price);

        const value=
        stock * price;

        totalStock += stock;

        totalValue += value;

        let status="";

        let statusClass="";

        if(stock==0){

            status="Out of Stock";

            statusClass="out-stock";

        }

        else if(stock<=10){

            status="Low Stock";

            statusClass="low-stock";

            lowStock++;

        }

        else{

            status="In Stock";

            statusClass="in-stock";

        }

        tbody.innerHTML += `

        <tr>

            <td>${material.id}</td>

            <td>${material.name}</td>

            <td>${material.category}</td>

            <td>${stock}</td>

            <td>Nos</td>

            <td>₹${price}</td>

            <td>₹${value}</td>

            <td>

                <span class="${statusClass}">

                    ${status}

                </span>

            </td>

        </tr>

        `;

    });

    document.getElementById("totalItems").innerText =
    materials.length;

    document.getElementById("totalStock").innerText =
    totalStock;

    document.getElementById("inventoryValue").innerText =
    "₹"+totalValue.toLocaleString("en-IN");

    document.getElementById("lowStock").innerText =
    lowStock;

}

displayInventory();
// ==========================================
// Search Inventory
// ==========================================

function searchInventory(){

    const search =
    document.getElementById("search")
    .value
    .toLowerCase();

    const rows =
    document.querySelectorAll("#inventoryTable tbody tr");

    rows.forEach(row=>{

        row.style.display =

        row.innerText.toLowerCase().includes(search)

        ?

        ""

        :

        "none";

    });

}

// ==========================================
// Refresh Inventory
// ==========================================

function refreshInventory(){

    materials =
    JSON.parse(localStorage.getItem("materials")) || [];

    displayInventory();

}

// ==========================================
// Auto Refresh
// ==========================================

setInterval(function(){

    refreshInventory();

},1000);

// ==========================================
// Listen Local Storage Changes
// ==========================================

window.addEventListener("storage",function(){

    refreshInventory();

});

// ==========================================
// Initial Load
// ==========================================

displayInventory();