// ===============================
// Dashboard Data
// ===============================

// Materials
const materials = JSON.parse(localStorage.getItem("materials")) || [];

// Vendors
const vendors = JSON.parse(localStorage.getItem("vendors")) || [];

// Purchase Orders (Future)
const purchaseOrders = JSON.parse(localStorage.getItem("purchaseOrders")) || [];

// ===============================
// Greeting
// ===============================

const greeting = document.getElementById("greeting");
const todayDate = document.getElementById("todayDate");

const today = new Date();

const hour = today.getHours();

if (hour < 12) {
    greeting.innerHTML = "Good Morning 🌅";
}
else if (hour < 17) {
    greeting.innerHTML = "Good Afternoon ☀️";
}
else if (hour < 21) {
    greeting.innerHTML = "Good Evening 🌇";
}
else {
    greeting.innerHTML = "Good Night 🌙";
}

todayDate.innerHTML = today.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
});

// ===============================
// Dashboard Cards
// ===============================

// Materials

document.getElementById("materialCount").innerHTML = materials.length;

// Vendors

document.getElementById("vendorCount").innerHTML = vendors.length;

// Purchase Orders

document.getElementById("poCount").innerHTML = purchaseOrders.length;

// Inventory Value

let inventoryValue = 0;

materials.forEach(material => {

    inventoryValue += Number(material.price) * Number(material.stock);

});

document.getElementById("inventoryValue").innerHTML =
"₹" + inventoryValue.toLocaleString("en-IN");
// ===============================
// Recent Purchase Orders
// ===============================

const recentPOTable = document.getElementById("recentPOTable");

recentPOTable.innerHTML = "";

if (purchaseOrders.length === 0) {

    recentPOTable.innerHTML = `
    <tr>
        <td colspan="4">No Purchase Orders Found</td>
    </tr>
    `;

} else {

    purchaseOrders.slice(-5).reverse().forEach(po => {

        recentPOTable.innerHTML += `
        <tr>
            <td>${po.poNumber}</td>
            <td>${po.vendor}</td>
            <td>${po.material}</td>
            <td>
                <span class="${po.status.toLowerCase()}">
                    ${po.status}
                </span>
            </td>
        </tr>
        `;

    });

}

// ===============================
// Recent Activity
// ===============================

const activityList = document.getElementById("activityList");

activityList.innerHTML = "";

activityList.innerHTML += `
<li>🔓 Login Successful</li>
`;

activityList.innerHTML += `
<li>📦 Total Materials : ${materials.length}</li>
`;

activityList.innerHTML += `
<li>🏢 Total Vendors : ${vendors.length}</li>
`;

activityList.innerHTML += `
<li>🛒 Purchase Orders : ${purchaseOrders.length}</li>
`;

activityList.innerHTML += `
<li>💰 Inventory Updated</li>
`;

// ===============================
// Low Stock Alert
// ===============================

const lowStockList = document.getElementById("lowStockList");

lowStockList.innerHTML = "";

const lowStock = materials.filter(material => Number(material.stock) < 10);

if (lowStock.length === 0) {

    lowStockList.innerHTML =
    "<li style='color:green;'>✅ No Low Stock</li>";

}
else {

    lowStock.forEach(material => {

        lowStockList.innerHTML += `
        <li style="color:red;">
        ⚠ ${material.name} (Stock : ${material.stock})
        </li>
        `;

    });

}
function toggleNotification(){

const box=document.getElementById("notificationBox");

if(box.style.display==="block"){

box.style.display="none";

}
else{

box.style.display="block";

}

}