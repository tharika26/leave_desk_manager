const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./models/User");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const seedUsers = async () => {
  try {
    // Clear existing users
    await User.deleteMany({});

    const users = [
      {
        firstName: "John",
        lastName: "Admin",
        email: "admin@leavedesk.com",
        password: "admin123",
        department: "HR",
        role: "admin",
        leaveBalance: { totalDays: 20, used: 0, remaining: 20 },
      },
      {
        firstName: "Sarah",
        lastName: "Manager",
        email: "manager@leavedesk.com",
        password: "manager123",
        department: "IT",
        role: "manager",
        leaveBalance: { totalDays: 20, used: 2, remaining: 18 },
      },
      {
        firstName: "Alice",
        lastName: "Employee",
        email: "alice@leavedesk.com",
        password: "alice123",
        department: "IT",
        role: "employee",
        leaveBalance: { totalDays: 20, used: 5, remaining: 15 },
      },
      {
        firstName: "Bob",
        lastName: "Employee",
        email: "bob@leavedesk.com",
        password: "bob123",
        department: "Finance",
        role: "employee",
        leaveBalance: { totalDays: 20, used: 0, remaining: 20 },
      },
      {
        firstName: "Carol",
        lastName: "Employee",
        email: "carol@leavedesk.com",
        password: "carol123",
        department: "Operations",
        role: "employee",
        leaveBalance: { totalDays: 20, used: 8, remaining: 12 },
      },
    ];

    const savedUsers = [];
    for (const userData of users) {
      const user = new User(userData);
      await user.save();
      savedUsers.push(user);
    }
    console.log("✅ Database seeded with 5 demo users");
    console.log("\n📧 Demo Credentials:");
    savedUsers.forEach((user) => {
      console.log(`${user.role.toUpperCase()} - ${user.email} : password`);
    });

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
};

seedUsers();
