let rollno = document.querySelector("#roll");
let studentname = document.querySelector("#name");
let course = document.querySelector("#course");
let studentList = document.querySelector("#studentList");

let students = [];
let editIndex = -1;

function addStudent() {

    let roll = rollno.value;
    let name = studentname.value;
    let courseName = course.value;

    if (roll === "" || name === "" || courseName === "") {
        alert("Please fill all fields");
        return;
    }

    if (editIndex === -1) {
        for (let s of students) {
            if (s.roll === roll) {
                alert("Roll number already exists!");
                return;
            }
        }
    }

   
    let student = { 
        roll: roll, 
        name: name, 
        course: courseName 
    };

    if (editIndex === -1) {
        students.push(student);        
    } else {
        students[editIndex] = student;
        editIndex = -1;
    }

    document.querySelector("#listContainer").style.display = "block";

    displayStudents();
    saveData();

    rollno.value = "";
    studentname.value = "";
    course.value = "";
}


function displayStudents() {

    studentList.innerHTML = "";

    for (let i = 0; i < students.length; i++) {

        let li = document.createElement("li");

        li.innerHTML = `
        <span>${students[i].roll}</span>
        <span>${students[i].name}</span>
        <span>${students[i].course}</span>
        <button onclick="editStudent(${i})">Edit</button>
        <button onclick="deleteStudent(${i})">Remove</button>
        `;

        studentList.appendChild(li);
    }
}


function editStudent(index) {
    rollno.value = students[index].roll;
    studentname.value = students[index].name;
    course.value = students[index].course;
    editIndex = index;
}


function deleteStudent(index) {
    students.splice(index, 1);
    displayStudents();
    saveData();
}


function searchStudent() {

    let text = document.querySelector("#search").value.toLowerCase();

    let filtered = students.filter(s =>
        s.roll.includes(text) ||
        s.name.toLowerCase().includes(text) ||
        s.course.toLowerCase().includes(text)
    );

    studentList.innerHTML = "";

    for (let s of filtered) {
        let li = document.createElement("li");
        li.innerHTML = `
            <span>${s.roll}</span>
            <span>${s.name}</span>
            <span>${s.course}</span>
        `;
        studentList.appendChild(li);
    }
}


function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}


function showStudents() {

    let data = localStorage.getItem("students");

    if (data) {
        students = JSON.parse(data);
        document.querySelector("#listContainer").style.display = "block";
        displayStudents();
    }
}

showStudents();