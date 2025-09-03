import { NextResponse } from "next/server";
import path from "path";
import { promises as fs } from "fs";
import db from "../../../lib/db.js"; // relative import with .js extension

// GET all schools
export async function GET() {
  try {
    const [rows] = await db.query(
      "SELECT id, name, address, city, image FROM schools"
    );
    return NextResponse.json(rows);
  } catch (error) {
    console.error("GET /api/schools error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST a new school
export async function POST(req) {
  try {
    const formData = await req.formData();

    const name = formData.get("name");
    const address = formData.get("address");
    const city = formData.get("city");
    const state = formData.get("state");
    const contact = formData.get("contact");
    const email_id = formData.get("email_id");
    const file = formData.get("image");

    let imagePath = null;

    if (file && file.name) {
      const buffer = Buffer.from(await file.arrayBuffer());
      const fileName = `${Date.now()}_${file.name}`;
      const uploadDir = path.join(process.cwd(), "public", "schoolImages");

      await fs.mkdir(uploadDir, { recursive: true });
      const filePath = path.join(uploadDir, fileName);
      await fs.writeFile(filePath, buffer);

      imagePath = `/schoolImages/${fileName}`;
    }

    await db.query(
      "INSERT INTO schools (name, address, city, state, contact, email_id, image) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [name, address, city, state, contact, email_id, imagePath]
    );

    return NextResponse.json({ message: "School added successfully!" });
  } catch (error) {
    console.error("POST /api/schools error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
