// INITIAL ROOM DATA

let rooms = JSON.parse(localStorage.getItem("hotelRooms")) || [

    {
        id: 1,
        number: "101",
        type: "Standard",
        price: 5000,
        status: "Available"
    },

    {
        id: 2,
        number: "102",
        type: "Deluxe",
        price: 8500,
        status: "Occupied"
    },

    {
        id: 3,
        number: "103",
        type: "Suite",
        price: 15000,
        status: "Available"
    },

    {
        id: 4,
        number: "104",
        type: "Family",
        price: 12000,
        status: "Maintenance"
    },

    {
        id: 5,
        number: "105",
        type: "Deluxe",
        price: 8500,
        status: "Available"
    },

    {
        id: 6,
        number: "106",
        type: "Standard",
        price: 5000,
        status: "Occupied"
    }

];


// SAVE ROOM DATA

function saveData() {

    localStorage.setItem(
        "hotelRooms",
        JSON.stringify(rooms)
    );

}



// UPDATE ROOM DASHBOARD

function updateDashboard() {

    document.getElementById("totalRooms").textContent =
        rooms.length;

    document.getElementById("availableRooms").textContent =
        rooms.filter(room => room.status === "Available").length;

    document.getElementById("occupiedRooms").textContent =
        rooms.filter(room => room.status === "Occupied").length;

    document.getElementById("maintenanceRooms").textContent =
        rooms.filter(room => room.status === "Maintenance").length;

}



// DISPLAY ROOMS

function displayRooms() {

    const roomGrid = document.getElementById("roomGrid");

    const searchValue =
        document.getElementById("searchInput").value.toLowerCase();

    const filterValue =
        document.getElementById("statusFilter").value;


    roomGrid.innerHTML = "";


    // SEARCH AND FILTER

    const filteredRooms = rooms.filter(room => {

        const matchSearch =
            room.number.toLowerCase().includes(searchValue);

        const matchStatus =
            filterValue === "All" || room.status === filterValue;

        return matchSearch && matchStatus;

    });


    // NO ROOMS FOUND

    if (filteredRooms.length === 0) {

        roomGrid.innerHTML = "<p>No rooms found.</p>";

        updateDashboard();

        return;

    }


    // CREATE ROOM CARDS

    filteredRooms.forEach(room => {

        const card = document.createElement("div");

        card.className = "room-card";


        card.innerHTML = `

            <div class="room-icon">

                <i class="fas fa-bed"></i>

            </div>

            <h3>Room ${room.number}</h3>

            <p>Room Type: ${room.type}</p>

            <p>Price: Rs. ${room.price.toLocaleString("en-LK")}</p>

            <span class="status ${room.status}">

                ${room.status}

            </span>

            <div class="room-actions">

                <select onchange="changeStatus(${room.id}, this.value)">

                    <option value="Available"
                        ${room.status === "Available" ? "selected" : ""}>
                        Available
                    </option>

                    <option value="Occupied"
                        ${room.status === "Occupied" ? "selected" : ""}>
                        Occupied
                    </option>

                    <option value="Maintenance"
                        ${room.status === "Maintenance" ? "selected" : ""}>
                        Maintenance
                    </option>

                </select>

                <button class="delete-btn"
                    onclick="deleteRoom(${room.id})">

                    <i class="fas fa-trash"></i>

                </button>

            </div>

        `;


        roomGrid.appendChild(card);

    });


    updateDashboard();

}



// OPEN ROOM MODAL

function openModal() {

    document.getElementById("roomModal").style.display = "flex";

}



// CLOSE ROOM MODAL

function closeModal() {

    document.getElementById("roomModal").style.display = "none";

    document.getElementById("roomForm").reset();

}



// ADD NEW ROOM

document.getElementById("roomForm").addEventListener("submit", function(e) {

    e.preventDefault();


    const number =
        document.getElementById("roomNumber").value.trim();

    const type =
        document.getElementById("roomType").value;

    const price =
        Number(document.getElementById("roomPrice").value);

    const status =
        document.getElementById("roomStatus").value;


    // CHECK DUPLICATE ROOM NUMBER

    const exists = rooms.some(room =>
        room.number.toLowerCase() === number.toLowerCase()
    );


    if (exists) {

        alert("This room number already exists!");

        return;

    }


    // CREATE NEW ROOM

    const newRoom = {

        id: Date.now(),

        number: number,

        type: type,

        price: price,

        status: status

    };


    rooms.push(newRoom);


    // SAVE DATA

    saveData();

    displayRooms();

    closeModal();


    alert("New room added successfully!");

});



