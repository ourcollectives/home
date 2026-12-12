// Public configuration. Never add private keys here.
export default {
  "enabled": false,
  "websiteId": "1107a8f1-7d21-4b96-833b-ed8d8ec6a61c",
  "websiteOrigin": "https://ourcollectives.github.io",
  "endpoint": "https://wkejqpvecvqxvmuumkrb.supabase.co/functions/v1/nexus-website-leads",
  "turnstileSiteKey": "",
  "formSelector": ".inquiry-form",
  "statusSelector": "#tc-submit-status",
  "submitSelector": "button[type=\"submit\"]",
  "honeypot": "website",
  "dynamicForm": true,
  "fields": {
    "name": [
      "name"
    ],
    "email": "email",
    "company": "organization",
    "consent": "privacy_consent",
    "message": [
      {
        "name": "collective",
        "label": "Collective"
      },
      {
        "name": "phone",
        "label": "Phone"
      },
      {
        "name": "timeline",
        "label": "Timeline"
      },
      {
        "name": "budget",
        "label": "Budget"
      },
      {
        "name": "message",
        "label": "Inquiry"
      },
      {
        "name": "nexus_estimate",
        "label": "Estimate selections"
      }
    ]
  }
};
