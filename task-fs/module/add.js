const readgrades = require("./read");
const savegrade = require("./save");

async function addgrade(name, subject, grade) {
  if (!name || !subject || grade === undefined) {
    console.log("Invalid grades");
    return;
  }

  try {
    const grades = await readgrades();

    const exist = grades.find(
      (student) => student.name === name && student.subject === subject,
    );

    if (exist) {
      console.log("Student already exists.");
      return;
    }

    const newGrade = {
      id: grades.length === 0 ? 1 : grades[grades.length - 1].id + 1,
      name,
      subject,
      grade,
    };

    grades.push(newGrade);

    await savegrade(grades);

    console.log("Grade added successfully.");
  } catch (error) {
    console.log(`Error saving grade: ${error.message}`);
  }
}

module.exports = addgrade;
