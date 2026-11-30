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
  // To send a client one option only, text them vettedtrain.com/book/?pay=<key>, e.g. ?pay=single
  // Price shown here is for display; Stripe charges whatever the Payment Link is set to.
  payments: [
    { key: "single", label: "Single session", detail: "One 60-minute private session", price: "$108", url: "" },
    { key: "pack8", label: "8-session pack", detail: "Use within 8 weeks. Best for 2x a week.", price: "$816", url: "" },
    { key: "group", label: "Semi-private session", detail: "You and 1 to 3 friends, one price for the group", price: "$140", url: "" }
  ]
};
