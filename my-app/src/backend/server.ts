import express from "express";
import cors from "cors";

import authRouter from "./routes/auth_route";
import dashboardRouter from "./routes/dashboard_route";
import listingsRouter from "./routes/listings_route";
import messagingRouter from "./routes/messaging_route";
import notificationRouter from "./routes/notification_route";
import reviewRouter from "./routes/review_route";

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

// Mount routers
app.use("/api/auth", authRouter);
app.use("/api/dashboard", dashboardRouter);
app.use("/api/listings", listingsRouter);
app.use("/api/messaging", messagingRouter);
app.use("/api/notifications", notificationRouter);
app.use("/api/reviews", reviewRouter);

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
