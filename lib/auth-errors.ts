/** Turns Supabase Auth errors into messages people can act on. An outage must not look like a wrong password. */
export function authMessage(error: { name: string; code?: string; message: string }) {
  if (error.name === "AuthRetryableFetchError") return "We can't reach the server right now. Please try again in a few minutes.";
  if (error.code === "invalid_credentials") return "Email or password is incorrect.";
  if (error.code === "email_not_confirmed") return "Confirm your email first. Check your inbox and spam folder for the link.";
  return error.message;
}
