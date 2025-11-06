// pnpm add tsx
// pnpm tsx helper/INITDATABASEUSER.ts
// to generate data in database
import "dotenv/config";
import prisma from "@/lib/db";
import fs from "fs";
import csv from "csv-parser";

interface CSVRow {
  username?: string;
  password?: string;
  group?: string;
  role?: string;
}

async function main() {
  const filePath = "./helper/users.csv";
  const rows: CSVRow[] = [];

  await new Promise<void>((resolve, reject) => {
    fs.createReadStream(filePath)
      .pipe(csv())
      .on("data", (data) => rows.push(data))
      .on("end", () => resolve())
      .on("error", (err) => reject(err));
  });

  console.log(`Loaded ${rows.length} rows from CSV`);

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];

    if (!row.username || !row.password || !row.group) {
      console.warn(
        `Skipping row ${i + 1} — missing required data`,
        row
      );
      continue;
    }

    const username = row.username.trim();
    const password = row.password.trim();
    const groupName = row.group.trim();
    const role = row.role?.trim() || "USER";

    //  create group if it dont have
    let group = await prisma.group.findUnique({
      where: { name: groupName },
    });

    if (!group) {
      group = await prisma.group.create({
        data: { name: groupName },
      });
      console.log(`- Created group: ${groupName} -`);
    }

    // create user if it dont have
    const existingUser = await prisma.user.findUnique({
      where: { username },
    });

    if (!existingUser) {
      await prisma.user.create({
        data: {
          username,
          password,
          role,
          groupId: group.id,
        },
      });
      console.log(`Created user: ${username} (Group: ${groupName})`);
    } else {
      console.log(`User already exists: ${username}`);
    }
  }

  console.log("Import completed!");

}

main()
  .catch((err) => {
    console.error("Import failed:", err);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
