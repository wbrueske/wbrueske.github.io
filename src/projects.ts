export type Project = {
  title: string;
  route: string;
  external?: string;
  viewport?: string;
  github?: string;
  codepen?: string;
  description?: string;
  steam?: string;
};

export const projects = [
  {
    title: 'Mahjong Realms',
    route: '/mahjong-realms',
    external: 'https://realminteractive.com/games/mahjong-realms/',
    viewport: 'https://realminteractive.com/games/mahjong-realms/',
    description: 'My first commercial game project.  Built with Electron and React.  Play the demo on Steam!',
    steam: 'https://store.steampowered.com/app/3284780/Mahjong_Realms/',
  },
  {
    title: 'Realm Interactive',
    route: '/realminteractive',
    external: 'https://realminteractive.com/',
    viewport: 'https://realminteractive.com/',
    description: 'My game developer website.  Designed in Figma, assets made with Affinity Designer/Photo, and built with Next.js.',
  },
  {
    title: 'Planet Machine',
    route: '/planet-machine',
    external: 'https://wbrueske.github.io/planetmachine/',
    viewport: 'https://wbrueske.github.io/planetmachine/',
    github: 'https://github.com/wbrueske/planetmachine',
    description: 'Uses a random seed to generate perlin noise, which is then piped through glfx to create masks for terrain and oceans, and settings for colors and ocean level are added to create a planet.  All parameters are adjustable.',
  },
  {
    title: 'Fractal Art Portfolio',
    route: '/fractal-art-portfolio',
    external: 'https://willbrueskeart.com/',
    viewport: 'https://willbrueskeart.com/',
    description: 'Simple Next.js art gallery of my fractal art pieces.',
  },
  {
    title: 'Mahjong Space',
    route: '/react-mahjong',
    external: 'https://wbrueske.github.io/mahjong-space/',
    viewport: 'https://wbrueske.github.io/mahjong-space/',
    github: 'https://github.com/wbrueske/mahjong-space',
    description: 'A sci-fi version of Mahjong Solitaire made with React.',
  },
  {
    title: 'Transcendence',
    route: '/transcendence',
    external: 'https://wbrueske.github.io/TRANSCENDENCE/index.html',
    viewport: 'https://wbrueske.github.io/TRANSCENDENCE/index.html',
    github: 'https://github.com/wbrueske/TRANSCENDENCE',
    description: 'Web encyclopedia for a sci-fi universe.  Visit the Planetarium!',
  },
  {
    title: 'Markdown Previewer',
    route: 'markdown-previewer',
    viewport: 'https://wbrueske.github.io/react-playground/markdown-previewer',
    codepen: 'https://codepen.io/wbrueske/pen/BXwxXv',
    description: 'Utilizes Marked.js for realtime markdown previewing.',
  },
  {
    title: 'Random Quote Machine',
    route: '/random-quote-machine',
    viewport: 'https://wbrueske.github.io/react-playground/random-quote-machine',
    codepen: 'https://codepen.io/wbrueske/pen/KOXzjm',
    description: 'Grabs random inspirational quotes for you to tweet out.',
  },
  {
    title: 'JavaScript Calculator',
    route: 'calculator',
    viewport: 'https://wbrueske.github.io/react-playground/calculator',
    codepen: 'https://codepen.io/wbrueske/pen/mNpWqR',
    description: 'A simple calculator.',
  },
  {
    title: 'Pomodoro Clock',
    route: 'pomodoro',
    viewport: 'https://wbrueske.github.io/react-playground/pomodoro-clock',
    codepen: 'https://codepen.io/wbrueske/pen/aeqWOz',
    description: 'Repeating session/break cycle timer.',
  },
  {
    title: 'Earthquake GeoMapping',
    route: '/earthquake-geo-mapping',
    external: 'https://wbrueske.github.io/Earthquake-GeoMapping/',
    viewport: 'https://wbrueske.github.io/Earthquake-GeoMapping/',
    github: 'https://github.com/wbrueske/Earthquake-GeoMapping',
    description: 'Recent earthquakes plotted on a global map. Pulls latest earthquakes from the USGS API.',
  },
  {
    title: 'Health Risks vs Demographics',
    route: '/health-risks',
    external: 'https://wbrueske.github.io/Health-Risks-vs-Demographics/',
    viewport: 'https://wbrueske.github.io/Health-Risks-vs-Demographics/',
    github: 'https://github.com/wbrueske/Health-Risks-vs-Demographics',
    description: 'Interactive scatter plot where axis labels can be clicked to change the plot to show different health risks and demographics of US states.',
  },
] as Project[];
