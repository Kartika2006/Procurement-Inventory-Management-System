// ==========================================
// Payment Tracking
// Part 1
// ==========================================

// Invoices
let invoices =
JSON.parse(localStorage.getItem("invoices")) || [];

// Payments
let payments =
JSON.parse(localStorage.getItem("payments")) || [];

// Edit Index
let editIndex = -1;

// ==========================================
// Elements
// ==========================================

const paymentNumber =
document.getElementById("paymentNumber");

const paymentDate =
document.getElementById("paymentDate");

const invoiceDropdown =
document.getElementById("invoiceNumber");

const poNumber =
document.getElementById("poNumber");

const vendor =
document.getElementById("vendor");

const amount =
document.getElementById("amount");

const paymentMethod =
document.getElementById("paymentMethod");

const transactionId =
document.getElementById("transactionId");

const status =
document.getElementById("status");

const paidDate =
document.getElementById("paidDate");

const remarks =
document.getElementById("remarks");

// ==========================================
// Generate Payment Number
// ==========================================

function generatePaymentNumber(){

    paymentNumber.value =
    "PAY" +
    String(payments.length + 1).padStart(4,"0");

}

generatePaymentNumber();

// ==========================================
// Today's Date
// ==========================================

const today =
new Date().toISOString().split("T")[0];

paymentDate.value = today;

paidDate.value = today;

// ==========================================
// Load Invoice Dropdown
// ==========================================

invoiceDropdown.innerHTML =
`<option value="">Select Invoice</option>`;

invoices.forEach(invoice=>{

    invoiceDropdown.innerHTML += `

    <option value="${invoice.invoiceNumber}">

        ${invoice.invoiceNumber}

    </option>

    `;

});

// ==========================================
// Auto Fill Details
// ==========================================

invoiceDropdown.addEventListener("change",function(){

    const selectedInvoice =
    invoices.find(inv=>inv.invoiceNumber===this.value);

    if(!selectedInvoice){

        poNumber.value="";
        vendor.value="";
        amount.value="";
        return;

    }

    poNumber.value =
    selectedInvoice.poNumber;

    vendor.value =
    selectedInvoice.vendor;

    amount.value =
    selectedInvoice.totalAmount;

});
// ==========================================
// Payment Method Change
// ==========================================

paymentMethod.addEventListener("change", function(){

    if(this.value === "Cash"){

        transactionId.value = "N/A";
        transactionId.readOnly = true;

    }
    else{

        transactionId.value = "";
        transactionId.readOnly = false;

    }

});
// ==========================================
// Display Payments
// ==========================================

displayPayments();

function displayPayments(){

    const tbody =
    document.querySelector("#paymentTable tbody");

    tbody.innerHTML = "";

    payments.forEach((payment,index)=>{

        tbody.innerHTML += `

        <tr>

            <td>${payment.paymentNumber}</td>

            <td>${payment.invoiceNumber}</td>

            <td>${payment.poNumber}</td>

            <td>${payment.vendor}</td>

            <td>₹${Number(payment.amount).toLocaleString("en-IN")}</td>

            <td>${payment.paymentMethod}</td>

            <td>${payment.paidDate}</td>

            <td>
                <span class="paid">
                    ${payment.status}
                </span>
            </td>

            <td>

                <button
                class="edit-btn"
                onclick="editPayment(${index})">

                Edit

                </button>

                <button
                class="delete-btn"
                onclick="deletePayment(${index})">

                Delete

                </button>

            </td>

        </tr>

        `;

    });

}

// ==========================================
// Save Payment
// ==========================================

function savePayment(){

    if(

    invoiceDropdown.value==="" ||

    paymentMethod.value===""

){

    alert("Please fill all required fields.");
    return;

}

if(

    paymentMethod.value!=="Cash" &&

    transactionId.value===""

){

    alert("Please enter Transaction ID.");
    return;

}

    const payment={

        paymentNumber:paymentNumber.value,

        paymentDate:paymentDate.value,

        invoiceNumber:invoiceDropdown.value,

        poNumber:poNumber.value,

        vendor:vendor.value,

        amount:amount.value,

        paymentMethod:paymentMethod.value,

        transactionId:transactionId.value,

        status:status.value,

        paidDate:paidDate.value,

        remarks:remarks.value

    };

    if(editIndex===-1){

        payments.push(payment);

    }

    else{

        payments[editIndex]=payment;

        editIndex=-1;

    }

    localStorage.setItem(
        "payments",
        JSON.stringify(payments)
    );

    alert("Payment Saved Successfully.");

    displayPayments();

    clearForm();

}

// ==========================================
// Edit Payment
// ==========================================

function editPayment(index){

    editIndex=index;

    const payment=payments[index];

    paymentNumber.value=payment.paymentNumber;

    paymentDate.value=payment.paymentDate;

    invoiceDropdown.value=payment.invoiceNumber;

    poNumber.value=payment.poNumber;

    vendor.value=payment.vendor;

    amount.value=payment.amount;

    paymentMethod.value=payment.paymentMethod;

    transactionId.value=payment.transactionId;

    status.value=payment.status;

    paidDate.value=payment.paidDate;

    remarks.value=payment.remarks;

}

// ==========================================
// Delete Payment
// ==========================================

function deletePayment(index){

    if(confirm("Delete this Payment?")){

        payments.splice(index,1);

        localStorage.setItem(

            "payments",

            JSON.stringify(payments)

        );

        displayPayments();

        clearForm();

    }

}

// ==========================================
// Search Payment
// ==========================================

function searchPayment(){

    const value=document
    .getElementById("search")
    .value
    .toLowerCase();

    const rows=document.querySelectorAll("#paymentTable tbody tr");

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

    generatePaymentNumber();

    paymentDate.value=today;

    paidDate.value=today;

    invoiceDropdown.value="";

    poNumber.value="";

    vendor.value="";

    amount.value="";

    paymentMethod.value="";

    transactionId.value="";

    status.value="Paid";

    remarks.value="";

}

clearForm();
displayPayments();