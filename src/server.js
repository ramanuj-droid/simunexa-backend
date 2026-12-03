
import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import connectDB from "./config/db.js";

// ================= SERVER CONFIGURATION =================

const PORT = process.env.PORT || 5000;

// ================= START SERVER =================

const startServer = async () => {
  try {
    // Connect MongoDB first
    await connectDB();

    // Start Express server
    const server = app.listen(PORT, () => {
      console.log("--------------------------------------");
      console.log("       SimuNexa Backend Server");
      console.log("--------------------------------------");
      console.log(`Environment : ${process.env.NODE_ENV}`);
      console.log(`Port        : ${PORT}`);
      console.log(`API         : http://localhost:${PORT}/api`);
      console.log(
        `Health      : http://localhost:${PORT}/api/health`
      );
      console.log("--------------------------------------");
    });

    // Graceful shutdown
    const shutdown = (signal) => {
      console.log(`\n${signal} received. Closing server...`);

      server.close(async () => {
        const mongoose = await import("mongoose");

        await mongoose.default.connection.close();

        console.log("MongoDB connection closed.");
        process.exit(0);
      });
    };

    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
