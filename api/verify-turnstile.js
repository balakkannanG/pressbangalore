export default async function handler(request, response) {
  response.setHeader("Cache-Control", "no-store");

  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ success: false, error: "Method not allowed." });
  }

  const token = request.body && request.body.token;
  if (typeof token !== "string" || token.length === 0 || token.length > 2048) {
    return response.status(400).json({ success: false, error: "Invalid verification token." });
  }

  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    return response.status(503).json({
      success: false,
      error: "Spam protection is not configured. Please try again later.",
    });
  }

  let verificationResponse;
  try {
    verificationResponse = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ secret, response: token }),
      },
    );
  } catch {
    return response.status(502).json({
      success: false,
      error: "Spam protection is temporarily unavailable. Please try again.",
    });
  }

  if (!verificationResponse.ok) {
    return response.status(502).json({
      success: false,
      error: "Spam protection is temporarily unavailable. Please try again.",
    });
  }

  let verification;
  try {
    verification = await verificationResponse.json();
  } catch {
    return response.status(502).json({
      success: false,
      error: "Spam protection is temporarily unavailable. Please try again.",
    });
  }

  if (verification.success !== true || verification.action !== "quote_form") {
    return response.status(403).json({
      success: false,
      error: "Human verification failed. Please complete the check and try again.",
    });
  }

  return response.status(200).json({ success: true });
}
