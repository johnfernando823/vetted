// VettedTrain site settings.
window.VETTED_CONFIG = {
  // The web app URL from Google Apps Script (see README). Both forms send here, and the script
  // saves each sign-up to the "Vetted Sign-ups" Google Sheet and emails team@vettedtrain.com.
  // Leave empty to switch the forms off: they then say "not connected" instead of sending.
  formEndpoint: "https://script.google.com/macros/s/AKfycbyH2XCNgKXunmnPq2H2Yof76q5oaECSlCbSuw6LCsgpo4W4xsTeda5CdcJwV5J09Pay/exec",

  // Shown to people if a submission fails.
  contactEmail: "team@vettedtrain.com",

  // VettedTrain's Instagram profile, e.g. "https://www.instagram.com/vettedtrain/".
  // The footer's Instagram link stays hidden until this is filled in.
  instagramUrl: "https://www.instagram.com/vettedtrain/",

  // Payment buttons on the /book page (after the client signs the waiver). Each "url" is a Stripe
  // Payment Link: Stripe Dashboard → Payment Links → New. Options with an empty url are hidden.
  //
  // Pricing: the client pays the coach's rate + a flat $15 booking fee per session, or + $10 per
  // session for packages of 4 or more, paid upfront (see the price table in README).
  // Keys are named by coach rate, so coaches with the same rate share links.
  //
  // Text a client their option with vettedtrain.com/book/?pay=<key>, e.g. ?pay=single-135
  // Without ?pay=, the page shows only options marked listed: true. None are, because the price
  // depends on the coach: the client sees "We'll text you a payment link" instead.
  // Price shown here is for display; Stripe charges whatever the Payment Link is set to.
  payments: [
    // $135-rate coaches
    { key: "single-135", label: "Single session", detail: "One 60-minute private session", price: "$150", url: "https://buy.stripe.com/5kQ14n6vz1wE3aRg7NdfG04" },
    { key: "pack4-135", label: "4-session pack", detail: "Four 60-minute private sessions, paid upfront", price: "$580", url: "https://buy.stripe.com/3cIeVd6vzb7e9zfbRxdfG05" }
  ]
};
