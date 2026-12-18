export async function sendContactMessage(form, signal) {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();

  if (!accessKey) {
    throw new Error("Contact form is not configured.");
  }

  const name = form.name.trim();
  const email = form.email.trim();
  const message = form.message.trim();

  if (!name || !email || !message) {
    throw new Error("Please fill in all required fields.");
  }

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    signal,
    body: JSON.stringify({
      access_key: accessKey,
      subject: "New portfolio contact",
      name,
      email,
      company: form.company.trim(),
      service: form.service,
      message,
      botcheck: Boolean(form.botcheck),
    }),
  });

  const result = await response.json().catch(() => null);

  if (!response.ok || result?.success !== true) {
    if (response.status === 429) {
      throw new Error("Too many requests. Please try again later.");
    }

    throw new Error("Unable to send your message. Please try again.");
  }

  return result;
}
