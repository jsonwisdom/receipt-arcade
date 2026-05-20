#!/usr/bin/env node
import fs from "fs";

const cmd = process.argv[2];
const statePath = ".receipt-arcade/state.json";

function ensureState() {
  if (!fs.existsSync(".receipt-arcade")) fs.mkdirSync(".receipt-arcade");
  if (!fs.existsSync(statePath)) {
    fs.writeFileSync(statePath, JSON.stringify({
      current_vibe: "Recovering Chaos Goblin",
      cozy_mode: false,
      active_quest: "README_RESCUE",
      tiny_wins: []
    }, null, 2));
  }
}

if (cmd === "init") {
  ensureState();
  console.log("🫶 Sister Stack linked.\nThis project is now under Cozy Protection.");
}

else if (cmd === "scan") {
  ensureState();
  const hasReadme = fs.existsSync("README.md");
  console.log(`✨ Reading your repo vibes...\n\nREADME: ${hasReadme ? "detected 🧾" : "lonely and missing"}\n\nYour creativity is top-tier; your systems just need a little support.`);
}

else if (cmd === "quest") {
  ensureState();
  console.log("🌱 Tiny Win Quest: README Rescue\n\nCreate ONE README.md with:\n- what this project does\n- how to run it\n- what broke last\n\nEstimated emotional relief: 22%");
}

else if (cmd === "check") {
  ensureState();
  if (fs.existsSync("README.md")) {
    const state = JSON.parse(fs.readFileSync(statePath));
    state.cozy_mode = true;
    if (!state.tiny_wins.includes("Added README")) state.tiny_wins.push("Added README");
    fs.writeFileSync(statePath, JSON.stringify(state, null, 2));
    console.log("🧾 Receipt Acquired!\n\nREADME detected.\n✨ Cozy Mode unlocked.");
  } else {
    console.log("Oh! We didn't see the README yet.\nNo worries — you're not behind, you're just building. ✨");
  }
}

else if (cmd === "status") {
  ensureState();
  const state = JSON.parse(fs.readFileSync(statePath));
  console.log(`✨ Cozy Operator Status
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
💅 Current Vibe: ${state.current_vibe}
🫶 Sister Stack: ${state.cozy_mode ? "Stabilizing" : "Initializing"}
📚 Future-Self: ${state.cozy_mode ? "ACTIVE" : "WARMING UP"}

🧾 Tiny Wins:
${state.tiny_wins.map(w => "- " + w).join("\n") || "- Waiting for first receipt"}

🌱 Active Quest: ${state.active_quest}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
}

else {
  console.log("✨ Receipt Arcade\n\nUse:\nreceipt-arcade init\nreceipt-arcade scan\nreceipt-arcade quest\nreceipt-arcade check\nreceipt-arcade status");
}
