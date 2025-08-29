const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

app.post("/bfhl", (req, res) => {
  try {
    const { data } = req.body;

    if (!Array.isArray(data)) {
      return res.status(400).json({ is_success: false, message: "Invalid input" });
    }

    let even_numbers = [];
    let odd_numbers = [];
    let alphabets = [];
    let special_characters = [];
    let sum = 0;
    let lettersOnly = [];

    data.forEach(item => {
        if (!isNaN(item) && item.trim() !== "") {
        // number
            const num = parseInt(item);
            sum += num;
            if (num % 2 === 0) {
                even_numbers.push(item);
            } 
            else {
            odd_numbers.push(item);
            }
        } 
        else if (/^[a-zA-Z]+$/.test(item)) {
        // alphabets
            alphabets.push(item.toUpperCase());
            lettersOnly.push(item);
        } 
            else {
        // special characters
                special_characters.push(item);
            }
        }
    );

    // build alternating caps reverse string
    let concatString = lettersOnly.join("");
    concatString = concatString.split("").reverse().map((ch, i) =>
        i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()
    ).join("");

    res.json({
      is_success: true,
      user_id: "john_doe_17091999",   // replace with your name + dob
      email: "john@xyz.com",          // replace with yours
      roll_number: "ABCD123",         // replace with yours
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: sum.toString(),
      concat_string: concatString
    });

  } catch (error) {
    res.status(500).json({ is_success: false, message: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
