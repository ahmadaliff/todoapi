import express from "express";
import todoRoutes from "./routes/todo.js";
import { logger, errorHandler } from "./middlewares/todoMiddleware.js";

const app = express();
app.use(express.json());
app.use(logger);
app.use("/todos", todoRoutes);
app.use(errorHandler);

export default app;

if (process.env.NODE_ENV !== "test") {
  app.listen(3000, () => console.log("Server running on port 3000"));
}
