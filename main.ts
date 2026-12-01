import { writeFileSync, mkdirSync } from "node:fs";

function main() {
  // One-line human excuse for missing a deadline, under 120 chars
  // Must be funny, concrete, sound like something a real person would say
  const message = "My cat sat on the keyboard and committed 'wip' to production — I'm currently negotiating the rollback.";

  const outputDir = "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(`${outputDir}/entry.txt`, message, "utf-8");
  console.log("Entry written:", message);
}

main();