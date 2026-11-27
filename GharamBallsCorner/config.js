/* ============================================================
   GHARAM BALLS CORNER — SHOP SETTINGS
   Edit this file to change contact info, prices, flavors and
   descriptions. You do NOT need to touch the other files.
   ============================================================ */
window.SHOP = {
  name: "Gharam Balls Corner",
  tagline: "Little bites. Big happiness.",

  /* ---- Contact (CHANGE THESE) ---- */
  messengerUrl: "https://m.me/YOUR_FACEBOOK_PAGE_USERNAME",
  facebookUrl:  "https://www.facebook.com/YOUR_FACEBOOK_PAGE_USERNAME",
  phone:        "09XX XXX XXXX",
  email:        "yourshop@email.com",
  address:      "Brookes Point, Palawan",
  hours:        "Daily, 8:00 AM – 6:00 PM",

  /* ---- Payment (CHANGE THESE) ---- */
  gcashNumber: "09XX XXX XXXX",
  gcashName:   "Account name here",

  /* ---- Delivery ---- */
  deliveryAreas: "Brookes Point and nearby areas",
  deliveryFee: 0,          // pesos. 0 = fee confirmed with you on Messenger
  leadTime: "Please order at least 1 day ahead for boxes and party orders.",

  /* ---- Sizes (same prices for every flavor) ---- */
  sizes: [
    { id: "pc",  label: "1 piece",   short: "1 pc",   pieces: 1,  price: 10  },
    { id: "b6",  label: "Box of 6",  short: "Box of 6",  pieces: 6,  price: 55  },
    { id: "b12", label: "Box of 12", short: "Box of 12", pieces: 12, price: 100 }
  ],

  /* ---- Flavors. Replace image files in assets/img/ with your own
         photos using the SAME file names, or change "img" below. ---- */
  products: [
    { id: "mango",  name: "Mango",  img: "assets/img/mango.jpg",  color: "#d9930d",
      desc: "Chocolate-coated gharam ball with sweet mango flavor and a golden, crunchy topping." },
    { id: "ube",    name: "Ube",    img: "assets/img/ube.jpg",    color: "#7b3fa0",
      desc: "Rich ube flavor in a chocolate coat, finished with purple ube crumbs." },
    { id: "oreo",   name: "Oreo",   img: "assets/img/oreo.jpg",   color: "#3b3b3b",
      desc: "Cookies-and-cream flavor wrapped in chocolate and topped with Oreo bits." },
    { id: "matcha", name: "Matcha", img: "assets/img/matcha.jpg", color: "#5f8a2f",
      desc: "Smooth matcha green tea flavor with a light, earthy sweetness." },
    { id: "choco",  name: "Choco",  img: "assets/img/choco.jpg",  color: "#6b3420",
      desc: "Our classic chocolate gharam ball, rolled in chocolate sprinkles." }
  ],

  /* ---- Customer reviews. Add real ones only. Example:
     { name: "Maria S.", text: "Sobrang sarap at fresh!", rating: 5 }  ---- */
  reviews: [],

  /* ---- Team ---- */
  team: ["Eliza Jean L. Marron", "Amy O. Santos", "Wenjailyn T. Sador", "Michelle T. Lee", "Rymalen A. Bagyo"]
};
