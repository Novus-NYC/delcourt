export const kitchen = {
  brand: "Le Succulent",
  email: "delcourtme237@yahoo.com",
  nav: [
    { href: "/", label: "Home" },
    { href: "/food", label: "Our food" },
    { href: "/chef", label: "The chef" },
  ],
  press: [
    {
      name: "The New York Times",
      year: "2019",
      title:
        "Le Succulent, in Brooklyn, Unites West African and French Culinary Traditions",
      href: "https://www.nytimes.com/2019/12/12/dining/le-succulent-review-brooklyn.html",
    },
    {
      name: "Linewaiters’ Gazette",
      year: "2020",
      title: "Recipe for French Toast as Served at Le Succulent",
      href: "https://linewaitersgazette.com/2020/08/17/recipe-for-french-toast-as-served-at-le-succulent/",
    },
    {
      name: "French Morning",
      year: "2021",
      title:
        "Au Succulent, les mets sénégalais rencontrent la cuisine française à Park Slope",
      href: "https://www.frenchmorning.com/au-succulent-les-mets-senegalais-rencontrent-la-cuisine-francaise-a-park-slope/",
    },
  ],
} as const;

export const photos = {
  sauce:
    "Golden sauce pouring from a spoon into a copper pan of onions and thyme",
  chebu:
    "Seared fish with herbs and vegetables in tomato broth at Le Succulent",
  yassa: "Chicken yassa over rice, onions and greens at the Park Slope bistro",
  roast: "Roast chicken with squash ribbons and pan juices",
  chef: "Chef Mélanie Delcourt smiling in her chef whites",
  bistro: "The brick dining room of Le Succulent in Park Slope",
} as const;
export type Photo = keyof typeof photos;
