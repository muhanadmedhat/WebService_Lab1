import express from 'express'

const app = express();
app.use(express.json());
let students = [
  { id: 1, name: "Muhanad", age: 23 },
  { id: 2, name: "Medhat", age: 20 },
  { id: 3, name: "Moataz", age: 18 },
  { id: 4, name: "Ahmed", age: 25 },
];
let courses = [
  { id: 1, title: 'OOP' },
  { id: 2, title: 'Database' }
];

app.get('/students', (req, res) => {
  const data = students.map(s => ({
    ...s,
    links: [
      { rel: "self", href: `/students/${s.id}`, method: "GET" },
      { rel: "delete", href: `/students/${s.id}`, method: "DELETE" },
    ]
  }));
  return res.json({ students: data });
});

app.post('/students', (req, res) => {
  if (!req.body.name || !req.body.age) {
    return res.status(400).json({ message: "name and age are required" })
  }
  const student = {
    id: students.length + 1,
    name: req.body.name,
    age: req.body.age
  }

  students.push(student);
  return res.status(201).json({ student })
})

app.get('/students/:id', (req, res) => {
  const student = students.find((s) => s.id === parseInt(req.params.id));
  if (!student) return res.status(404).json({ message: "Student not found" })
  return res.json({ student })
})

app.delete('/students/:id', (req, res) => {
  const student = students.find((s) => s.id === parseInt(req.params.id));
  if (!student) return res.status(404).json({ message: "Student not found" })
  students = students.filter((student) => student.id !== parseInt(req.params.id));
  return res.json({ student })
})

app.get('/courses', (req, res) => {
  return res.status(200).json({ courses });
})

app.post('/courses', (req, res) => {
  if (!req.body.title) {
    return res.status(400).json({ message: "title is required" })
  }
  const course = {
    id: courses.length + 1,
    title: req.body.title
  }
  courses.push(course);
  return res.status(201).json({ course })
})




app.listen(3000, () => {
  console.log(`Server is running on port 3000`)
})