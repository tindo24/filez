import db from "#db/client";
import { faker } from "@faker-js/faker";
import { createFolder } from "#db/queries/folders";
import { createFile } from "#db/queries/files";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  // TODO

  // Create 3 folders
  for (let i = 0; i < 3; i++) {
    const folder = await createFolder(faker.commerce.department());
    console.log(`Created folder: ${folder.name}`);

    // Create 5 files per folder
    for (let j = 0; j < 5; j++) {
      const file = await createFile({
        name: faker.system.fileName(),
        size: faker.number.int({ min: 100, max: 5000 }),
        folder_id: folder.id,
      });
      console.log(` Added file: ${file.name} (${file.size}KB)`);
    }
  }
}
