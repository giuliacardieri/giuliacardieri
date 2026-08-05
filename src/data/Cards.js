import { City } from "../drawings/City/City";
import { Flower } from "../drawings/Flower/Flower";
// import { Lola } from "../drawings/Lola/Lola";
// import { WeddingLights } from "../drawings/WeddingLights/WeddingLights";
// import { Dinokiki } from "../drawings/Dinokiki/Dinokiki";
// import { Games } from "../drawings/Games/Games";
// import { Drawings } from "../drawings/Drawings/Drawings";
// import { Papers } from "../drawings/Papers/Papers";

export default [
  {
    name: "GeoFun",
    title: "GeoFun - a geography website for children",
    description: [
        "As a big geography fan and a postcard collector, I found the planning phase of this project particularly exciting. Users can engage with an interactive map or explore a list to discover interesting facts about each country. The data is sourced from the Rest Countries API. All the illustrations, except the map, have been created using CSS!",
        "Initially, I used Figma to select the colors, fonts, and overall style. Once the initial phase was complete, I planned how to implement the interactive map. I decided to use an existing SVG of the world map and customized it by assigning HTML IDs to each country code.",
        "Finally, implementation! While going through React's documentation, I noticed a recommendation to use a framework like Next or Gatsby. Considering my familiarity with Nuxt, a similar technology, I opted for Next. Exploring the React world while working full-time with Vue.js was occasionally challenging, but I still thoroughly enjoyed working with  React!",
        "For the CSS aspect, I chose to use CSS Modules and the BEM architecture (block element modifier). These features helped me maintain an organized codebase. However, when it comes to CSS, Vue has an advantage over React with its Scoped attribute, which accomplishes a similar goal as CSS Modules"
    ],
    link: "https://geofun.vercel.app/",
    gitHubLink: "https://github.com/giuliacardieri/GeoFun",
    drawingIsCentered: true,
    drawing: City
  },
  {
    name: "Flower Maker",
    title: "Flower Maker - a pure CSS interactive page",
    description: ["This is an experiment with CSS and HTML in which you can customize your own CSS flower. I wanted to explore custom properties inheritance and default values, besides testing the :has selector. I do hope you like colors and flowers, if you don't, this might not be the right experiment for you."],
    link: "https://codepen.io/giuliacardieri/pen/LYmgBrX",
    gitHubLink: null,
    drawingIsCentered: true,
    drawing: Flower
  },
  {
    name: "Lola",
    title: "Lola - UI Components Library (in progress!)",
    description: ["Lola was my dog who passed away in 2021 after 16 years being my friend. The goal of this library is to create UI components such as buttons, accordions, cards, form controls and others that are ready to use and are accessible. I added Storybook as a way to document and test each component individually. My plan is to use these components as a base on future Vue.js projects."],
    link: "https://github.com/giuliacardieri/lola",
    gitHubLink: "https://github.com/giuliacardieri/lola"
  },
  {
    name: "Giulia and Gabriel",
    title: "My wedding website",
    description: ["This was my wedding website created with Vue.js components and plain CSS. I designed everything and decided to make something simple that would match the cerimony's and party's decorations."],
    link: "https://romantic-visvesvaraya-5dcba9.netlify.app/",
    gitHubLink: ""
  },
  {
    name: "Dinokiki",
    title: "Dinokiki, a fun (and loud!) website",
    description: ["Dinokiki is a personal project created in 2014 and my favorite playground to learn new technologies. It's a website about a green dinosaur that speaks the Kiki language (beware: it's loud!). You can interact with Dinokiki by letting him speak to you in different voices and even send a kiki (e.g. audio file of you singing your favorite song using only ki syllables) that can be included on the website."],
    link: "https://dinokiki.netlify.app/",
    gitHubLink: ""
  },
  {
    name: "CSS Games",
    title: "A collection of pure CSS games",
    description: ["Who said we can't build games using only CSS and HTML? Well, I don't know who said it but I have a collection of CSS games to prove this person wrong. My goal is not to set CSS as a tool to build games, instead, I hope to make people learn and explore the limits of the CSS."],
    link: "https://codepen.io/collection/DqVrVa",
    gitHubLink: null
  },
  {
    name: "CSS Drawings",
    title: "A collection of pure CSS drawings",
    description: ["Drawing is an amazing skill that I, unfortunately, don't have on paper, but I do have with CSS! Anyway, drawing with CSS is fun but it's also a lot more than that. I learned a lot of new things by drawing with CSS. Similar to games, we can explore how to use CSS in a different perspective and how to use it better in work environments."],
    link: "https://codepen.io/collection/XyJVEV",
    gitHubLink: null
  },
  {
    name: "CSS Articles",
    title: "CSS Technical Articles (in Portuguese)",
    description: ["After getting into this point in my portfolio, I hope you already noticed that I'm a huge CSS fan! One of my goals is to share why I love CSS and hopefully help other people to feel the same. Based on that, I enjoy writing articles about CSS.", "Initially, I'm writing in Portuguese because there is a lack of creative CSS content accessible to Brazilian developers who don't speak English."],
    link: "https://dev.to/giuliacardieri",
    gitHubLink: null
  }
];