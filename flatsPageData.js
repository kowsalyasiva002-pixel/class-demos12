const flatPageData = {
  buyMenu: [
    {
      section: "Residential",
      items: ["Buy", "Rent", "PG", "Projects"]
    },
    {
      section: "Commercial",
      items: ["Buy", "Lease", "Projects"]
    }
  ],

  filters: [
    {
      id: "property",
      label: "Property Types",
      type: "checkbox",
      title: "Property Types",
      options: [
        "Flat/Apartment",
        "Independent / Builder Floor",
        "Independent House/Villa",
        "Residential Land",
        "1 RK/ Studio Apartment",
        "Farm House",
        "Serviced Apartments",
        "Other"
      ]
    },
    {
      id: "budget",
      label: "Budget",
      type: "range",
      title: "Select Price Range",
      min: 0,
      max: 100,
      unit: "Crores"
    },
    {
      id: "construction",
      label: "Construction Status",
      type: "checkbox",
      title: "Construction Status",
      options: [
        "New Launch",
        "Under Construction",
        "Ready to move"
      ]
    },
    {
      id: "posted",
      label: "Posted By",
      type: "button",
      title: "Posted By",
      options: [
        "Owner",
        "Builder",
        "Dealer"
      ]
    }
  ]
};

export default flatPageData;
