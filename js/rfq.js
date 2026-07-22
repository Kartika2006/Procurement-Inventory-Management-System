// ===========================================
// Request For Quotation
// ===========================================

// Purchase Requisitions
let purchaseRequisitions =
JSON.parse(localStorage.getItem("purchaseRequisitions")) || [];

// Vendors
let vendors =
JSON.parse(localStorage.getItem("vendors")) || [];

// RFQs
let rfqs =
JSON.parse(localStorage.getItem("rfqs")) || [];

// Edit Index
let editIndex = -1;


// ===========================================
// Generate RFQ Number
// ===========================================

function generateRFQNumber(){

    document.getElementById("rfqNumber").value =
    "RFQ" +
    String(rfqs.length + 1).padStart(4,"0");

}

generateRFQNumber();


// ===========================================
// Today's Date
// ===========================================

const today = new Date();

document.getElementById("rfqDate").value =
today.toISOString().split("T")[0];


// ===========================================
// Load Purchase Requisitions
// ===========================================

const prSelect =
document.getElementById("prSelect");

purchaseRequisitions.forEach(pr=>{

    if(pr.status==="Pending"){

        prSelect.innerHTML += `

        <option value="${pr.prNumber}">

            ${pr.prNumber}

        </option>

        `;

    }

});


// ===========================================
// Load Vendors
// ===========================================

const vendorSelect =
document.getElementById("vendorSelect");

vendors.forEach(vendor=>{

    vendorSelect.innerHTML += `

    <option value="${vendor.vendorName}">

        ${vendor.vendorName}

    </option>

    `;

});


// ===========================================
// Auto Fill Material & Quantity
// ===========================================

prSelect.addEventListener("change",()=>{

    const selectedPR = purchaseRequisitions.find(pr=>{

        return pr.prNumber===prSelect.value;

    });

    if(selectedPR){

        document.getElementById("material").value =
        selectedPR.material;

        document.getElementById("quantity").value =
        selectedPR.quantity;

    }

});


// ===========================================
// Save RFQ
// ===========================================

function saveRFQ(){

    const rfq = {

        rfqNumber:
        document.getElementById("rfqNumber").value,

        rfqDate:
        document.getElementById("rfqDate").value,

        prNumber:
        prSelect.value,

        vendor:
        vendorSelect.value,

        material:
        document.getElementById("material").value,

        quantity:
        document.getElementById("quantity").value,

        dueDate:
        document.getElementById("dueDate").value,

        status:
        document.getElementById("status").value,

        remarks:
        document.getElementById("remarks").value

    };

    if(

        rfq.prNumber==="" ||

        rfq.vendor==="" ||

        rfq.dueDate===""

    ){

        alert("Please fill all required fields.");

        return;

    }

    if(editIndex===-1){

        rfqs.push(rfq);

    }

    else{

        rfqs[editIndex]=rfq;

        editIndex=-1;

    }

    localStorage.setItem(

        "rfqs",

        JSON.stringify(rfqs)

    );

    displayRFQ();

    clearForm();

}
// ===========================================
// Display RFQs
// ===========================================

function displayRFQ(){

    const tbody =
    document.querySelector("#rfqTable tbody");

    tbody.innerHTML = "";

    rfqs.forEach((rfq,index)=>{

        tbody.innerHTML += `

        <tr>

            <td>${rfq.rfqNumber}</td>

            <td>${rfq.prNumber}</td>

            <td>${rfq.vendor}</td>

            <td>${rfq.material}</td>

            <td>${rfq.quantity}</td>

            <td>${rfq.dueDate}</td>

            <td>
                <span class="sent">
                    ${rfq.status}
                </span>
            </td>

            <td>

                <button
                class="edit-btn"
                onclick="editRFQ(${index})">

                Edit

                </button>

                <button
                class="delete-btn"
                onclick="deleteRFQ(${index})">

                Delete

                </button>

            </td>

        </tr>

        `;

    });

}

displayRFQ();


// ===========================================
// Edit RFQ
// ===========================================

function editRFQ(index){

    const rfq = rfqs[index];

    editIndex = index;

    document.getElementById("rfqNumber").value =
    rfq.rfqNumber;

    document.getElementById("rfqDate").value =
    rfq.rfqDate;

    document.getElementById("prSelect").value =
    rfq.prNumber;

    document.getElementById("vendorSelect").value =
    rfq.vendor;

    document.getElementById("material").value =
    rfq.material;

    document.getElementById("quantity").value =
    rfq.quantity;

    document.getElementById("dueDate").value =
    rfq.dueDate;

    document.getElementById("status").value =
    rfq.status;

    document.getElementById("remarks").value =
    rfq.remarks;

}


// ===========================================
// Delete RFQ
// ===========================================

function deleteRFQ(index){

    if(confirm("Delete this RFQ?")){

        rfqs.splice(index,1);

        localStorage.setItem(

            "rfqs",

            JSON.stringify(rfqs)

        );

        displayRFQ();

        clearForm();

    }

}


// ===========================================
// Search RFQ
// ===========================================

function searchRFQ(){

    const value =
    document.getElementById("search")
    .value
    .toLowerCase();

    const rows =
    document.querySelectorAll("#rfqTable tbody tr");

    rows.forEach(row=>{

        if(row.innerText.toLowerCase().includes(value)){

            row.style.display="";

        }

        else{

            row.style.display="none";

        }

    });

}


// ===========================================
// Clear Form
// ===========================================

function clearForm(){

    document.getElementById("material").value="";

    document.getElementById("quantity").value="";

    document.getElementById("vendorSelect").value="";

    document.getElementById("prSelect").value="";

    document.getElementById("dueDate").value="";

    document.getElementById("remarks").value="";

    document.getElementById("status").value="Sent";

    generateRFQNumber();

    document.getElementById("rfqDate").value =
    new Date().toISOString().split("T")[0];

}


// ===========================================
// Initial Load
// ===========================================

displayRFQ();
clearForm();