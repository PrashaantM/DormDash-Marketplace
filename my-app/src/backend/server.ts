// Install packages:
// npm install express cors
// npm install -D @types/express @types/cors ts-node typescript @types/node

import express from "express";
import cors from "cors";
import dashboardRoutes from "./routes/dashboard_route";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/dashboard", dashboardRoutes);

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
