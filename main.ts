/**
 * Entry for "One-Star Review, Written by the Cat".
 * Emits the cat's review into entry.txt for the judge.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const stars = "★☆☆☆☆";
const complaint =
  "He bought a $400 chair, then sat in mine. My keyboard bed is warm, but he keeps typing on it.";
const review = `${stars} ${complaint}`;

// Gate guard: the review must stay a one-liner the judge can compare
// at a glance. Fail loudly here rather than at grading time.
function assertReviewLength(text: string, maxChars: number): void {
  if (text.trim().length === 0) {
    throw new Error("review must not be blank");
  }
  if (text.length > maxChars) {
    throw new Error(`review is ${text.length} chars, gate allows ${maxChars}`);
  }
}
assertReviewLength(review, 130);

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${review}\n`, "utf8");
process.stdout.write(`entry.txt written (${review.length} characters)\n`);
