// Toggle password visibility
function togglePassword(inputId, icon) {
    const input = document.getElementById(inputId);
    if (input.type === "password") {
        input.type = "text";
        icon.classList.replace("fa-eye","fa-eye-slash");
    } else {
        input.type = "password";
        icon.classList.replace("fa-eye-slash","fa-eye");
    }
}

// Show register/login forms
function showRegister() {
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("registerBox").classList.remove("hidden");
}

function showLogin() {
    document.getElementById("registerBox").classList.add("hidden");
    document.getElementById("loginBox").classList.remove("hidden");
}

// Show main menu
document.getElementById("loginBtn").onclick = () => showMainMenu();
document.getElementById("registerBtn").onclick = () => {
    alert("Registered successfully!");
    showLogin();
};

function showMainMenu() {
    document.getElementById("authSection").classList.add("hidden");
    document.getElementById("mainMenu").classList.remove("hidden");
    hideAllTabs();
}

// Tabs
function showSection(id) {
    hideAllTabs();
    document.getElementById(id).classList.remove("hidden");
}

function hideAllTabs() {
    document.querySelectorAll(".tab-content").forEach(tab => tab.classList.add("hidden"));
}

// Logout
function logout() {
    document.getElementById("mainMenu").classList.add("hidden");
    document.getElementById("authSection").classList.remove("hidden");
}

// CRUD
let students = [];

function addStudent() {
    const id = document.getElementById("studentId").value;
    const name = document.getElementById("studentName").value;
    const course = document.getElementById("studentCourse").value;
    const year = parseInt(document.getElementById("studentYear").value);
    const age = document.getElementById("studentAge").value;

    if(!id || !name || !course || !year || !age) return alert("Fill all fields!");
    if(year < 1 || year > 4) return alert("Year Level must be 1-4!");

    students.push({id, name, course, year, age});
    alert("Student added!");
    clearAddFields();
    updateViewTable();
}

function clearAddFields() {
    document.getElementById("studentId").value = "";
    document.getElementById("studentName").value = "";
    document.getElementById("studentCourse").value = "";
    document.getElementById("studentYear").value = "";
    document.getElementById("studentAge").value = "";
}

function updateViewTable() {
    const tbody = document.getElementById("studentTable");
    tbody.innerHTML = "";
    students.forEach(s => {
        tbody.innerHTML += `<tr>
            <td>${s.id}</td>
            <td>${s.name}</td>
            <td>${s.course}</td>
            <td>${s.year}</td>
            <td>${s.age}</td>
        </tr>`;
    });
}

function searchStudent() {
    const query = document.getElementById("searchInput").value.toLowerCase();
    const tbody = document.getElementById("searchResults");
    tbody.innerHTML = "";
    students.filter(s => s.id.toLowerCase()===query || s.name.toLowerCase().includes(query))
    .forEach(s => {
        tbody.innerHTML += `<tr>
            <td>${s.id}</td>
            <td>${s.name}</td>
            <td>${s.course}</td>
            <td>${s.year}</td>
            <td>${s.age}</td>
        </tr>`;
    });
}

function updateStudent() {
    const id = document.getElementById("updateId").value;
    const course = document.getElementById("updateCourse").value;
    const yearInput = document.getElementById("updateYear").value;
    const age = document.getElementById("updateAge").value;

    const student = students.find(s => s.id === id);
    if(!student) return alert("Student not found!");

    if(yearInput) {
        const year = parseInt(yearInput);
        if(year <1 || year>4) return alert("Year Level must be 1-4!");
        student.year = year;
    }
    if(course) student.course = course;
    if(age) student.age = age;

    alert("Student updated!");
    updateViewTable();
}

function deleteStudent() {
    const id = document.getElementById("deleteId").value;
    const index = students.findIndex(s=>s.id===id);
    if(index===-1) return alert("Student not found!");
    students.splice(index,1);
    alert("Student deleted!");
    updateViewTable();
}