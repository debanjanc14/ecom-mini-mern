import app from "./app.js";
import connectDB from "./src/config/db.js";

const PORT = 5000;

const server = async () => {
  try {
    await connectDB(); 

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Failed to start server:", error);
  }
};

server();