/** External links kept from the clean 2025-03-20 Wayback snapshot. */
export const LINKS = {
  questionForm: "https://forms.gle/EpeQ4nbPEisbVqeS8",
  registration:
    "https://forms.office.com/Pages/ResponsePage.aspx?id=1l-o1AGpUUS-aeumu6GqzP7tBY70XlFKnZDx2PnevK1UMzJQT1dRTlZWQ05MVjJRM0Q2SVFPTkhPUy4u",
  stateDepartment: "http://www.travel.state.gov",
  graGroup: "https://www.thegragroup.com",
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
  { label: "Excursion Day Options", to: "/excursion-day-tours" },
  { label: "Optional Tours", to: "/optional-tours" },
  { label: "FAQ", to: "/faq" },
  {
    label: "Passport Requirements",
    to: "/passport",
    children: [{ label: "Additional Information", to: "/passport/add-info" }],
  },
];

/**
 * Routes that existed as menu links on the clean snapshot.
 * Their article bodies were never captured by the Wayback Machine.
 */
export const UNRECOVERED_PAGES = [
  {
    path: "/resort",
    title: "Resort",
    note: "The Resort page was in the main menu of the March 20, 2025 snapshot. The Internet Archive never captured this URL, so the article body cannot be reconstructed from a clean copy.",
  },
  {
    path: "/resort/restaurants",
    title: "Restaurants",
    note: "Restaurants was a Resort submenu item on the March 20, 2025 snapshot. No archived copy of this page exists.",
  },
  {
    path: "/resort/bar-lounges",
    title: "Bars and Lounges",
    note: "Bars and Lounges was a Resort submenu item on the March 20, 2025 snapshot. No archived copy of this page exists.",
  },
  {
    path: "/resort/spa",
    title: "SPA",
    note: "SPA was a Resort submenu item on the March 20, 2025 snapshot. No archived copy of this page exists.",
  },
  {
    path: "/resort/golff",
    title: "GOLF",
    note: "GOLF was a Resort submenu item. The original path is /resort/golff, including the doubled f. No archived copy of this page exists.",
  },
  {
    path: "/playa-del-carmen",
    title: "Around",
    note: "The menu label is Around. The original path is /playa-del-carmen. No archived copy of this page exists.",
  },
  {
    path: "/excursion-day-tours",
    title: "Excursion Day Options",
    note: "The homepage told guests to read this page before registering: “Be sure to check out the Excursion Day Options page before registration.” The page itself was not captured.",
  },
  {
    path: "/optional-tours",
    title: "Optional Tours",
    note: "The homepage linked here from the hospitality-desk description. The Optional Tours article was not captured.",
  },
  {
    path: "/faq",
    title: "FAQ",
    note: "FAQ was in the main menu of the March 20, 2025 snapshot. No archived copy of this page exists. The captured homepage had no on-site form.",
  },
  {
    path: "/passport",
    title: "Passport Requirements",
    note: "Passport Requirements was in the main menu. The page body was not captured. The passport warning that appeared in the site footer is still shown below on every page.",
  },
  {
    path: "/passport/add-info",
    title: "Additional Information",
    note: "Additional Information was a Passport Requirements submenu item. No archived copy of this page exists.",
  },
];