// CHANGE ROOM STATUS

function changeStatus(id, newStatus) {

    const room = rooms.find(room => room.id === id);

    if (room) {

        room.status = newStatus;

        saveData();

        displayRooms();

    }

}



// DELETE ROOM

function deleteRoom(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this room?"
    );


    if (confirmDelete) {

        rooms = rooms.filter(room => room.id !== id);

        saveData();

        displayRooms();

        alert("Room deleted successfully!");

    }

}




// ==========================================
// DAY 02 - CUSTOMER MANAGEMENT
// ==========================================



// LOAD CUSTOMER DATA

let customers = JSON.parse(
    localStorage.getItem("hotelCustomers")
) || [];



// SAVE CUSTOMER DATA

function saveCustomers() {

    localStorage.setItem(
        "hotelCustomers",
        JSON.stringify(customers)
    );

}



// ==========================================
// NAVIGATION SYSTEM
// ==========================================

function showSection(section, element) {

    document.getElementById("dashboardSection").style.display = "none";

    document.getElementById("customersSection").style.display = "none";


    if (section === "dashboard") {

        document.getElementById("dashboardSection").style.display = "block";

    }

    else if (section === "customers") {

        document.getElementById("customersSection").style.display = "block";

        displayCustomers();

    }


    // ACTIVE MENU

    document.querySelectorAll(".menu li").forEach(item => {

        item.classList.remove("active");

    });


    element.classList.add("active");

}



// ==========================================
// OPEN CUSTOMER MODAL
// ==========================================

function openCustomerModal() {

    document.getElementById("customerModal").style.display = "flex";

}



// CLOSE CUSTOMER MODAL

function closeCustomerModal() {

    document.getElementById("customerModal").style.display = "none";

    document.getElementById("customerForm").reset();

    document.getElementById("customerId").value = "";

    document.getElementById("customerModalTitle").textContent =
        "Add Customer";

}



// ==========================================
// ADD / UPDATE CUSTOMER
// ==========================================

document.getElementById("customerForm").addEventListener(
    "submit",
    function(e) {

        e.preventDefault();


        const id = document.getElementById("customerId").value;

        const name = document.getElementById("customerName").value.trim();

        const email = document.getElementById("customerEmail").value.trim();

        const phone = document.getElementById("customerPhone").value.trim();

        const address = document.getElementById("customerAddress").value.trim();


        // CHECK DUPLICATE EMAIL

        const duplicateEmail = customers.some(customer =>

            customer.email.toLowerCase() === email.toLowerCase() &&

            String(customer.id) !== id

        );


        if (duplicateEmail) {

            alert("This email address already exists!");

            return;

        }


        // CHECK DUPLICATE PHONE

        const duplicatePhone = customers.some(customer =>

            customer.phone === phone &&

            String(customer.id) !== id

        );


        if (duplicatePhone) {

            alert("This phone number already exists!");

            return;

        }


        if (id) {

            // UPDATE CUSTOMER

            const customer = customers.find(
                customer => String(customer.id) === id
            );


            if (!customer) return;


            customer.name = name;

            customer.email = email;

            customer.phone = phone;

            customer.address = address;


            alert("Customer updated successfully!");

        }

        else {

            // ADD NEW CUSTOMER

            const newCustomer = {

                id: Date.now(),

                name: name,

                email: email,

                phone: phone,

                address: address

            };


            customers.push(newCustomer);


            alert("Customer added successfully!");

        }


        // SAVE AND UPDATE

        saveCustomers();

        displayCustomers();

        closeCustomerModal();

    }

);



// ==========================================
// DISPLAY CUSTOMERS
// ==========================================

