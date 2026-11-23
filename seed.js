require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const User = require("./models/User");

// Creates a user only if no account with that email exists yet, so the script is safe to run again
const createIfMissing = async ({ email, role, ...rest }) => {
  email = email.toLowerCase();
  if (await User.exists({ email })) {
    console.log(`${role} already exists: ${email}`);
    return;
  }
  await User.create({ email, role, ...rest });
  console.log(`${role} created: ${email}`);
};

const seed = async () => {
  await connectDB();

  await createIfMissing({
    name: process.env.ADMIN_NAME || "Admin",
    email: process.env.ADMIN_EMAIL || "admin@ims.com",
    password: process.env.ADMIN_PASSWORD || "Admin@123",
    role: "admin",
  });

  // Demo intern with a known password, so the intern side can be tried right away
  await createIfMissing({
    name: "Demo Intern",
    email: "demo.intern@ims.com",
    password: "Intern@123",
    role: "intern",
    department: "Engineering",
  });

  await mongoose.disconnect();
};

seed().catch(async (error) => {
  console.error(`Seeding failed: ${error.message}`);
  await mongoose.disconnect();
  process.exit(1);
});
