let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = -1;

function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

function addStudent() {

    let name = document.getElementById("studentName").value;
    let gender = document.getElementById("gender").value;

    if (name === "" || gender === "") {
        alert("Please fill all fields");
        return;
    }

    students.push({
        name: name,
        gender: gender,
        attendance: "Absent"
    });

    saveData();
    displayStudents();
    clearForm();
}

function editStudent(index) {

    editIndex = index;

    document.getElementById("studentName").value = students[index].name;
    document.getElementById("gender").value = students[index].gender;

    document.getElementById("updateBtn").style.display = "block";
}

function updateStudent() {

    if (editIndex === -1) return;

    let name = document.getElementById("studentName").value;
    let gender = document.getElementById("gender").value;

    if (name === "" || gender === "") {
        alert("Please fill all fields");
        return;
    }

    students[editIndex].name = name;
    students[editIndex].gender = gender;

    saveData();
    displayStudents();
    clearForm();

    document.getElementById("updateBtn").style.display = "none";
    editIndex = -1;

    alert("Student Updated Successfully!");
}

function clearForm() {
    document.getElementById("studentName").value = "";
    document.getElementById("gender").value = "";
}

function deleteStudent(index) {

    if (confirm("Are you sure?")) {
        students.splice(index, 1);
        saveData();
        displayStudents();
    }
}

function markPresent(index) {
    students[index].attendance = "Present";
    saveData();
    displayStudents();
}

function markAbsent(index) {
    students[index].attendance = "Absent";
    saveData();
    displayStudents();
}

function displayStudents() {

    let list = document.getElementById("studentList");
    list.innerHTML = "";

    students.forEach((student, index) => {

        list.innerHTML += `
            <div class="col-md-4 mb-3">
                <div class="card p-3 shadow student-card">

                    <h5>${student.name}</h5>
                    <p>Gender: <b>${student.gender}</b></p>
                    <p>Status: <b>${student.attendance}</b></p>

                    <button class="btn btn-success btn-sm"
                        onclick="markPresent(${index})">
                        Present
                    </button>

                    <button class="btn btn-warning btn-sm"
                        onclick="markAbsent(${index})">
                        Absent
                    </button>

                    <button class="btn btn-info btn-sm"
                        onclick="editStudent(${index})">
                        Edit
                    </button>

                    <button class="btn btn-danger btn-sm"
                        onclick="deleteStudent(${index})">
                        Delete
                    </button>

                </div>
            </div>
        `;
    });
}

displayStudents();