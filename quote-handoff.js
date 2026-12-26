// Public plan labels used by the estimate handoff.
(() => {
 const plans = {
  "job": {
    "division": "Job",
    "labels": {
      "foundation": "Foundation",
      "growth": "Growth",
      "scale2": "Scale · 2 staff",
      "scale3": "Scale · 3 staff",
      "scale4": "Scale · 4 staff"
    }
  },
  "creative": {
    "division": "Creative",
    "labels": {
      "essential": "Essentials",
      "growth": "Momentum",
      "partner": "Growth Partner"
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
      "launch899": "Launch",
      "launch1299": "Launch Signature",
      "launch1499": "Launch Advanced",
      "launchplus1699": "Grow",
      "launchplus1899": "Grow Custom",
      "grow1999": "Scale",
      "grow2999": "Scale Professional",
      "grow3999": "Scale Premium",
      "automate899": "Automate",
      "ecommerce2999": "E-commerce",
      "pwa4999": "PWA/MVP",
      "software7999": "Business software"
    }
  },
  "brand": {
    "division": "Creative",
    "labels": {
      "logo699": "Brand Starter",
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
