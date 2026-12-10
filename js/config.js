/* Shanghai Landing Kit — configuration
   ------------------------------------------------------------------
   Forked this repo? Change feedbackEmail below to receive feedback
   yourself. FormSubmit.co forwards form submissions to that address
   with no backend required. After the first real submission, check
   your inbox and click the confirmation link once to activate it.

   Optional: set repoUrl to your fork's GitHub URL to show a
   "report on GitHub" link inside the Help screen. Leave it as an
   empty string to hide that link.
   ------------------------------------------------------------------ */
window.SLK_CONFIG = {
  feedbackEmail: "jatolazy@agent.qq.com",
  repoUrl: "https://github.com/jatolazy/shanghai-landing-kit",
  /* WorkBuddy Cloud Service — public config, safe to ship in front-end code.
     The server enforces an exact Origin match on publishableKey. */
  cloud: {
    endpoint: "https://shanghai-landing-kit.app.workbuddy.host",
    oauthRelayBaseUrl: "https://www.workbuddy.cn/v2/as/genie-baas/oauth",
    publishableKey: "wbpk_88zR7ALsVgeMpv95RHIXBM_oIpQn7wTEoO4lLhpHtmCzY8HLFKyqqWP"
  }
};
