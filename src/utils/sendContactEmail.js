export async function sendContactEmail({ name, email, message }) {
  // Uses EmailJS from the client (requires proper setup).
  // If you prefer not to use a 3rd-party service,
  // switch to a server endpoint (Node/Express) instead.

  const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
  const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
  const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    throw new Error(
      'EmailJS environment variables are missing. Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY in a .env file.'
    )
  }

  // Dynamically import to avoid loading in builds where it's not needed.
  const emailjs = await import('@emailjs/browser')

  return emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      from_name: name,
      from_email: email,
      message,
    },
    PUBLIC_KEY
  )
}