function displayCustomers() {

    const tableBody = document.getElementById("customerTableBody");

    const search = document.getElementById("customerSearch").value.toLowerCase();


    tableBody.innerHTML = "";


    // SEARCH CUSTOMERS

    const filteredCustomers = customers.filter(customer =>

        customer.name.toLowerCase().includes(search) ||

        customer.email.toLowerCase().includes(search) ||

        customer.phone.includes(search)

    );


    // NO CUSTOMERS FOUND

    if (filteredCustomers.length === 0) {

        tableBody.innerHTML = `

            <tr>

                <td colspan="6" style="text-align:center;">

                    No customers found.

                </td>

            </tr>

        `;

    }


    // CREATE CUSTOMER TABLE ROWS

    filteredCustomers.forEach(customer => {

        const row = document.createElement("tr");


        const idCell = document.createElement("td");

        idCell.textContent = "CUS-" + customer.id;


        const nameCell = document.createElement("td");

        nameCell.textContent = customer.name;


        const emailCell = document.createElement("td");

        emailCell.textContent = customer.email;


        const phoneCell = document.createElement("td");

        phoneCell.textContent = customer.phone;


        const addressCell = document.createElement("td");

        addressCell.textContent = customer.address;


        const actionCell = document.createElement("td");


        // EDIT BUTTON

        const editButton = document.createElement("button");

        editButton.className = "edit-btn";

        editButton.innerHTML = '<i class="fas fa-edit"></i>';

        editButton.title = "Edit Customer";

        editButton.addEventListener("click", () => {

            editCustomer(customer.id);

        });


        // DELETE BUTTON

        const deleteButton = document.createElement("button");

        deleteButton.className = "customer-delete-btn";

        deleteButton.innerHTML = '<i class="fas fa-trash"></i>';

        deleteButton.title = "Delete Customer";

        deleteButton.addEventListener("click", () => {

            deleteCustomer(customer.id);

        });


        actionCell.appendChild(editButton);

        actionCell.appendChild(deleteButton);


        row.appendChild(idCell);

        row.appendChild(nameCell);

        row.appendChild(emailCell);

        row.appendChild(phoneCell);

        row.appendChild(addressCell);

        row.appendChild(actionCell);


        tableBody.appendChild(row);

    });


    updateCustomerDashboard();

}



// ==========================================
// EDIT CUSTOMER
// ==========================================

function editCustomer(id) {

    const customer = customers.find(customer => customer.id === id);


    if (!customer) return;


    document.getElementById("customerId").value = customer.id;

    document.getElementById("customerName").value = customer.name;

    document.getElementById("customerEmail").value = customer.email;

    document.getElementById("customerPhone").value = customer.phone;

    document.getElementById("customerAddress").value = customer.address;


    document.getElementById("customerModalTitle").textContent =
        "Edit Customer";


    openCustomerModal();

}



// ==========================================
// DELETE CUSTOMER
// ==========================================

function deleteCustomer(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this customer?"
    );


    if (confirmDelete) {

        customers = customers.filter(
            customer => customer.id !== id
        );


        saveCustomers();

        displayCustomers();


        alert("Customer deleted successfully!");

    }

}



// ==========================================
// CUSTOMER STATISTICS
// ==========================================

function updateCustomerDashboard() {

    document.getElementById("totalCustomers").textContent =
        customers.length;


    document.getElementById("registeredCustomers").textContent =
        customers.length;

}



// ==========================================
// INITIAL LOAD
// ==========================================

// DISPLAY ROOMS

displayRooms();

// DISPLAY CUSTOMER DATA

displayCustomers();

// Mobile Navigation Menu

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("active");

    const isExpanded = navMenu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isExpanded);

    menuToggle.textContent = isExpanded ? "✕" : "☰";

});


// Close Menu After Clicking a Link

const navLinks = document.querySelectorAll("#nav-menu a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// Smooth Scrolling

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// Back To Top Button

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// Dynamic Current Year

document.getElementById("current-year").textContent =
    new Date().getFullYear();

    // Education Section Scroll Animation

document.addEventListener("DOMContentLoaded", function () {

    const educationCard = document.querySelector(".education-card");

    if (!educationCard) return;

    educationCard.classList.add("education-hidden");

    const educationObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("education-show");
                educationObserver.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.2
    });

    educationObserver.observe(educationCard);

});

// Contact Form Functionality

document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (e) {

            e.preventDefault();

            const name = document.getElementById("name").value;
            const email = document.getElementById("email").value;
            const subject = document.getElementById("subject").value;
            const message = document.getElementById("message").value;

            const recipient = "your-email@gmail.com";

            const mailSubject = encodeURIComponent(subject);

            const mailBody = encodeURIComponent(
                "Name: " + name +
                "\nEmail: " + email +
                "\n\nMessage:\n" + message
            );

            const mailtoLink =
                "mailto:" + recipient +
                "?subject=" + mailSubject +
                "&body=" + mailBody;

            window.location.href = mailtoLink;

        });

    }

});

// CV Section Functionality

document.addEventListener("DOMContentLoaded", function () {

    const viewCV = document.querySelector(".view-btn");
    const downloadCV = document.querySelector(".download-btn");

    if (viewCV) {
        viewCV.addEventListener("click", function () {
            console.log("CV View Button Clicked");
        });
    }

    if (downloadCV) {
        downloadCV.addEventListener("click", function () {
            console.log("CV Download Button Clicked");
        });
    }

});