// Project order controls cards and both directions of project navigation. Slugs are permanent URLs.
export type TimelineMedia = {
  type: "image" | "video";
  src: string;
  alt: string;
  caption?: string;
  poster?: string;
  captions?: string;
};

// Array order is the reading order. Layout and connecting checkpoints adapt automatically.
export type ProjectTimelineStep = {
  id: string;
  title: string;
  paragraphs?: string[];
  placeholder?: string;
  // Reuse the project's existing content without keeping duplicate copies.
  contributions?: number[];
  gallery?: number[];
  showTeam?: boolean;
  showResults?: boolean;
  // Optional extra pictures, GIFs or native, non-autoplaying videos.
  media?: TimelineMedia[];
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  role: string;
  description: string;
  summary: string;
  theme: "artifact" | "tape" | "spin" | "neutral";
  image: string;
  imageAlt: string;
  video?: string;
  previewVideo?: string;
  videoPoster?: string;
  videoCaptions?: string;
  team: string;
  timeframe: string;
  tools: string;
  genre: string;
  platform?: string;
  software?: { name: string; icon: string }[];
  teamCredits?: {
    before: string;
    members: { name: string; url?: string }[];
    after: string;
  };
  contributions: string[];
  results: string;
  url: string;
  gallery: { src: string; alt: string }[];
  timeline?: ProjectTimelineStep[];
};
export const projects: Project[] = [
  {
    slug: "spindwich",
    software: [
      { name: "Blender", icon: "media/software/blender.svg" },
      { name: "Unity", icon: "media/software/unity.svg" },
      { name: "Photoshop", icon: "media/software/photoshop.svg" },
    ],
    title: "Spindwich",
    summary: "Spin for ingredients, build sandwiches and keep up with customer orders in a fast-paced cooking game.",
    category: "GAME JAM",
    role: "Game Designer & Artist",
    description:
      "Spindwich is a fast-paced cooking game where players spin for ingredients to make the correct sandwiches and fulfill customer orders. With a constantly spinning ingredient tray, timing is everything. Make as many correct sandwiches as possible without making mistakes!",
    theme: "spin",
    image: "media/spindwich-icon.png",
    imageAlt: "Spindwich title above a loaded sandwich",
    video: "media/spindwich/spindwich-full-gameplay.mp4",
    previewVideo: "media/spindwich/gameplay.mp4",
    team: "2 Devs",
    timeframe: "1 Week",
    tools: "Unity",
    genre: "Arcade / Cooking",
    platform: "PC / WEB",
    contributions: [
      "Main game design / balancing",
      "3D art",
      "Lighting",
      "Audio",
      "UI",
    ],
    teamCredits: {
      before: "Special thanks to ",
      members: [{ name: "Ernst Verbeuren", url: "https://ernstverbeuren.dev" }],
      after: " for joining me on this journey.",
    },
    results:
      "We were surprised by the results: a top 350 finish out of 3,500 games, with a top 50 place in the creativity and theme category as our biggest highlight.",
    url: "https://elmerlino.itch.io/spindwich",
    timeline: [
      {
        id: "first-game-jam",
        title: "First Ever Game Jam",
        paragraphs: ["The Very Serious Game Jam, hosted by Juniper Dev, felt like the perfect opportunity to jump in."],
        showTeam: true,
      },
      {
        id: "brainstorm",
        title: "Major Brainstorm",
        paragraphs: [
          "With the theme 'Spin To Win' in mind, I met up with my partner for a major brainstorming session. That's where the idea of a spinning tray to assemble a sandwich was born.",
          "The challenge was turning that idea and randomized customer orders into a cohesive game loop within the time limit.",
        ],
      },
      {
        id: "asset-creation",
        title: "3D Asset Creation",
        paragraphs: [
          "While my partner focused on the codebase, I focused on the art style. I chose a low-poly style with solid colors to keep production moving.",
          "I opened Blender, gathered references and created these delicious sandwiches and the immersive environment of a sandwich bar. Designing and implementing the lighting was also a major part of my task list.",
        ],
      },
      {
        id: "audio",
        title: "Audio Implementation",
        paragraphs: [
          "At one point, we realized we were overlooking something crucial for an amazing game: audio. I scoured the internet for music and sound effects that suited the game and gave players clear feedback on their most important actions.",
          "My favourite sound is, without a doubt, the sauce dispenser sound effect.",
        ],
      },
      {
        id: "balancing",
        title: "Balancing & Player Feedback",
        paragraphs: [
          "Throughout this week of game jamming, I organized playtests with friends and family. Their feedback helped us adjust important values and introduce new mechanics.",
          "For example, the option to reverse the tray's direction came directly from constructive player feedback.",
        ],
      },
      {
        id: "results",
        title: "Results",
        showResults: true,
      },
      {
        id: "learnings",
        title: "Learnings",
        paragraphs: [
          "My biggest takeaway was learning to prioritize: decide what matters most to the experience, then spend the limited time there.",
          "I also learned to stay flexible and treat feedback as an opportunity to rethink the design. Having other people play the game helped me see beyond my own assumptions.",
        ],
      },
    ],
    gallery: [
      {
        src: "media/spindwich/tutorial-screen.png",
        alt: "Spindwich tutorial screen showing the ingredient spinner.",
      },
      {
        src: "media/spindwich/order-screen.png",
        alt: "Spindwich gameplay with two customer orders displayed.",
      },
      {
        src: "media/spindwich/gameplay-screen.png",
        alt: "Spindwich gameplay with an active customer order.",
      },
      {
        src: "media/spindwich/menu-screen.png",
        alt: "Spindwich main menu featuring prepared sandwiches.",
      },
    ],
  },
  {
    slug: "artifact-ambush",
    title: "Artifact Ambush",
    summary: "Race to collect 20 coins in a chaotic four-player arena, stealing from rivals with punches and dynamite.",
    category: "SCHOOL PROJECT",
    role: "Game Designer & Producer",
    description: "Artifact Ambush is a chaotic party game where up to four players battle it out in a confined arena. The goal is simple: be the first adventurer to collect 20 coins. But watch out for the other players; they can steal your coins by punching you or throwing dynamite in your face.",
    theme: "artifact",
    image: "media/artifact-ambush-icon.png",
    imageAlt: "Artifact Ambush title over a golden artifact and treasure chamber",
    video: "media/artifact-ambush/artifact-ambush-full-gameplay.mp4",
    previewVideo: "media/artifact-ambush/artifact-ambush-hover.mp4",
    team: "4 Devs",
    timeframe: "2 Months",
    tools: "Unity",
    software: [
      { name: "Blender", icon: "media/software/blender.svg" },
      { name: "Unity", icon: "media/software/unity.svg" },
      { name: "Photoshop", icon: "media/software/photoshop.svg" },
    ],
    platform: "PC",
    genre: "Party Game",
    contributions: [
      "Game design",
      "Production planning",
      "Mechanic development",
      "Clarity assurance",
      "Playtesting",
    ],
    teamCredits: {
      before: "Artifact Ambush was created by a four-person student team. My teammates prefer not to be named publicly.",
      members: [],
      after: "",
    },
    results: "With Artifact Ambush, we aimed to create a competitive yet lighthearted experience where players are constantly messing with each other. By focusing on a clear target experience and intended emotional response, we earned a top grade in the course.",
    url: "",
    timeline: [
      {
        id: "startup",
        title: "Startup",
        paragraphs: [
          "Working on a game concept that wasn't mine from the beginning was new to me. I joined a duo who had come up with the idea and our full team consisted of four people. Building on someone else's vision gave me a different perspective on game design.",
        ],
      },
      {
        id: "becoming-producer",
        title: "Becoming Producer",
        paragraphs: [
          "After some time, I noticed the project wasn't making enough progress. I took on producer tasks and created weekly task lists for the team to get development moving.",
          "Taking that initiative was a major decision and made a noticeable difference to our production pace.",
        ],
      },
      {
        id: "development",
        title: "Development",
        paragraphs: [
          "I felt passionate about the project, so I took on the design and implementation of both the punch and dynamite-throwing mechanics. My focus was making them responsive, fun to use and cohesive with the game's theme.",
        ],
      },
      {
        id: "game-design-choices",
        title: "Game Design Choices",
        paragraphs: [
          "With Artifact Ambush, we aimed for a competitive yet lighthearted experience. Alongside balancing the game, I made decisions about clarity and mechanics to support that experience.",
          "These included adding a cash-out time for coins, slowing players down as they carried more coins and making bridges disappear to create different movement patterns.",
        ],
      },
      {
        id: "playtests",
        title: "Playtests",
        paragraphs: [
          "Of course, you can't create a good game without playtesting it. Watching people play gave me valuable insights into my design decisions.",
          "Once development was finished, we played the game with our peers. It was great to see the intended experience and emotional response come through and to watch players have a blast with our game.",
        ],
      },
      {
        id: "learnings",
        title: "Learnings",
        paragraphs: [
          "This project taught me to build on someone else's vision and recognize where I could help the team most. Taking on producer tasks showed me that contributing to a game also means helping the people making it move forward.",
          "As a designer, I learned to connect individual mechanics to the experience we wanted players to have. Playtesting helped me look beyond how I expected the game to work and pay attention to what players actually felt.",
        ],
      },
    ],
    gallery: [
      {
        src: "media/artifact-ambush/title-screen.png",
        alt: "Artifact Ambush title screen with the game logo and a prompt to continue.",
      },
      {
        src: "media/artifact-ambush/gameplay-screen.png",
        alt: "Artifact Ambush four-player arena gameplay with the coin counter and player controls.",
      },
      {
        src: "media/artifact-ambush/win-screen.png",
        alt: "Artifact Ambush victory screen announcing the first player to collect 20 coins.",
      },
    ],
  },
  {
    slug: "fixtape",
    title: "Fixtape",
    summary: "Save your cinema job by cutting inappropriate frames out of a film before they reach the big screen.",
    category: "GAME JAM",
    role: "Game Designer",
    description: "In Fixtape, you play as an old-school movie theatre employee. After accidentally playing an 18+ film in a cinema filled with kids, it's your job to make sure no inappropriate scenes make it onto the big screen. Your only option? Cut all the bad frames out of the old movie tape before they are shown and hopefully keep your job in the process.",
    theme: "tape",
    image: "media/fixtape-icon.png",
    imageAlt: "Fixtape title with a vintage film reel",
    video: "media/fixtape/fixtape-full-gameplay.mp4",
    previewVideo: "media/fixtape/fixtape-hover.mp4",
    team: "3 Devs",
    timeframe: "30 Hours",
    tools: "Unity",
    software: [
      { name: "Blender", icon: "media/software/blender.svg" },
      { name: "Unity", icon: "media/software/unity.svg" },
      { name: "Photoshop", icon: "media/software/photoshop.svg" },
    ],
    platform: "PC / WEB",
    genre: "Arcade / Simulation",
    contributions: [
      "Playtesting / Balancing",
      "Input design",
      "Clarity and quality of life",
      "Audio",
    ],
    teamCredits: {
      before: "Luckily, I had the pleasure of tackling it with ",
      members: [
        { name: "Ernst Verbeuren", url: "https://ernstverbeuren.dev" },
        { name: "Yelyzaveta Skorohliad" },
      ],
      after: ", who also worked really hard to bring our game to life.",
    },
    results: "Creating Fixtape earned us second place among our classmates. That was great to hear, especially with so many awesome games made during the jam.",
    url: "https://kanokoaomi.itch.io/fixtape",
    timeline: [
      {
        id: "game-jam",
        title: "Game Jam",
        paragraphs: ["With a 30-hour time limit, this game jam felt insanely fast. The goal was to create a creative and intriguing mechanic around the theme 'Old School'."],
        showTeam: true,
      },
      {
        id: "initial-brainstorm",
        title: "Initial Brainstorm",
        paragraphs: [
          "The team and I headed outside and took our time brainstorming. We combined our creative minds to come up with game ideas, weighing each one against its scope and technical difficulty. Eventually, we settled on cutting a film tape and worked out the concept from there.",
          "We designed the main game loop and explored mechanics and story before opening Unity. It was a great way to develop our ideas without jumping straight into implementation.",
        ],
      },
      {
        id: "game-design-decisions",
        title: "Game Design Decisions",
        paragraphs: [
          "Once production was underway, I took the initiative to gather people to playtest our game. Watching them play gave me useful insights into player clarity and the overall experience.",
          "This led to adding clear red exclamation marks to identify the bad scenes players needed to cut out and a continuously scrolling film strip instead of one that stopped. I also took on the game's input design.",
        ],
      },
      {
        id: "personal-touch",
        title: "Personal Touch",
        paragraphs: [
          "To stand out creatively, we decided to film our own movie scenes for the tapes. I had a blast filming both unpleasant and pleasant scenes with my teammates.",
          "After the game ends, you can even watch the film you cut together. Seeing your own edits play back gives the game a personal touch and makes each run feel unique.",
        ],
      },
      {
        id: "results",
        title: "Results",
        showResults: true,
      },
      {
        id: "learnings",
        title: "Learnings",
        paragraphs: [
          "I learned to weigh an idea's creative potential against what we could realistically build. Working out the game loop before opening the engine gave us a clear direction within a tight deadline.",
          "Playtesting also taught me to judge clarity through players' actions. Small changes to visual cues, pacing and controls can make a big difference to how a mechanic feels. The experience encouraged me to take initiative and turn observations into concrete design changes.",
        ],
      },
    ],
    gallery: [
      {
        src: "media/fixtape/menu-screen.png",
        alt: "Fixtape main menu with Play, Controls and Quit options beside a film reel.",
      },
      {
        src: "media/fixtape/gameplay-7-percent.png",
        alt: "Fixtape gameplay at 7 percent, with film strips and scissors ready to cut inappropriate scenes.",
      },
      {
        src: "media/fixtape/gameplay-17-percent.png",
        alt: "Fixtape gameplay at 17 percent, showing two film strips and the cutting tool.",
      },
      {
        src: "media/fixtape/game-over.png",
        alt: "Fixtape game over screen with a black-and-white movie scene and a restart prompt.",
      },
    ],
  },

];

export function projectNumber(project: Project): string {
  return String(
    projects.findIndex((item) => item.slug === project.slug) + 1,
  ).padStart(2, "0");
}
