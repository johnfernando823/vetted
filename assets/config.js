---
# Built by Jekyll from _data/settings.yml and _data/prices.yml. Edit those (or use app.pagescms.org), not this file.
---
// VettedTrain site settings.
window.VETTED_CONFIG = {
  formEndpoint: {{ site.data.settings.formEndpoint | jsonify }},
  contactEmail: {{ site.data.settings.contactEmail | jsonify }},
  instagramUrl: {{ site.data.settings.instagramUrl | jsonify }},
  payments: {{ site.data.prices | jsonify }}
};
