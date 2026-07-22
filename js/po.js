// ======================================
// Purchase Order - Part 1
// ======================================

// Purchase Orders
let purchaseOrders =
JSON.parse(localStorage.getItem("purchaseOrders")) || [];

// RFQs
let rfqs =
JSON.parse(localStorage.getItem("rfqs")) || [];

// Edit Index
let editIndex = -1;

// ======================================
// Generate PO Number
// ======================================

function generatePONumber(){

    document.getElementById("poNumber").value =
    "PO" +
    String(purchaseOrders.length + 1).padStart(4,"0");

}

generatePONumber();


// ======================================
// Today's Date
// ======================================

document.getElementById("poDate").value =
new Date().toISOString().split("T")[0];


// ======================================
// Load RFQs
// ======================================

const rfqSelect = document.getElementById("rfq");

rfqSelect.innerHTML =
`<option value="">Select RFQ</option>`;

rfqs.forEach(rfq=>{

    rfqSelect.innerHTML += `

    <option value="${rfq.rfqNumber}">

        ${rfq.rfqNumber}

    </option>

    `;

});


// ======================================
// Auto Fill Vendor, Material & Quantity
// ======================================

rfqSelect.addEventListener("change",()=>{

    const selectedRFQ = rfqs.find(rfq=>{

        return rfq.rfqNumber===rfqSelect.value;

    });

    if(selectedRFQ){

        document.getElementById("vendor").value =
        selectedRFQ.vendor;

        document.getElementById("material").value =
        selectedRFQ.material;

        document.getElementById("quantity").value =
        selectedRFQ.quantity;

    }

});


// ======================================
// Elements
// ======================================

const poNumber =
document.getElementById("poNumber");

const poDate =
document.getElementById("poDate");

const vendor =
document.getElementById("vendor");

const material =
document.getElementById("material");

const quantity =
document.getElementById("quantity");

const unitPrice =
document.getElementById("unitPrice");

const deliveryDate =
document.getElementById("deliveryDate");

const paymentTerms =
document.getElementById("paymentTerms");

const status =
document.getElementById("status");

const remarks =
document.getElementById("remarks");
// ======================================
// Display Purchase Orders
// ======================================

function displayPO(){

    const tbody = document.querySelector("#poTable tbody");

    tbody.innerHTML = "";

    purchaseOrders.forEach((po,index)=>{

        tbody.innerHTML += `

        <tr>

            <td>${po.poNumber}</td>

            <td>${po.rfqNumber}</td>

            <td>${po.vendor}</td>

            <td>${po.material}</td>

            <td>${po.quantity}</td>

            <td>₹${po.amount}</td>

            <td>${po.deliveryDate}</td>

            <td>
                <span class="status-created">
                    ${po.status}
                </span>
            </td>

            <td>

                <button
                    class="edit-btn"
                    onclick="editPO(${index})">

                    Edit

                </button>

                <button
                    class="delete-btn"
                    onclick="deletePO(${index})">

                    Delete

                </button>

            </td>

        </tr>

        `;

    });

}

displayPO();


// ======================================
// Save Purchase Order
// ======================================

function savePO(){

    if(

        rfqSelect.value==="" ||

        unitPrice.value==="" ||

        deliveryDate.value==="" ||

        paymentTerms.value===""

    ){

        alert("Please fill all required fields.");

        return;

    }

    const amount =

    Number(quantity.value) *

    Number(unitPrice.value);

    const po={

        poNumber:poNumber.value,

        poDate:poDate.value,

        rfqNumber:rfqSelect.value,

        vendor:vendor.value,

        material:material.value,

        quantity:quantity.value,

        unitPrice:unitPrice.value,

        amount:amount,

        deliveryDate:deliveryDate.value,

        paymentTerms:paymentTerms.value,

        status:status.value,

        remarks:remarks.value

    };

    if(editIndex===-1){

        purchaseOrders.push(po);

    }

    else{

        purchaseOrders[editIndex]=po;

        editIndex=-1;

    }

    localStorage.setItem(

        "purchaseOrders",

        JSON.stringify(purchaseOrders)

    );

    alert("Purchase Order Saved Successfully.");

    displayPO();

    clearForm();

}


// ======================================
// Edit Purchase Order
// ======================================

function editPO(index){

    editIndex=index;

    const po=purchaseOrders[index];

    poNumber.value=po.poNumber;

    poDate.value=po.poDate;

    rfqSelect.value=po.rfqNumber;

    vendor.value=po.vendor;

    material.value=po.material;

    quantity.value=po.quantity;

    unitPrice.value=po.unitPrice;

    deliveryDate.value=po.deliveryDate;

    paymentTerms.value=po.paymentTerms;

    status.value=po.status;

    remarks.value=po.remarks;

}


// ======================================
// Delete Purchase Order
// ======================================

function deletePO(index){

    if(confirm("Delete this Purchase Order?")){

        purchaseOrders.splice(index,1);

        localStorage.setItem(

            "purchaseOrders",

            JSON.stringify(purchaseOrders)

        );

        displayPO();

        clearForm();

    }

}


// ======================================
// Search Purchase Orders
// ======================================

function searchPO(){

    const search=document

    .getElementById("search")

    .value

    .toLowerCase();

    const rows=document.querySelectorAll("#poTable tbody tr");

    rows.forEach(row=>{

        row.style.display=

        row.innerText.toLowerCase().includes(search)

        ? ""

        : "none";

    });

}


// ======================================
// Clear Form
// ======================================

function clearForm(){

    generatePONumber();

    poDate.value=

    new Date().toISOString().split("T")[0];

    rfqSelect.value="";

    vendor.value="";

    material.value="";

    quantity.value="";

    unitPrice.value="";

    deliveryDate.value="";

    paymentTerms.value="";

    status.value="Created";

    remarks.value="";

}

clearForm();