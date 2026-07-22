// =====================================
// Goods Receipt Part 1
// =====================================

// Purchase Orders
let purchaseOrders =
JSON.parse(localStorage.getItem("purchaseOrders")) || [];

// Goods Receipts
let goodsReceipts =
JSON.parse(localStorage.getItem("goodsReceipts")) || [];

// Materials
let materials =
JSON.parse(localStorage.getItem("materials")) || [];

// Edit Index
let editIndex = -1;

// =====================================
// Auto GR Number
// =====================================

document.getElementById("grNumber").value =
"GR" + String(goodsReceipts.length + 1).padStart(4,"0");

// =====================================
// Today's Date
// =====================================

const today = new Date().toISOString().split("T")[0];

document.getElementById("grDate").value = today;

// =====================================
// Purchase Order Dropdown
// =====================================

const poDropdown = document.getElementById("poNumber");

purchaseOrders.forEach(po=>{

let option = document.createElement("option");

option.value = po.poNumber;

option.textContent = po.poNumber;

poDropdown.appendChild(option);

});

// =====================================
// Auto Fill Details
// =====================================

poDropdown.addEventListener("change",function(){

const selectedPO = purchaseOrders.find(po=>po.poNumber===this.value);

if(selectedPO){

document.getElementById("vendor").value =
selectedPO.vendor;

document.getElementById("material").value =
selectedPO.material;

document.getElementById("orderedQty").value =
selectedPO.quantity;

}
else{

document.getElementById("vendor").value="";

document.getElementById("material").value="";

document.getElementById("orderedQty").value="";

}

});

// =====================================
// Default Received Date
// =====================================

document.getElementById("receivedDate").value=today;

// =====================================
// Display Table
// =====================================

displayGR();

function displayGR(){

const tbody =
document.querySelector("#grTable tbody");

tbody.innerHTML="";

goodsReceipts.forEach((gr,index)=>{

tbody.innerHTML+=`

<tr>

<td>${gr.grNumber}</td>

<td>${gr.poNumber}</td>

<td>${gr.vendor}</td>

<td>${gr.material}</td>

<td>${gr.receivedQty}</td>

<td>${gr.warehouse}</td>

<td>${gr.receivedDate}</td>

<td>

<span class="received">

${gr.status}

</span>

</td>

<td>

<button class="edit-btn"
onclick="editGR(${index})">

Edit

</button>

<button class="delete-btn"
onclick="deleteGR(${index})">

Delete

</button>

</td>

</tr>

`;

});

}
// =====================================
// Save Goods Receipt
// =====================================

function saveGR(){

const grNumber=document.getElementById("grNumber").value;

const poNumber=document.getElementById("poNumber").value;

const vendor=document.getElementById("vendor").value;

const material=document.getElementById("material").value;

const orderedQty=document.getElementById("orderedQty").value;

const receivedQty=document.getElementById("receivedQty").value;

const warehouse=document.getElementById("warehouse").value;

const status=document.getElementById("status").value;

const receivedDate=document.getElementById("receivedDate").value;

const remarks=document.getElementById("remarks").value;

if(

poNumber==="" ||

receivedQty==="" ||

warehouse===""

){

alert("Please fill all required fields.");

return;

}

const gr={

grNumber,

poNumber,

vendor,

material,

orderedQty,

receivedQty,

warehouse,

status,

receivedDate,

remarks

};

if(editIndex==-1){

goodsReceipts.push(gr);

}else{

goodsReceipts[editIndex]=gr;

editIndex=-1;

}

// =====================================
// Update Inventory Stock
// =====================================

let materialIndex=materials.findIndex(m=>m.name===material);

if(materialIndex!=-1){

materials[materialIndex].stock=

Number(materials[materialIndex].stock)+

Number(receivedQty);

}

localStorage.setItem(

"materials",

JSON.stringify(materials)

);

localStorage.setItem(

"goodsReceipts",

JSON.stringify(goodsReceipts)

);

displayGR();

clearForm();

alert("Goods Receipt Saved Successfully.");

}

// =====================================
// Clear Form
// =====================================

function clearForm(){

document.getElementById("grNumber").value=

"GR"+String(goodsReceipts.length+1).padStart(4,"0");

document.getElementById("poNumber").value="";

document.getElementById("vendor").value="";

document.getElementById("material").value="";

document.getElementById("orderedQty").value="";

document.getElementById("receivedQty").value="";

document.getElementById("warehouse").value="";

document.getElementById("remarks").value="";

document.getElementById("status").value="Received";

document.getElementById("receivedDate").value=today;

}

// =====================================
// Edit
// =====================================

function editGR(index){

editIndex=index;

let gr=goodsReceipts[index];

document.getElementById("grNumber").value=gr.grNumber;

document.getElementById("poNumber").value=gr.poNumber;

document.getElementById("vendor").value=gr.vendor;

document.getElementById("material").value=gr.material;

document.getElementById("orderedQty").value=gr.orderedQty;

document.getElementById("receivedQty").value=gr.receivedQty;

document.getElementById("warehouse").value=gr.warehouse;

document.getElementById("status").value=gr.status;

document.getElementById("receivedDate").value=gr.receivedDate;

document.getElementById("remarks").value=gr.remarks;

}

// =====================================
// Delete
// =====================================

function deleteGR(index){

if(confirm("Delete this Goods Receipt?")){

goodsReceipts.splice(index,1);

localStorage.setItem(

"goodsReceipts",

JSON.stringify(goodsReceipts)

);

displayGR();

clearForm();

}

}

// =====================================
// Search
// =====================================

function searchGR(){

const value=document.getElementById("search").value.toLowerCase();

const rows=document.querySelectorAll("#grTable tbody tr");

rows.forEach(row=>{

row.style.display=

row.innerText.toLowerCase().includes(value)

?

""

:

"none";

});

}