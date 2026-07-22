let materials = JSON.parse(localStorage.getItem("materials")) || [];

let editIndex = -1;

displayMaterials();

function showToast(message){

    const toast=document.getElementById("toast");

    toast.innerHTML=message;

    toast.style.display="block";

    setTimeout(()=>{

        toast.style.display="none";

    },2500);

}

function addMaterial(){

    const id=document.getElementById("materialId").value.trim();

    const name=document.getElementById("materialName").value.trim();

    const category=document.getElementById("category").value;

    const price=document.getElementById("price").value;

    const stock=document.getElementById("stock").value;

    // ===============================
    // Validation
    // ===============================

    if(id==""||name==""||price==""||stock==""){

        showToast("Please fill all fields");

        return;

    }

    if(Number(price)<=0){

        showToast("Price must be greater than 0");

        return;

    }

    if(Number(stock)<0){

        showToast("Stock cannot be negative");

        return;

    }

    if(editIndex==-1){

        const exists=materials.find(material=>material.id===id);

        if(exists){

            showToast("Material ID already exists");

            return;

        }

    }

    const material={

        id,
        name,
        category,
        price,
        stock

    };

    if(editIndex==-1){

        materials.push(material);

        showToast("Material Added Successfully");

    }

    else{

        materials[editIndex]=material;

        editIndex=-1;

        document.getElementById("saveBtn").innerHTML="Save Material";

        showToast("Material Updated Successfully");

    }

    localStorage.setItem("materials",JSON.stringify(materials));

    displayMaterials();

    clearForm();

}

function displayMaterials(){

    const tbody=document.querySelector("#materialTable tbody");

    tbody.innerHTML="";

    materials.forEach((material,index)=>{

        tbody.innerHTML+=`

        <tr>

        <td>${material.id}</td>

        <td>${material.name}</td>

        <td>${material.category}</td>

        <td>₹${material.price}</td>

        <td>${material.stock}</td>

        <td>

        <button class="edit-btn"
        onclick="editMaterial(${index})">

        Edit

        </button>

        <button class="delete-btn"
        onclick="deleteMaterial(${index})">

        Delete

        </button>

        </td>

        </tr>

        `;

    });

}

function editMaterial(index){

    const material=materials[index];

    document.getElementById("materialId").value=material.id;

    document.getElementById("materialName").value=material.name;

    document.getElementById("category").value=material.category;

    document.getElementById("price").value=material.price;

    document.getElementById("stock").value=material.stock;

    editIndex=index;

    document.getElementById("saveBtn").innerHTML="Update Material";

}

function deleteMaterial(index){

    if(confirm("Delete this material?")){

        materials.splice(index,1);

        localStorage.setItem("materials",JSON.stringify(materials));

        displayMaterials();

        showToast("Material Deleted Successfully");

    }

}

function clearForm(){

    document.getElementById("materialId").value="";

    document.getElementById("materialName").value="";

    document.getElementById("category").selectedIndex=0;

    document.getElementById("price").value="";

    document.getElementById("stock").value="";

}

function searchMaterial(){

    const search=document.getElementById("search").value.toLowerCase();

    const rows=document.querySelectorAll("#materialTable tbody tr");

    rows.forEach(row=>{

        row.style.display=row.innerText.toLowerCase().includes(search)

        ?

        ""

        :

        "none";

    });

}