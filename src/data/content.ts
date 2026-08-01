export type Company = { name: string; icon: string; width: number };
export type Service = { title: string; body: string; icon: string };
export type Expertise = { title: string; body: string; icon: string };
export type Project = {
  slug: string;
  title: string;
  body: string;
  image: string;
  badge: string;
  href: string;
};
export type ToolGroup = {
  title: string;
  body: string;
  tools: { name: string; icon: string }[];
};
export type Faq = { q: string; a: string };

/** Logo marquee. Marks are the official brand paths (simple-icons / Figma). */
export const companies: Company[] = [
  { name: "Jira", icon: "/icons/brands/jira.svg", width: 66 },
  { name: "Discord", icon: "/icons/brands/discord.svg", width: 148 },
  { name: "Webflow", icon: "/icons/brands/webflow.svg", width: 111 },
  { name: "Asana", icon: "/icons/brands/asana.svg", width: 141 },
  { name: "Slack", icon: "/icons/brands/slack.svg", width: 111 },
  { name: "Atlassian", icon: "/icons/brands/atlassian.svg", width: 171 },
  { name: "Confluence", icon: "/icons/brands/confluence.svg", width: 160 },
];

/** Icon names map to lucide-react components in services-section.tsx. */
export const services: Service[] = [
  {
    title: "Website Design",
    body: "Whether you're a startup looking to establish your online presence or an established business.",
    icon: "MousePointerClick",
  },
  {
    title: "Custom Web Development",
    body: "My custom web development services are tailored to meet your unique needs.",
    icon: "Code2",
  },
  {
    title: "E-commerce Excellence",
    body: "In the competitive world of e-commerce, I stand out by providing robust solutions.",
    icon: "ShoppingBag",
  },
  {
    title: "SEO Optimization",
    body: "Increase your online visibility and traffic with my SEO optimization services.",
    icon: "LayoutGrid",
  },
];

export const expertise: Expertise[] = [
  {
    title: "Programming Languages",
    body: "I'm proficient in key web languages - HTML, CSS, and JavaScript, enabling me to build web solutions from the ground up.",
    icon: "Code2",
  },
  {
    title: "Advanced Frameworks",
    body: "I specialize in advanced frameworks such as React and Angular, which empower me to create interactive web applications.",
    icon: "Briefcase",
  },
  {
    title: "Database Management",
    body: "With expertise in both MySQL and MongoDB, I ensure your data is managed effectively, tailored to your specific needs.",
    icon: "BarChart3",
  },
  {
    title: "Version Control",
    body: "Using Git, I maintain code integrity, making it easier for collaboration and project management.",
    icon: "Settings",
  },
  {
    title: "Responsive Design",
    body: "I design websites that adapt seamlessly to various devices, ensuring a consistent user experience.",
    icon: "Columns3",
  },
  {
    title: "SEO Optimization",
    body: "I implement SEO best practices to boost your website's visibility in search engine results.",
    icon: "LayoutGrid",
  },
];

export const projects: Project[] = [
  {
    slug: "current-vandi",
    title: "Current Vandi Website",
    body: "Designed and developed a visually engaging website for Current Vandi",
    image: "/images/projects/current-vandi.jpg",
    badge: "/images/projects/badge1.png",
    href: "#portfolio",
  },
  {
    slug: "yourbank",
    title: "YourBank Website",
    body: "Designed and developed a visually engaging website for YourBank",
    image: "/images/projects/yourbank.jpg",
    badge: "/images/projects/badge2.png",
    href: "#portfolio",
  },
  {
    slug: "estatine",
    title: "Estatine Website",
    body: "Designed and developed a visually engaging website for Estatine",
    image: "/images/projects/estatine.jpg",
    badge: "/images/projects/badge3.png",
    href: "#portfolio",
  },
];

/** The design shows "1 / 12" — total slides in the real deck. */
export const projectTotal = 12;

export const toolGroups: ToolGroup[] = [
  {
    title: "Front-End Development",
    body: "Crafting user-friendly interfaces and immersive web experiences requires the right tools. Here are some popular front-end tools and technologies I utilize",
    tools: [
      { name: "HTML5", icon: "/icons/tech/html5.svg" },
      { name: "CSS", icon: "/icons/tech/css.svg" },
      { name: "JavaScript", icon: "/icons/tech/javascript.svg" },
      { name: "React", icon: "/icons/tech/react.svg" },
      { name: "Angular", icon: "/icons/tech/angular.svg" },
      { name: "Vue.js", icon: "/icons/tech/vue.svg" },
      { name: "Bootstrap", icon: "/icons/tech/bootstrap.svg" },
    ],
  },
  {
    title: "Back-End Development",
    body: "To power the seamless functionality of web applications, I rely on robust back-end tools and technologies. Here's a glimpse of what I work with",
    tools: [
      { name: "Node.js", icon: "/icons/tech/node.svg" },
      { name: "NestJS", icon: "/icons/tech/nestjs.svg" },
      { name: "Python", icon: "/icons/tech/python.svg" },
      { name: "Ruby", icon: "/icons/tech/ruby.svg" },
      { name: "PHP", icon: "/icons/tech/php.svg" },
      { name: "Django", icon: "/icons/tech/django.svg" },
      { name: "Spring", icon: "/icons/tech/spring.svg" },
    ],
  },
  {
    title: "Database & Storage",
    body: "Efficient data management is at the core of every web project. These database and storage solutions play a vital role in storing and retrieving data",
    tools: [
      { name: "MySQL", icon: "/icons/tech/mysql.svg" },
      { name: "PostgreSQL", icon: "/icons/tech/postgresql.svg" },
      { name: "MongoDB", icon: "/icons/tech/mongodb.svg" },
      { name: "Firebase", icon: "/icons/tech/firebase.svg" },
      { name: "Redis", icon: "/icons/tech/redis.svg" },
      { name: "Docker", icon: "/icons/tech/docker.svg" },
      { name: "AWS", icon: "/icons/tech/aws.svg" },
    ],
  },
];

export const faqs: Faq[] = [
  {
    q: "What services do you offer?",
    a: "I specialize in front-end and back-end web development, UI/UX design, responsive design, and SEO optimization.",
  },
  {
    q: "Do you work with e-commerce platforms?",
    a: "Yes — I build and customise storefronts on Shopify, WooCommerce and headless setups, including payments, inventory and checkout flows.",
  },
  {
    q: "How do I request a consultation?",
    a: "Use the Contact Me button anywhere on this page. Tell me about the project and I'll come back within one working day with next steps.",
  },
  {
    q: "What's the typical project timeline?",
    a: "A marketing site usually takes two to four weeks; a full web application runs from six weeks depending on scope. You get a fixed schedule before we start.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Absolutely. I start with an audit of the current site — performance, accessibility and content — then redesign around what is already working.",
  },
  {
    q: "Do you provide maintenance services?",
    a: "Yes. Monthly plans cover updates, security patches, backups, uptime monitoring and a set number of content or feature changes.",
  },
  {
    q: "How do I view your previous work?",
    a: "The Work Showcase section above features selected projects, and View All Projects opens the full archive with case studies.",
  },
  {
    q: "How do you ensure website security?",
    a: "I prioritize security by using best practices and security measures like SSL certificates, secure authentication, and regular updates.",
  },
];
