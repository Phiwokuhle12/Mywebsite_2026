const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bcrypt = require("bcrypt");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "*Phiwokuhle12.",
    database: "SchoolDB"
});

db.connect(err => {
    if (err) {
        console.log("MySQL Connection Failed:");
        console.log(err);
    } else {
        console.log("Connected to MySQL");
    }
});

// REGISTER (hashed password)
app.post("/register", async (req, res) => {

    const {
        name,
        surname,
        id_number,
        gender,
        dob,
        age,
        email,
        username,
        password
    } = req.body;

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = `
        INSERT INTO students
        (name, surname, id_number, gender, dob, age, email, username, password)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

        db.query(
            sql,
            [name, surname, id_number, gender, dob, age, email, username, hashedPassword],
            (err, result) => {
                if (err) {
                    console.log(err);
                    res.send("Error");
                } else {
                    res.send("Student Registered Successfully (Password Secured)");
                }
            }
        );

    } catch (error) {
        console.log(error);
        res.send("Server error");
    }
});

// TEST ROUTE
app.get("/", (req, res) => {
    res.send("Backend is working");
});

// START SERVER
app.listen(3000, () => {
    console.log("Server running on port 3000");
});