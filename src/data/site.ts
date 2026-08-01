/**
 * Every editable string on the site lives here.
 * Copy is transcribed verbatim from the Figma design.
 */
export const site = {
  brand: "DevCraft",
  name: "John Doe",
  firstName: "John",
  role: "Web Developer",
  email: "hello@devcraft.dev",
  description:
    "I'm John, a passionate web developer with a strong desire to turn your digital dreams into reality. With years of experience and a deep love for web development.",
  greeting: "Hey 👋, i am John",

  hero: {
    aboutTitle: "About Me",
    aboutBody:
      "I'm John, a passionate web developer with a strong desire to turn your digital dreams into reality. With years of experience and a deep love for web development.",
    missionTitle: "Crafting Innovation",
    missionBody:
      "My mission is to craft innovative and dynamic web solutions that captivate your audience. I believe in the fusion of art and technology where every detail matters, every interaction tells a story.",
  },

  intro: {
    badge: "Welcome to DevCraft Portfolio",
    heading: "Turning Your Web Dreams Into Reality",
    body: "I bring a well-rounded skill set to the table, making me a versatile web developer. Here's a glimpse of my capabilities",
    primaryCta: "Contact Me",
    secondaryCta: "View Portfolio",
    companiesLabel: "Companies I've Worked With",
  },

  services: {
    badge: "Services Offered",
    heading: "Elevate Your Digital Presence",
    body: "Discover the spectrum of digital solutions we offer. From captivating design to seamless development and optimization, we're your path to digital excellence.",
  },

  expertise: {
    badge: "Services",
    heading: "My Expertise",
    body: "I bring a well-rounded skill set to the table, making me a versatile web developer. Here's a glimpse of my capabilities",
  },

  portfolio: {
    badge: "Portfolio List",
    heading: "My Work Showcase",
    body: "Explore a selection of my best projects, showcasing the creative and functional solutions I provide. Each project represents a unique challenge and a successful outcome.",
    viewAll: "View All Projects",
  },

  tools: {
    badge: "Tools & Technologies",
    heading: "Tools & Technologies I Use",
    body: "Discover the key tools and technologies I wield to craft innovative web solutions, from front-end design to powerful back-end development and efficient data management",
  },

  faq: {
    badge: "FAQ",
    heading: "Frequently Asked Questions",
    body: "We understand you may have questions. Here are some common queries we've answered to make your web development journey smooth and informed.",
  },

  cta: {
    heading: "Let's Collaborate",
    body: "Ready to start your web project or have questions? I'm just a message away. Let's discuss your ideas and bring them to life. Reach out for a free consultation.",
    button: "Contact Me",
  },

  footer: {
    copyright: "© 2024 John Doe. All rights reserved.",
    legal: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
} as const;
