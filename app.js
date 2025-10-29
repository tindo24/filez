import express from "express";
import filesRouter from "#api/filesRoutes";
import foldersRouter from "#api/folderRoutes";

const app = express();
app.use(express.json());

// Routes
app.use("/files", filesRouter);
app.use("/folders", foldersRouter);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Sorry! Something went wrong :(");
});

export default app;
