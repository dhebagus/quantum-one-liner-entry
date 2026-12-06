import { mkdirSync, writeFileSync } from "node:fs";

// One line spoken by a quantum computer: 53 qubits (Sycamore-scale),
// a 0.0002-second coherence window, one nosy photon, and the cat.
const line =
  "I held 53 qubits in perfect superposition for 0.0002 seconds, then one photon looked at me funny and I forgot my own name — while the cat still remembers where it buried all nine of its lives.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
