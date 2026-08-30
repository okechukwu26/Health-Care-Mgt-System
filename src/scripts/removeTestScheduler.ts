// scripts/removeTestScheduler.ts
import "dotenv/config";
import { renewalQueue } from "../helper/renewalQueue";

async function main() {
  const removed = await renewalQueue.removeJobScheduler("renewal-sweep-test");
  console.log("Removed test scheduler:", removed);
  process.exit(0);
}

main();
