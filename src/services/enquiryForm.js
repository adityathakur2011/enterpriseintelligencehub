function setError(id, message) {
  const error = document.getElementById(`error-${id}`);
  const control = document.getElementById(id === "topics" ? "topics-fieldset" : id);
  if (!error) return;
  if (message) {
    error.textContent = message;
    error.classList.remove("hidden");
    if (control) {
      control.setAttribute("aria-invalid", "true");
      control.setAttribute("aria-describedby", `error-${id}`);
    }
  } else {
    error.textContent = "";
    error.classList.add("hidden");
    if (control) control.removeAttribute("aria-invalid");
  }
}

/**
 * Validates the executive enquiry form in the browser.
 * Nothing is transmitted. An Express endpoint can be attached here later.
 */
export function handleEnquirySubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const fullNameInput = form.querySelector("#full-name");
  const emailInput = form.querySelector("#business-email");
  const orgInput = form.querySelector("#organisation");
  const roleInput = form.querySelector("#role");
  const challengeInput = form.querySelector("#challenge");
  const consentInput = form.querySelector("#consent");
  const statusBox = form.querySelector("#form-status");
  const topicCheckboxes = form.querySelectorAll('input[name="topics"]');

  const fullName = fullNameInput.value.trim();
  const email = emailInput.value.trim();
  emailInput.value = email;
  const organisation = orgInput.value.trim();
  const role = roleInput.value.trim();
  const challenge = challengeInput.value.trim();
  const checkedTopics = form.querySelectorAll('input[name="topics"]:checked');
  let firstInvalid = null;

  if (!fullName) {
    setError("full-name", "Please enter your full name.");
    firstInvalid = firstInvalid || fullNameInput;
  } else {
    setError("full-name", "");
  }

  if (!email || !emailInput.checkValidity()) {
    setError("business-email", "Please enter a valid business email address.");
    firstInvalid = firstInvalid || emailInput;
  } else {
    setError("business-email", "");
  }

  if (!organisation) {
    setError("organisation", "Please enter your organisation name.");
    firstInvalid = firstInvalid || orgInput;
  } else {
    setError("organisation", "");
  }

  if (!role) {
    setError("role", "Please enter your role.");
    firstInvalid = firstInvalid || roleInput;
  } else {
    setError("role", "");
  }

  if (!checkedTopics.length) {
    setError("topics", "Please select at least one topic you would like to discuss.");
    firstInvalid = firstInvalid || topicCheckboxes[0];
  } else {
    setError("topics", "");
  }

  if (!challenge) {
    setError("challenge", "Please share a brief note on your challenge or objective.");
    firstInvalid = firstInvalid || challengeInput;
  } else {
    setError("challenge", "");
  }

  if (!consentInput.checked) {
    setError("consent", "Please confirm consent so we can review and respond to your enquiry.");
    firstInvalid = firstInvalid || consentInput;
  } else {
    setError("consent", "");
  }

  if (firstInvalid) {
    statusBox.textContent = "";
    statusBox.classList.add("hidden");
    firstInvalid.focus();
    return;
  }

  statusBox.textContent =
    "All required fields passed validation. Backend submission is pending configuration—no enquiry has been transmitted yet.";
  statusBox.classList.remove("hidden");
}
