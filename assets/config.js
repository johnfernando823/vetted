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
  instagramUrl: "https://www.instagram.com/vettedtrain/"
};
