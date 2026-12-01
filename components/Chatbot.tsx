import Script from "next/script";

/**
 * The "Ask Sanad" assistant. This is the university's own hosted widget,
 * loaded with the same public embed settings the live homepage uses.
 * Set NEXT_PUBLIC_DISABLE_CHATBOT=1 to leave it out (e.g. for offline work).
 */
export function Chatbot() {
  if (process.env.NEXT_PUBLIC_DISABLE_CHATBOT === "1") return null;

  return (
    <>
      <div id="aiu-chatbot-widget"></div>
      <Script
        src="https://events.aiu.edu.kw/aichatbot/embed.js"
        strategy="afterInteractive"
        data-api-url="https://events.aiu.edu.kw/aichatbot/api/chat"
        data-api-key="4bdf5f73a2c84c1f9e5da7d8e183f95c"
        data-site-name="AIU"
        data-site-url="https://www.aiu.edu.kw"
        data-site-context="American International University Kuwait, admissions, academics, campus news, events, student services."
      />
    </>
  );
}
