import "dotenv/config";
import app from "./app.js";
import { connectDb } from "./config/db.js";

const PORT = Number(process.env.PORT || 5000);

async function bootstrap() {
  try {
    await connectDb();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

bootstrap();
