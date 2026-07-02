const addGrade = require("./module/add");
const readGrades = require("./module/read");
const updateGrade = require("./module/update");
const deleteGrade = require("./module/delete");

async function main() {
  await addGrade("Mahmode", "Math", 65);

  console.log(await readGrades());

  await updateGrade(1, 100);

  console.log(await readGrades());

  await deleteGrade(1);

  console.log(await readGrades());
}

main();
