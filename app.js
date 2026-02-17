import express from "express";
const app = express();
export default app;

import employeesRouter from "#api/employees";
// Parsing middleware
app.use(express.json());

// Routing middleware

app.get("/", (req, res) => {
  res.send("Hello employees!");
});

// Employees Router
app.use("/employees", employeesRouter);
// Catch-all error-handling middleware
app.use((err, req, res, next) => {
  res.status(500).send("Sorry! Something went wrong :(");
});
