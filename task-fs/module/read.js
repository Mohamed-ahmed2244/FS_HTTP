const { readFile } = require("fs").promises;
const path = require("path");

const filepath = path.join(__dirname, "../data/grades.json");

async function readgrades() {
  try {
    const data = await readFile(filepath, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.log(`Error: ${error.message}`);
    return [];
  }
}

module.exports = readgrades;
