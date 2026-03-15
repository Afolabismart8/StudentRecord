const express = require("express");
const app = express();
app.use(express.json());

app.get("/", (req,res) => {
    res.send("Hello World")
});

//in memory database
let students = [];
//GET ALL STUDENT
app.get ("/student", (req,res) => {
    return res.send(students)
});

//CREATE 
app.post ("/student" , (req,res) => {
    const {name, age, email, address } = req.body;

//Validation
    if (!name || !age || !email || !address) {
    return res.status(400).json ({Message: "All field required"});
 }
    const newstudent = {
        id: students.length +1,
        name,
         age,
          email,
           address
        };
    students.push(newstudent); 
    return res.status(200).json({Message:"Student successfully added"});

}); 
//GET STUDENT BY ID 
app.get ("/student/:id", (req,res)=> {
    const id = parseInt (req.params.id);
    const student =students.find(s => s.id === id);

//VALIDATION 
    if (!student) {
        return res.status(504).json({Message: "Student Not found"})
    }
   res.json(student);
})
//UPDATE
app.patch ("/student/:id", (req,res) => {
    const id = parseInt ( req.params.id);
    const student = students.find (s => s.id === id);
    if (!student) {
        return res.send(506).json({Message: "No Student Record Found "})
    };

    const { name, age , email, address} = req.body;
    student.name = name|| student.name;
    student.age = age || student.age;
    student.email = email|| student.email;
    student.address = address||student.address;

    res.json({Message: "Student Updated", student});
});

//DELETE
app.delete ("/student/:id" , (req,res) => {
    const id = parseInt (req.params.id);
    const index = students.findIndex(e => e.id === id);

    //VALIDATION
    if (index === -1) {
        return res.status(404).json({Message: "Student Not found"});
    }
    students.splice(index, 1);
    res.json({Message:"Student successfully deleted"});
});

const PORT = process.env.PORT || 3000;
app.listen (PORT, ()=> {
    console.log (`Server is running live on ${PORT}`)
});
