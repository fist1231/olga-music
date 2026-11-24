// Checks the contact form before sending. Returns { field: "message" } for each problem.
export function validate(values) {
  const errors = {};
  if (!values.name?.trim()) errors.name = "Enter your name.";
  const email = values.email?.trim() ?? "";
  if (!email) errors.email = "Enter your email so Olga can reply.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter an email address like name@example.com.";
  const phone = values.phone?.trim() ?? "";
  if (phone && phone.replace(/\D/g, "").length < 10) errors.phone = "Enter a 10-digit phone number, or leave it blank.";
  return errors;
}
