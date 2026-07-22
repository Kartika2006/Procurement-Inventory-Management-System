
// ==========================================
// Vendor Master
// ==========================================

let vendors = JSON.parse(localStorage.getItem("vendors")) || [];

let editIndex = -1;

displayVendors();

// ==========================================
// Save Vendor
// ==========================================

function saveVendor() {

    const vendorId = document.getElementById("vendorId").value.trim();

    const vendorName = document.getElementById("vendorName").value.trim();

    const companyName = document.getElementById("companyName").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const gst = document.getElementById("gst").value.trim();

    const city = document.getElementById("city").value.trim();

    const address = document.getElementById("address").value.trim();

    // ==========================================
    // Empty Field Validation
    // ==========================================

    if (

        vendorId === "" ||

        vendorName === "" ||

        companyName === "" ||

        email === "" ||

        phone === "" ||

        gst === "" ||

        city === "" ||

        address === ""

    ) {

        alert("Please fill all fields.");

        return;

    }

    // ==========================================
    // Email Validation
    // ==========================================

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert("Enter a valid Email Address.");

        return;

    }

    // ==========================================
    // Phone Validation
    // ==========================================

    const phonePattern = /^\d{10}$/;

    if (!phonePattern.test(phone)) {

        alert("Phone Number must contain exactly 10 digits.");

        return;

    }

    // ==========================================
    // GST Validation
    // ==========================================

    if (gst.length !== 15) {

        alert("GST Number must contain exactly 15 characters.");

        return;

    }

    // ==========================================
    // Duplicate Vendor ID
    // ==========================================

    if (editIndex === -1) {

        const exists = vendors.some(v => v.vendorId === vendorId);

        if (exists) {

            alert("Vendor ID already exists.");

            return;

        }

    }

    const vendor = {

        vendorId,

        vendorName,

        companyName,

        email,

        phone,

        gst,

        city,

        address

    };

    if (editIndex === -1) {

        vendors.push(vendor);

        alert("Vendor Added Successfully.");

    }

    else {

        vendors[editIndex] = vendor;

        editIndex = -1;

        document.querySelector(".vendor-form button").innerHTML =
        '<i class="fa-solid fa-floppy-disk"></i> Save Vendor';

        alert("Vendor Updated Successfully.");

    }

    localStorage.setItem("vendors", JSON.stringify(vendors));

    displayVendors();

    clearForm();

}

// ==========================================
// Display Vendors
// ==========================================

function displayVendors() {

    const tbody = document.querySelector("#vendorTable tbody");

    tbody.innerHTML = "";

    vendors.forEach((vendor, index) => {

        tbody.innerHTML += `

        <tr>

            <td>${vendor.vendorId}</td>

            <td>${vendor.vendorName}</td>

            <td>${vendor.companyName}</td>

            <td>${vendor.email}</td>

            <td>${vendor.phone}</td>

            <td>${vendor.gst}</td>

            <td>${vendor.city}</td>

            <td>

                <button class="edit-btn"
                onclick="editVendor(${index})">

                Edit

                </button>

                <button class="delete-btn"
                onclick="deleteVendor(${index})">

                Delete

                </button>

            </td>

        </tr>

        `;

    });

}

// ==========================================
// Edit Vendor
// ==========================================

function editVendor(index) {

    const vendor = vendors[index];

    document.getElementById("vendorId").value = vendor.vendorId;

    document.getElementById("vendorName").value = vendor.vendorName;

    document.getElementById("companyName").value = vendor.companyName;

    document.getElementById("email").value = vendor.email;

    document.getElementById("phone").value = vendor.phone;

    document.getElementById("gst").value = vendor.gst;

    document.getElementById("city").value = vendor.city;

    document.getElementById("address").value = vendor.address;

    editIndex = index;

    document.querySelector(".vendor-form button").innerHTML =
    '<i class="fa-solid fa-pen"></i> Update Vendor';

}

// ==========================================
// Delete Vendor
// ==========================================

function deleteVendor(index) {

    if (confirm("Delete this vendor?")) {

        vendors.splice(index, 1);

        localStorage.setItem("vendors", JSON.stringify(vendors));

        displayVendors();

        alert("Vendor Deleted Successfully.");

    }

}

// ==========================================
// Search Vendor
// ==========================================

function searchVendor() {

    const search = document
        .getElementById("searchVendor")
        .value
        .toLowerCase();

    const rows = document.querySelectorAll("#vendorTable tbody tr");

    rows.forEach(row => {

        row.style.display =
            row.innerText.toLowerCase().includes(search)

            ?

            ""

            :

            "none";

    });

}

// ==========================================
// Clear Form
// ==========================================

function clearForm() {

    document.getElementById("vendorId").value = "";

    document.getElementById("vendorName").value = "";

    document.getElementById("companyName").value = "";

    document.getElementById("email").value = "";

    document.getElementById("phone").value = "";

    document.getElementById("gst").value = "";

    document.getElementById("city").value = "";

    document.getElementById("address").value = "";

}
