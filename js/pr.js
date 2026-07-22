document.getElementById("prDate").value =
new Date().toISOString().split("T")[0];

// ===============================
// Purchase Requisition
// ===============================

// Local Storage

let materials =
JSON.parse(localStorage.getItem("materials")) || [];

let purchaseRequisitions =
JSON.parse(localStorage.getItem("purchaseRequisitions")) || [];

let editIndex = -1;

// ===============================
// Auto PR Number
// ===============================

function generatePRNumber(){

    return "PR" +

    String(purchaseRequisitions.length + 1)

    .padStart(4,"0");

}

// ===============================
// Today's Date
// ===============================

function todayDate(){

    return new Date()

    .toISOString()

    .split("T")[0];

}

// ===============================
// Default Values
// ===============================

document.getElementById("prNumber").value =
generatePRNumber();

document.getElementById("prDate").value =
todayDate();

// ===============================
// Load Materials
// ===============================

const materialSelect =
document.getElementById("material");

function loadMaterials(){

    materialSelect.innerHTML =
    `<option value="">Select Material</option>`;

    materials.forEach(material=>{

        materialSelect.innerHTML += `

        <option value="${material.name}">

        ${material.id} - ${material.name}

        </option>

        `;

    });

}

loadMaterials();

// ===============================
// Save Purchase Requisition
// ===============================

function savePR(){

    const prNumber =
    document.getElementById("prNumber").value;

    const prDate =
    document.getElementById("prDate").value;

    const material =
    document.getElementById("material").value;

    const quantity =
    Number(document.getElementById("quantity").value);

    const requiredDate =
    document.getElementById("requiredDate").value;

    const department =
    document.getElementById("department").value;

    const priority =
    document.getElementById("priority").value;

    const status =
    document.getElementById("status").value;

    const remarks =
    document.getElementById("remarks").value;

    // ===============================
    // Validation
    // ===============================

    if(

        material==="" ||

        requiredDate==="" ||

        department==="" ||

        priority==="" ||

        isNaN(quantity)

    ){

        alert("Please fill all required fields.");

        return;

    }

    if(quantity<=0){

        alert("Quantity must be greater than 0.");

        return;

    }

    const pr={

        prNumber,

        prDate,

        material,

        quantity,

        requiredDate,

        department,

        priority,

        status,

        remarks

    };

    if(editIndex===-1){

        purchaseRequisitions.push(pr);

    }

    else{

        purchaseRequisitions[editIndex]=pr;

        editIndex=-1;

    }

    localStorage.setItem(

        "purchaseRequisitions",

        JSON.stringify(purchaseRequisitions)

    );

    alert("Purchase Requisition Saved Successfully.");

    clearForm();

    displayPR();

}

// ===============================
// Clear Form
// ===============================

function clearForm(){

    document.getElementById("prNumber").value =
    generatePRNumber();

    document.getElementById("prDate").value =
    todayDate();

    document.getElementById("material").value="";

    document.getElementById("quantity").value="";

    document.getElementById("requiredDate").value="";

    document.getElementById("department").value="";

    document.getElementById("priority").value="";

    document.getElementById("status").value="Pending";

    document.getElementById("remarks").value="";

}
// ===============================
// Display Purchase Requisitions
// ===============================

function displayPR(){

    const tbody = document.querySelector("#prTable tbody");

    tbody.innerHTML = "";

    purchaseRequisitions.forEach((pr,index)=>{

        tbody.innerHTML += `

        <tr>

            <td>${pr.prNumber}</td>

            <td>${pr.prDate}</td>

            <td>${pr.material}</td>

            <td>${pr.quantity}</td>

            <td>${pr.department}</td>

            <td>${pr.priority}</td>

            <td>${pr.status}</td>

            <td>

                <button
                class="edit-btn"
                onclick="editPR(${index})">

                Edit

                </button>

                <button
                class="delete-btn"
                onclick="deletePR(${index})">

                Delete

                </button>

            </td>

        </tr>

        `;

    });

}

// ===============================
// Edit Purchase Requisition
// ===============================

function editPR(index){

    editIndex = index;

    const pr = purchaseRequisitions[index];

    document.getElementById("prNumber").value = pr.prNumber;

    document.getElementById("prDate").value = pr.prDate;

    document.getElementById("material").value = pr.material;

    document.getElementById("quantity").value = pr.quantity;

    document.getElementById("requiredDate").value = pr.requiredDate;

    document.getElementById("department").value = pr.department;

    document.getElementById("priority").value = pr.priority;

    document.getElementById("status").value = pr.status;

    document.getElementById("remarks").value = pr.remarks;

}

// ===============================
// Delete Purchase Requisition
// ===============================

function deletePR(index){

    if(confirm("Delete this Purchase Requisition?")){

        purchaseRequisitions.splice(index,1);

        localStorage.setItem(

            "purchaseRequisitions",

            JSON.stringify(purchaseRequisitions)

        );

        displayPR();

        clearForm();

    }

}

// ===============================
// Search Purchase Requisition
// ===============================

function searchPR(){

    const search = document
    .getElementById("search")
    .value
    .toLowerCase();

    const rows = document.querySelectorAll("#prTable tbody tr");

    rows.forEach(row=>{

        row.style.display =

        row.innerText.toLowerCase().includes(search)

        ?

        ""

        :

        "none";

    });

}

// ===============================
// Initial Load
// ===============================

displayPR();