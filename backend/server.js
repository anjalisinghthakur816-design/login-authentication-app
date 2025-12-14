const express = require("express");
const fs = require("fs");
const cors = require("cors");


const app = express();
app.use(express.json());
app.use(cors());


const USERS_FILE = "./users.json";


// Register
app.post("/register", (req, res) => {
const { username, password } = req.body;


if (!username || !password) {
return res.status(400).json({ message: "All fields required" });
}


const users = JSON.parse(fs.readFileSync(USERS_FILE));
const userExists = users.find(u => u.username === username);


if (userExists) {
return res.status(400).json({ message: "User already exists" });
}


users.push({ username, password });
fs.writeFileSync(USERS_FILE, JSON.stringify(users));


res.json({ message: "Registration successful" });
});


// Login
app.post("/login", (req, res) => {
const { username, password } = req.body;
const users = JSON.parse(fs.readFileSync(USERS_FILE));


const user = users.find(
u => u.username === username && u.password === password
);


if (!user) {
return res.status(401).json({ message: "Invalid credentials" });
}


res.json({ message: "Login successful" });
});


app.listen(5000, () => {
console.log("Backend running on http://localhost:5000");
});