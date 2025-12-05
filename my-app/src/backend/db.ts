import type { Transaction } from "./types/transaction_type";
import path from "path";
import fs from "fs";

const filePath = path.join(__dirname, "data", "transaction_data.json");

export const transactions: Transaction[] = JSON.parse(
  fs.readFileSync(filePath, "utf-8")
);
