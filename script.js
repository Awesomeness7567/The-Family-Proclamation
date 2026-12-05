function toggleChallengePlanner() {
  const planner = document.getElementById("challenge-planner");
  const button = document.querySelector("[aria-controls='challenge-planner']");
  if (!planner || !button) return;

  const isHidden = planner.classList.toggle("hidden");
  button.setAttribute("aria-expanded", String(!isHidden));
  if (!isHidden) planner.querySelector("input")?.focus();
}

function toggleReminderField() {
  const checkbox = document.getElementById("reminder-opt-in");
  const field = document.getElementById("reminder-field");
  if (!checkbox || !field) return;
  field.classList.toggle("hidden", !checkbox.checked);
  if (checkbox.checked) document.getElementById("reminder-email")?.focus();
}

function saveChallenge() {
  const challenge = document.querySelector("input[name='challenge']:checked")?.value;
  const plan = document.getElementById("commitment-plan")?.value.trim();
  const wantsReminder = document.getElementById("reminder-opt-in")?.checked;
  const email = document.getElementById("reminder-email")?.value.trim();
  const status = document.getElementById("challenge-status");
  const saved = document.getElementById("saved-challenge");

  if (!plan) {
    status.textContent = "Add a simple plan so your commitment is easy to follow through on.";
    document.getElementById("commitment-plan")?.focus();
    return;
  }
  if (wantsReminder && !email) {
    status.textContent = "Add your email address if you would like a reminder drafted.";
    document.getElementById("reminder-email")?.focus();
    return;
  }
  if (wantsReminder && !email.includes("@")) {
    status.textContent = "Please enter a valid email address for your reminder.";
    document.getElementById("reminder-email")?.focus();
    return;
  }

  const commitment = { challenge, plan, email: wantsReminder ? email : "", savedAt: new Date().toISOString() };
  localStorage.setItem("familyChallenge", JSON.stringify(commitment));
  status.textContent = "Your weekly commitment is saved on this device.";
  saved.classList.remove("hidden");
  saved.innerHTML = `<strong>${escapeHtml(challenge)}</strong><br><span>${escapeHtml(plan)}</span>`;

  if (wantsReminder) {
    const subject = encodeURIComponent(`My weekly family challenge: ${challenge}`);
    const body = encodeURIComponent(`This week's family challenge: ${challenge}\n\nMy plan: ${plan}\n\nI can do this one small step at a time.`);
    saved.insertAdjacentHTML("beforeend", `<a class="button reminder-button" href="mailto:${encodeURIComponent(email)}?subject=${subject}&body=${body}">Open my reminder email</a>`);
  }
}

function escapeHtml(value) {
  const div = document.createElement("div");
  div.textContent = value;
  return div.innerHTML;
}
