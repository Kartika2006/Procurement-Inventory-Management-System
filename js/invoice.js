// ==========================================
// Invoice Verification
// Part 1
// ==========================================

// Goods Receipts
let goodsReceipts =
JSON.parse(localStorage.getItem("goodsReceipts")) || [];

// Invoices
let invoices =
JSON.parse(localStorage.getItem("invoices")) || [];

// Edit Index
let editIndex = -1;

// ==========================================
// Elements
// ==========================================

const invoiceNumber = document.getElementById("invoiceNumber");
const invoiceDate = document.getElementById("invoiceDate");
const grDropdown = document.getElementById("grNumber");

const poNumber = document.getElementById("poNumber");
const vendor = document.getElementById("vendor");
const material = document.getElementById("material");
const quantity = document.getElementById("quantity");

const amount = document.getElementById("amount");
const gst = document.getElementById("gst");
const totalAmount = document.getElementById("totalAmount");

const status = document.getElementById("status");
const remarks = document.getElementById("remarks");

// ==========================================
// Auto Invoice Number
// ==========================================

function generateInvoiceNumber(){

    invoiceNumber.value =
    "INV" +
    String(invoices.length + 1).padStart(4,"0");

}

generateInvoiceNumber();

// ==========================================
// Today's Date
// ==========================================

invoiceDate.value =
new Date().toISOString().split("T")[0];

// ==========================================
// Load Goods Receipts
// ==========================================

grDropdown.innerHTML =
`<option value="">Select Goods Receipt</option>`;

goodsReceipts.forEach(gr=>{

    grDropdown.innerHTML += `

    <option value="${gr.grNumber}">

        ${gr.grNumber}

    </option>

    `;

});

// ==========================================
// Auto Fill
// ==========================================

grDropdown.addEventListener("change",function(){

    const selectedGR = goodsReceipts.find(gr=>{

        return gr.grNumber===this.value;

    });

    if(!selectedGR){

        poNumber.value="";
        vendor.value="";
        material.value="";
        quantity.value="";

        return;

    }

    poNumber.value =
    selectedGR.poNumber;

    vendor.value =
    selectedGR.vendor;

    material.value =
    selectedGR.material;

    quantity.value =
    selectedGR.receivedQty;

});

// ==========================================
// GST Calculation
// ==========================================

amount.addEventListener("input",calculateTotal);

gst.addEventListener("input",calculateTotal);

function calculateTotal(){

    const amt = Number(amount.value) || 0;

    const gstValue = Number(gst.value) || 0;

    const total =

    amt + (amt * gstValue / 100);

    totalAmount.value =
    total.toFixed(2);

}
// ==========================================
// Display Invoice Table
// ==========================================

displayInvoices();

function displayInvoices(){

    const tbody =
    document.querySelector("#invoiceTable tbody");

    tbody.innerHTML = "";

    invoices.forEach((invoice,index)=>{

        tbody.innerHTML += `

        <tr>

            <td>${invoice.invoiceNumber}</td>

            <td>${invoice.poNumber}</td>

            <td>${invoice.grNumber}</td>

            <td>${invoice.vendor}</td>

            <td>${invoice.material}</td>

            <td>₹${Number(invoice.amount).toLocaleString("en-IN")}</td>

            <td>${invoice.gst}%</td>

            <td>₹${Number(invoice.totalAmount).toLocaleString("en-IN")}</td>

            <td>

                <span class="verified">

                    ${invoice.status}

                </span>

            </td>

            <td>

                <button
                class="edit-btn"
                onclick="editInvoice(${index})">

                Edit

                </button>

                <button
                class="delete-btn"
                onclick="deleteInvoice(${index})">

                Delete

                </button>

            </td>

        </tr>

        `;

    });

}

// ==========================================
// Save Invoice
// ==========================================

function saveInvoice(){

    if(

        grDropdown.value==="" ||

        amount.value==="" ||

        gst.value===""

    ){

        alert("Please fill all required fields.");

        return;

    }

    const invoice={

        invoiceNumber:invoiceNumber.value,

        invoiceDate:invoiceDate.value,

        grNumber:grDropdown.value,

        poNumber:poNumber.value,

        vendor:vendor.value,

        material:material.value,

        quantity:quantity.value,

        amount:amount.value,

        gst:gst.value,

        totalAmount:totalAmount.value,

        status:status.value,

        remarks:remarks.value

    };

    if(editIndex===-1){

        invoices.push(invoice);

    }

    else{

        invoices[editIndex]=invoice;

        editIndex=-1;

    }

    localStorage.setItem(

        "invoices",

        JSON.stringify(invoices)

    );

    alert("Invoice Verified Successfully.");

    displayInvoices();

    clearForm();

}

// ==========================================
// Edit
// ==========================================

function editInvoice(index){

    editIndex=index;

    const invoice=invoices[index];

    invoiceNumber.value=invoice.invoiceNumber;

    invoiceDate.value=invoice.invoiceDate;

    grDropdown.value=invoice.grNumber;

    poNumber.value=invoice.poNumber;

    vendor.value=invoice.vendor;

    material.value=invoice.material;

    quantity.value=invoice.quantity;

    amount.value=invoice.amount;

    gst.value=invoice.gst;

    totalAmount.value=invoice.totalAmount;

    status.value=invoice.status;

    remarks.value=invoice.remarks;

}

// ==========================================
// Delete
// ==========================================

function deleteInvoice(index){

    if(confirm("Delete this Invoice?")){

        invoices.splice(index,1);

        localStorage.setItem(

            "invoices",

            JSON.stringify(invoices)

        );

        displayInvoices();

        clearForm();

    }

}

// ==========================================
// Search
// ==========================================

function searchInvoice(){

    const value=document
    .getElementById("search")
    .value
    .toLowerCase();

    const rows=document.querySelectorAll("#invoiceTable tbody tr");

    rows.forEach(row=>{

        row.style.display=

        row.innerText.toLowerCase().includes(value)

        ?

        ""

        :

        "none";

    });

}

// ==========================================
// Clear Form
// ==========================================

function clearForm(){

    generateInvoiceNumber();

    invoiceDate.value =
    new Date().toISOString().split("T")[0];

    grDropdown.value="";

    poNumber.value="";

    vendor.value="";

    material.value="";

    quantity.value="";

    amount.value="";

    gst.value="";

    totalAmount.value="";

    status.value="Verified";

    remarks.value="";

}

clearForm();
displayInvoices();