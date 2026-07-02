const { writeFile } = require("fs").promises;
const path = require("path");

const filepath = path.join(__dirname, "../data/grades.json");

async function savegrade(grades) {
  try {
    await writeFile(filepath, JSON.stringify(grades, null, 2));
  } catch (error) {
    console.log(`Error saving grades: ${error.message}`);
  }
}

module.exports = savegrade;
