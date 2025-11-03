import { useEffect } from "react";
import { useState } from "react";
function Student() {
 const [student, setStudent] = useState({
 roll: 0,
 firstName: "",
 lastName: "",
 marks: 0,
 });
 const [studentData, setStudentData] = useState([]);
 const [editIndex, setEditIndex] = useState(null);
 const[above,setAbove]=useState(0);
 const[below,setBelow]=useState(0);

 useEffect(() => {
    const ab=studentData.filter((std) =>std.marks>80).length;
    const bl=studentData.filter((std) =>std.marks<40).length;
    setAbove(ab);
    setBelow(bl);
 },[studentData]
)

 const inputHandler = (e) => {
 const { name, value } = e.target;
 setStudent((oldStudent) => ({ ...oldStudent, [name]: value }));
 };
 const register_update = (e) => {
 e.preventDefault(); // to prevent page reload on form submit
 if (editIndex === null) {
 setStudentData((oldData) => [...oldData, student]);
 reset();
 }else{
 const updatedArray = [...studentData];
 updatedArray[editIndex] = student;
 setEditIndex(null);
 reset();
 setStudentData(updatedArray);
 }
 setAbove(studentData.filter((std)=> std.marks>80).length);
 setBelow(studentData.filter((std)=>std.marks<40).length);
 };
 const reset = () => {
 setStudent({
 roll: 0,
 firstName: "",
 lastName: "",
 marks: 0,
 });

 const above=studentData.filter((std)=> Number(std.marks)>80).length;
 alert(above)
 setAbove80Count(above);

 const below=studentData.filter((std)=> Number(std.marks)<40).length;
 alert(below)
 setAbove80Count(below);
 };

 const deleteStudent = (index) => {
 let remainingStudents = studentData.filter((std, i) => i != index);
 setStudentData(remainingStudents);
 alert("Student Deleted !");
 };
 const showStudent = (index) => {
 const showStudent = studentData.find((std, i) => index === i);
 setStudent(showStudent);
 setEditIndex(index);
 };

 return (
 <div>
 <h1>Student Registration</h1>
 <form onSubmit={register_update}>
 <label> Roll No</label>
 <input
 type="number"
 name="roll"
 value={student.roll}
 onChange={inputHandler}
 />
 <label> First Name</label>
 <input
 type="text"
 name="firstName"
 value={student.firstName}
 onChange={inputHandler}
 />
 <label> Last Name</label>
 <input
 type="text"
 name="lastName"
 value={student.lastName}
 onChange={inputHandler}
 />
 <label> Marks</label>
 <input
 type="number"
 name="marks"
 value={student.marks}
 onChange={inputHandler}
 />
 <button type="submit">
 {editIndex === null ? "Register" : "Update"}
 </button>
 </form>
 <br />
 {studentData.length > 0 ? (
    <div>

    
 <table border={1}>
 <thead>
 <tr>
 <th>#</th>
 <th>Roll</th>
 <th>First Name</th>
 <th>Last Name</th>
 <th>Marks</th>
 <th>Actions</th>
 </tr>
 </thead>
 <tbody>
 {studentData.map((std, index) => (
 <tr index={index}>
 <td>{index + 1}</td>
 <td>{std.roll}</td>
 <td>{std.firstName}</td>
 <td>{std.lastName}</td>
 <td>{std.marks}</td>
 <td>
 <button type="button" onClick={() => deleteStudent(index)}>
 Delete
 </button>
 </td>
 <td>
 <button type="button" onClick={() => showStudent(index)}>
 Show
 </button>
 </td>
 </tr>
 ))}
 </tbody>
 </table>
  <h1>Above 80 Count: {above}</h1>
 <h1>Below 40 Count:{below}</h1>
 </div>
 ) : (
 <h1>No Student Registered</h1>
 )}
 
 </div>
 );
}
export default Student;