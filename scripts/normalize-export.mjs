import { readdir, rename, rmdir } from "node:fs/promises";
import path from "node:path";

// Next 16.4.6 uses Windows path separators in nested segment filenames.
// The client requests the same dot-separated names as a Linux export.
async function normalizeSegments(directory, prefix) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const source = path.join(directory, entry.name);
    const destination = prefix + "." + entry.name;
    if (entry.isDirectory()) {
      await normalizeSegments(source, destination);
    } else {
      await rename(source, destination);
    }
  }
  await rmdir(directory);
}

async function visit(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === "_next") continue;
    const child = path.join(directory, entry.name);
    if (entry.name.startsWith("__next.")) {
      await normalizeSegments(child, child);
    } else {
      await visit(child);
    }
  }
}

if (process.platform === "win32") await visit("out");
