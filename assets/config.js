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
  // Pricing: coaches choose their rate; the client pays that rate + 22%, rounded to the nearest $5
  // (see the price table in README). So each coach gets their own links.
  //
  // Text a client one option with vettedtrain.com/book/?pay=<key>, e.g. ?pay=john-single
  // Without ?pay=, the page shows only options marked listed: true.
  // Price shown here is for display; Stripe charges whatever the Payment Link is set to.
  payments: [
    // Intro offer for new clients, any coach. VettedTrain covers the gap to the coach's rate.
    { key: "intro", listed: true, label: "First session", detail: "Intro price for new clients, any coach", price: "$99", url: "https://buy.stripe.com/bJefZh6vz4IQ6n31cTdfG00" },

    // One set per coach. Fill in price and url once you know their rate and have made the links.
    { key: "john-single", label: "Session with John", detail: "One 60-minute private session", price: "$145", url: "https://buy.stripe.com/bJe4gz9HL4IQ4eVaNtdfG01" },
    { key: "john-pack8", label: "8 sessions with John", detail: "Use within 8 weeks. Best for 2x a week.", price: "$1,160", url: "https://buy.stripe.com/5kQ14n2fjb7eaDj6xddfG02" },
    { key: "roxana-single", label: "Session with Roxana", detail: "One 60-minute private session", price: "", url: "" },
    { key: "roxana-pack8", label: "8 sessions with Roxana", detail: "Use within 8 weeks. Best for 2x a week.", price: "", url: "" }
  ]
};
