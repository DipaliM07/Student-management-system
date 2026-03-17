let rollno =document.querySelector("#roll");
let studentname=document.querySelector("#name");
let course=document.querySelector("#course");
let studentList=document.querySelector("#studentList");
let students=[];

function addStudent()
{

     let roll = rollno.value;
     let name = studentname.value;
     let courseName = course.value;

    if(roll === "" || name === "" || courseName === ""){
      alert("Please fill all fields");
      return;
    }
    for(let i = 0; i < students.length; i++){
        if(students[i].roll === roll){
            alert("Roll number already exists!");
            return;
        }
    }
    let student =
    {
       roll: roll,
       name: name,
       course: courseName
    };

      students.push(student);

      document.querySelector("#listContainer").style.display = "block";

      displayStudents();
        saveData();

      rollno.value="";
      studentname.value="";
      course.value="";
}
function displayStudents() {

    studentList.innerHTML = "";

    for (let i = 0; i < students.length; i++) {

        let li = document.createElement("li");

        li.innerHTML = `
        <span>${students[i].roll}</span>
        <span>${students[i].name}</span>
        <span>${students[i].course}</span>
        <button onclick="deleteStudent(${i})">Remove</button>
        `;

        studentList.appendChild(li);
    }
}
   
function deleteStudent(index) {
    students.splice(index, 1);
    displayStudents();
    saveData();
}
function saveData(){
    localStorage.setItem("students", JSON.stringify(students));
}


function showStudents(){

    let data = localStorage.getItem("students");

    if(data){

        students = JSON.parse(data);

        document.querySelector("#listContainer").style.display = "block";

        displayStudents();
    }
}

showStudents();   
