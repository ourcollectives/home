// Public plan labels used by the estimate handoff.
(() => {
 const plans = {
  "job": {
    "division": "Job",
    "labels": {
      "foundation": "Foundation",
      "growth": "Growth",
      "scale2": "Scale",
      "scale3": "Scale",
      "scale4": "Scale"
    }
  },
  "creative": {
    "division": "Creative",
    "labels": {
      "essential": "Essential",
      "growth": "Growth",
      "partner": "Partner"
    }
  },
  "care": {
    "division": "Code",
    "labels": {
      "basic": "Basic",
      "enhanced": "Enhanced",
      "premium": "Premium"
    }
  },
  "media": {
    "division": "Creative",
    "labels": {
      "media599": "Single-channel management"
    }
  },
  "project": {
    "division": "Code",
    "labels": {
      "launch899": "Landing Essential",
      "launch1299": "Landing Signature",
      "launch1499": "Landing Advanced",
      "launchplus1699": "Microsite Plus",
      "launchplus1899": "Microsite Custom",
      "grow1999": "Website Essential",
      "grow2999": "Website Professional",
      "grow3999": "Website Premium",
      "automate899": "Automate",
      "ecommerce2999": "E-commerce",
      "pwa4999": "PWA/MVP",
      "software7999": "Business software"
    }
  },
  "brand": {
    "division": "Creative",
    "labels": {
      "logo699": "Logo Essentials",
      "brand1499": "Brand Identity",
      "brand3499": "Brand System",
      "strategy5999": "Strategy & Identity"
    }
  }
};
 window.tcDescribeQuote = selections => Object.entries(plans).flatMap(([key, plan]) => {
   const code = selections?.[key];
   return typeof code === 'string' && Object.hasOwn(plan.labels, code)
     ? [{ division: plan.division, name: plan.labels[code] }] : [];
 });
})();
