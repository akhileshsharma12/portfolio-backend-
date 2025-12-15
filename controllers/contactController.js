const pool = require("../config/db");

exports.createContact = async (req, res) => {
  try {
    const { fullname, email, message } = req.body;

    if (!fullname || !email || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const query = `
      INSERT INTO contacts (full_name, email, message)
      VALUES ($1, $2, $3)
      RETURNING *;
    `;

    const values = [fullname, email, message];

    const result = await pool.query(query, values);

    res.status(201).json({
      success: true,
      message: "Message sent successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getContact = async (req,res) => {
    try {
        const result =  await pool.query('SELECT * FROM contacts ORDER BY created_at DESC');
        res.status(200).json({
            data: result.rows,
        })
    }
    catch(error) {
        console.log(error);
        res.status(500).json({ message: "Internal Server error" });
    }
}