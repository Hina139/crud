import express from 'express';


const app = express();
app.use(express.json());
let users=
[
    {
        "id": 1,
        "first_name": "Hina",
        "last_name": "Akbar",
        "email": "hina@gmail.com",
        "gender": "Female"
    },
    {
        "id": 2,
        "first_name": "Tahir",
        "last_name": "khan",
        "email": "tahir@gmail.com",
        "gender": "Male"
    },
    {
        "id": 3,
        "first_name": "Zeeeshan",
        "last_name": "Rana",
        "email": "zeeshan@gmail.com",
        "gender": "Male"
    },
    {
        "id": 4,
        "first_name": "Vaniya",
        "last_name": "Warshaw",
        "email": "wania@gmail.com",
        "gender": "Female"
    },
    {
        "id": 5,
        "first_name": "Moiz",
        "last_name": "Gazi",
        "email": "moiz@gmail.com",
        "gender": "Male"
    },
    {
        "id": 6,
        "first_name": "Rania",
        "last_name": "Farren",
        "email": "rania@gmail.com",
        "gender": "Female"
    }
    ]

app.get('/users', (req, res) => {
    res.json(users);
});
app.get('/users/:id', (req, res) => {
    let id=Number(req.params.id);
    let user =users.find((user)=>user.id===id);

    res.json(user);
});

app.post('/users', (req, res) => {
    let newuser=req.body;
     if (!newuser.id || !newuser.first_name || !newuser.email || !newuser.gender) {
    return res.json({ error: "Fields should not be empty" });
  }
  if (!newuser.email.includes("@")) {
    return res.json({ error: "Email must include '@'" });
  }
  if (newuser.id <= 0) {
    return res.json({ error: "ID must be greater than 0" });
  }
    users.push(newuser);
    res.json(users);
});
app.put('/users/:id', (req, res) => {
  let id = Number(req.params.id);
  let index = users.findIndex(u => u.id === id);

  if (index === -1) return res.json({ message: "User not found" });

  let updatedUser = req.body;

  if (!updatedUser.id || !updatedUser.first_name || !updatedUser.email || !updatedUser.gender)
    return res.json({ error: "Fields should not be empty" });
  if (!updatedUser.email.includes("@")) return res.json({ error: "Email must include '@'" });
  if (updatedUser.id <= 0) return res.json({ error: "ID must be greater than 0" });

  users[index] = updatedUser;
  res.json(users);
});
app.delete('/users/:id', (req, res) => {
  let id = Number(req.params.id);
let userExists = users.some(u => u.id === id);

  if (!userExists) return res.json({ message: "User not found" });

  users = users.filter(u => u.id !== id);
  res.json({ message: `User with ID ${id} deleted`, users });
});

app.listen(4001, () => {
    console.log("working properly on server 4001");
});
