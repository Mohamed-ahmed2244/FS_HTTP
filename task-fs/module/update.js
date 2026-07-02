const readgrades = require("./read");
const savegrade = require("./save");

async function updategrade(id, grade) {
  if (grade === undefined) {
    console.log("Grade is missing.");
    return;
  }

  try {
    const grades = await readgrades();

    const student = grades.find((student) => student.id === Number(id));
    if (!student) {
      console.log("Grade not found.");
      return;
    }

    student.grade = grade;

    await savegrade(grades);

    console.log("Grade updated successfully.");
  } catch (error) {
    console.log(`Error saving updated grade: ${error.message}`);
  }
}

module.exports = updategrade;
