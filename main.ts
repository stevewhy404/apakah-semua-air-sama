// Apakah semua air sama? — make.fun entry.
// Writes a one-line answer in Indonesian to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Tidak — air hujan gratis, air galon bayar, air mata paling mahal; sama-sama basah, beda tagihannya.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
