"use server";

import pool from "@/lib/db";

export const serverAction = async (formData) => {
  const name = formData.get("name");
  const address = formData.get("address");
  const email = formData.get("message"); // using message input as email

  await pool.query(
    "INSERT INTO Info (name, address, email) VALUES (?, ?, ?)",
    [name, address, email]
  );
};
