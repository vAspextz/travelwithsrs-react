export const LINKS = {
  lateRegistration:
    "https://forms.cloud.microsoft.com/Pages/ResponsePage.aspx?id=1l-o1AGpUUS-aeumu6GqzEe3amSUlO1Euqwn_IZ_i8lURDVCTUlHRFE4NTVSVFZOQjBRQ1FDOTRXWS4u",
  question: "https://forms.office.com/r/J8gGqJ4wHR",
  moreQuestions:
    "https://forms.office.com/pages/responsepage.aspx?id=1l-o1AGpUUS-aeumu6GqzEe3amSUlO1Euqwn_IZ_i8lUQUk1NjQyUTNOOTBaTU5EN0RBVlIwWTA0WC4u&route=shorturle85XCVQ/viewform",
  stateDepartment: "http://www.travel.state.gov",
  gra: "https://www.thegragroup.com",
  american: "https://www.aa.com",
  united: "https://www.united.com",
  delta: "https://www.delta.com",
  srsEmail: "mailto:SRS@thegragroup.com",
  airEmail: "mailto:groupair.gra@altour.com",
  mayakobaGolf: "mailto:info@MayakobaGolf.com",
  granCoyote: "https://grancoyotegolf.com/",
};

export const NAV = [
  { label: "Home", to: "/" },
  {
    label: "Resort",
    to: "/resort",
    children: [
      { label: "Restaurants", to: "/resort/restaurants" },
      { label: "Bars and Lounges", to: "/resort/bar-lounges" },
      { label: "SPA", to: "/resort/spa" },
      { label: "GOLF", to: "/resort/golff" },
    ],
  },
  { label: "Around", to: "/playa-del-carmen" },
  { label: "Excursion", to: "/optional-tours" },
  { label: "FAQ", to: "/faq" },
  {
    label: "Passport Requirements",
    to: "/passport",
    children: [{ label: "Additional Information", to: "/passport/add-info" }],
  },
];

export const TITLES = {
  "/": "Home",
  "/resort": "Resort",
  "/resort/restaurants": "Restaurants",
  "/resort/bar-lounges": "Bars and Lounges",
  "/resort/spa": "SPA",
  "/resort/golff": "GOLF",
  "/playa-del-carmen": "Around",
  "/optional-tours": "Excursion",
  "/faq": "FAQ",
  "/passport": "Passport Requirements",
  "/passport/add-info": "Additional Information",
};
