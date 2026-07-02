const readgrade = require("./read");
const savegrade = require("./save");

async function deletegrade(id) {
  try {
    const grades = await readgrade();
    const index = grades.findIndex((grade) => grade.id === id);

    if (index === -1) {
      console.log("  grade not found.");
      return;
    }

    grades.splice(index, 1);

    await savegrade(grades);
    console.log("grade deleted.");
  } catch (error) {
    console.log(` Error deleting grade: ${error.message}`);
  }
}

module.exports = deletegrade;
