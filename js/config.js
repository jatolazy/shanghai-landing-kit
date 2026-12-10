/* Shanghai Landing Kit — configuration
   ------------------------------------------------------------------
   Forked this repo? You need a feedback destination. See "Feedback
   endpoint" below — never commit a naked email address.

   Optional: set repoUrl to your fork's GitHub URL to show a
   "report on GitHub" link inside the Help screen. Leave it as an
   empty string to hide that link.
   ------------------------------------------------------------------ */

/* Feedback endpoint
   ------------------------------------------------------------------
   FormSubmit.co supports "invisible emails": their site issues a
   random string that stands in for your address, so the real mailbox
   never appears in this file, in the page source, or in the network
   tab. Confirming the address once is what returns that string.

   How to get yours:
     1. POST any test form to https://formsubmit.co/<your@email>
        (or submit the app's form once with ONLY the line below
        rewritten to your own address).
     2. Open the confirmation email and click the link.
     3. That same email contains the random string. Paste it here
        instead of the address and commit only the string.

   To use a naked address anyway (not recommended), set
   `legacyEmail` instead — the code still accepts it, but it is
   visible to every visitor and to scrapers.

   IMPORTANT — activation is per domain. The token above is active
   on https://shanghai-landing-kit.app.workbuddy.host/ only. On
   https://jatolazy.github.io/ FormSubmit answers "This form needs
   Activation", so that host needs its own activation: submit the
   form there once, then click the link in the mail it sends.
   ------------------------------------------------------------------ */
window.SLK_CONFIG = {
  /* Random string from FormSubmit, e.g. "a1b2c3d4e5f6". Leave empty to
     disable the email fallback entirely (cloud writes still work). */
  feedbackToken: "37e6eae3efd0d82d6482054b12838d8e",
  /* Fallback for forks that haven't migrated. Keep "" in this repo. */
  legacyEmail: "",
  repoUrl: "https://github.com/jatolazy/shanghai-landing-kit",
  /* WorkBuddy Cloud Service — public config, safe to ship in front-end code.
     The server enforces an exact Origin match on publishableKey.

     Consequence worth knowing: the key is bound to the ORIGIN below, so on any
     other domain (for example the GitHub Pages mirror) cloud writes are
     rejected by design. There the FormSubmit fallback is the only path — which
     is why that domain must also be activated separately. Activation is per
     domain, not per address. */
  cloud: {
    endpoint: "https://shanghai-landing-kit.app.workbuddy.host",
    oauthRelayBaseUrl: "https://www.workbuddy.cn/v2/as/genie-baas/oauth",
    publishableKey: "wbpk_88zR7ALsVgeMpv95RHIXBM_oIpQn7wTEoO4lLhpHtmCzY8HLFKyqqWP"
  }
};
