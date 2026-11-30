export const projects = [
  {
    title: 'ПРО красоту CRM',
    description: 'A CRM and online booking system for a beauty salon. Clients choose a service and book an available appointment. Staff manage appointments, specialist schedules, the service catalog, and payments from an admin dashboard.',
    image: '/projects/pro-krasotu.jpg',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    link: 'https://pro-krasotu.vercel.app/',
    linkLabel: 'Open the salon website and online booking',
    github: null,
  },
  {
    title: 'REST Client App',
    description: 'A lightweight alternative to Postman that allows you to send HTTP requests, manage headers, authentication, and request history.',
    image: '/projects/rest-client-app.png',
    tags: ['Next.js', 'TypeScript', 'Eslint', 'Vite', 'husky'],
    link: 'https://rest-client-app-77.vercel.app/',
    github: 'https://github.com/SpiriT-L/rest-client-app-77',
  },
  {
    title: 'Weather App',
    description: 'Weather App is a simple and user‑friendly service for checking real‑time weather conditions. The application displays up‑to‑date temperature, sky status, and atmospheric details. Its minimalist interface and atmospheric visuals create a pleasant experience, making weather checking quick and enjoyable.',
    image: '/projects/weather-app.png',
    tags: ['Next.js', 'TypeScript', 'Eslint', 'Vite', 'husky'],
    link: 'https://weather-app-sooty-pi-18.vercel.app/',
    github: 'https://github.com/SpiriT-L/weather-app',
  },
  {
    title: 'Rick & Morty',
    description: 'Rick and Morty App is an interactive React-based application powered by the Rick and Morty API. The service allows users to browse characters from the universe, navigate through pages, and view character images and names. The interface is clean and minimalistic, offering smooth and intuitive navigation. The project showcases API integration, routing, and component-driven architecture in React.',
    image: '/projects/rick-morty.png',
    tags: ['React', 'TypeScript', 'Eslint', 'Vite', 'husky'],
    link: 'https://rs-react-app-l.netlify.app/',
    github: 'https://github.com/SpiriT-L/rs-react-app',
  },
  {
    title: 'Learning results App',
    description: 'Learning Results is a simple application for tracking progress in learning various technologies. Users can view their current completion percentage, add new technologies, and provide titles and descriptions. The interface is clean and intuitive, making it easy to manage and update a personal learning list.',
    image: '/projects/learning-results.png',
    tags: ['JavaScript', 'CSS', 'HTML'],
    link: 'https://spirit-l.github.io/learning-results/',
    github: 'https://github.com/SpiriT-L/learning-results',
  },
];

export const featuredProjects = projects.slice(0, 4);
