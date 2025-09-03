# School Portal (Next.js + MySQL) - Plain CSS

## Quick setup

1. Copy `.env.example` to `.env.local` and fill your MySQL credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=school_portal
PORT=3000
```

2. Create the database and table using the SQL file (or run commands in your MySQL client):
```
mysql -u root -p < sql/create_db.sql
```

3. Install dependencies:
```
npm install
```

4. Run the dev server:
```
npm run dev
```

5. Visit:
- `http://localhost:3000/addSchool` to add a school
- `http://localhost:3000/showSchools` to view schools

## Notes
- Images are saved to `public/schoolImages` (works locally). For production hosting with read-only filesystem, use external storage (S3/Cloudinary).
- This project uses the Next.js App Router (`app/`).
