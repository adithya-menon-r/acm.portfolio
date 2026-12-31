// Structure for a single stat
export type StatItem = {
  value: number;
  prefix?: string; // Before the number
  suffix?: string; // After the number
};

// Define the structure for a single event
export type Event = {
  name: string;
  category: string;
  sortDate: string;
  displayDate: string;
  details: string;
  report: string;
  mainImage: string;
  sponsors?: string[]; // Optional
  stats?: StatItem[]; // Optional
  gallery?: string[]; // Optional
  tags: string[];
};

// A simple utility to create URL-friendly IDs from event names
export const slugify = (text: string): string => {
  return text
    .toLowerCase() // Convert to lowercase
    .trim() // Remove whitespace from both ends
    .replace(/\s+/g, "-") // Replace spaces with dashes
    .replace(/[^\w-]+/g, ""); // Remove all non-word chars
  //All these are just in
};

// Each event slug is stored here with its name as the key
export const eventDb: Record<string, Event> = {
  "backend-development-workshop": {
    //events/backend-development-workshop is the route
    name: "Backend Development Workshop",
    category: "Workshop",
    sortDate: "2024-07-24",
    displayDate: "24 Jul 2024",
    details: "24-25th Jul 2024 | Academic Block 3",
    report:
      "The ACM Student Club at Amrita Coimbatore kicked off technical workshops for the year 2024-25 with a workshop on backend development fundamentals. Participants were introduced to the concepts of backend development such as APIs and MVC models. The workshop was completely hands-on with participants building CRUD APIs using Express.js and Node.js and testing them using Postman.\n\nThe workshop attracted predominantly undergraduate students in their second and third years. The attendee profile included undergraduate students with basic programming knowledge seeking to enhance their backend development capabilities for academic projects and career preparation.",
    mainImage: "/events/backend-workshop.jpg",
    stats: [{ prefix: "Over ", value: 70, suffix: " Participants" }],
    tags: [
      "#BackendDevelopment",
      "#ACM",
      "#Amrita",
      "#ExpressJS",
      "#NodeJS",
      "#Postman",
      "#Workshop",
    ],
  },

  "winter-of-code-2024-25": {
    //events/winter-of-code-2024-25 is the route
    name: "Winter of Code 2024-25",
    category: "Challenge",
    sortDate: "2024/12/17",
    displayDate: "Winter 2024-25",
    details: "17th Dec 2024 - 5th Mar 2025",
    report:
      "The Winter of Code held at ACM Amrita!, this was an open-source coding challenge to the participants. Developers contributed to a range of exciting projects, collaborating, and pushed their skills to new heights. A gamified leaderboard system kept the competition fierce, with participants vying for top spots through consistent contributions and innovative solutions. The event not only fostered a spirit of community and learning but also highlighted the power of open-source collaboration in driving technological advancement.",
    mainImage: "/events/winter-of-code-24-25/woc-24-25-1.JPG",
    stats: [{ prefix: "A Turnout of Over  ", value: 280, suffix: " Students" }],
    gallery: [
      "/events/winter-of-code-24-25/woc-24-25-2.JPG",
      "/events/winter-of-code-24-25/woc-24-25-3.JPG",
      "/events/winter-of-code-24-25/woc-24-25-4.JPG",
      "/events/winter-of-code-24-25/woc-24-25-5.JPG",
    ],
    tags: ["#WinterOfCode", "#ACM", "#Amrita", "#OpenSource", "#Challenge"],
  },

  "web-101": {
    //events/web-101 is the route
    name: "Web 101",
    category: "Workshop",
    sortDate: "2025/02/25",
    displayDate: "25 Feb 2025",
    details: "25th February 2025 | Seminar Hall, Academic Block 3",
    report:
      "Webdev 101 marked the start of the CS101 series of events for 2024-25. The workshop provided a holistic introduction to web development with a good mix of hands-on and theory. Pariticpants learnt the ins and outs of modern frontend development frameworks like React by building a todo app and a login page, complete with backend integration. There was a live coding session where the attendees were made to code a website, and the speakers were coding live along with the attendees. Doubts were discussed and cleared. At the end of the workshop, a Q/A session was also held.",
    mainImage: "/events/web-101-workshop/web-101-1.JPG",
    gallery: [
      "/events/web-101-workshop/web-101-2.JPG",
      "/events/web-101-workshop/web-101-3.JPG",
      "/events/web-101-workshop/web-101-4.JPG",
    ],
    stats: [{ prefix: "Over ", value: 100, suffix: " Students Joined" }],
    tags: ["#Webdev101", "#CS101", "#ACM", "#Amrita", "#Workshop"],
  },

  "hack-101": {
    //events/hack-101 is the route
    name: "Hack 101",
    category: "Hackathon",
    sortDate: "2025/03/04",
    displayDate: "04 Mar 2025",
    details: "4th March 2025 | Academic Block 3",
    report:
      "The CS101 series of events ended with a bang that was the Hack101 event. Hack 101 was a 12-hour hackathon where participants flexed the skills they learnt in the workshops leading up to the event. The hackathon was completely open and participants built a wide variety of projects on a wide range of topics from 2D platformers to movie recommendation systems. The winners were awarded with cash prizes and certificates. ",
    mainImage: "/events/hack-101-hackathon/hack-101-1.jpg",
    gallery: [
      "/events/hack-101-hackathon/hack-101-2.JPG",
      "/events/hack-101-hackathon/hack-101-3.JPG",
      "/events/hack-101-hackathon/hack-101-4.JPG",
      "/events/hack-101-hackathon/hack-101-5.JPG",
    ],
    stats: [
      { value: 80, prefix: "Upwards of ", suffix: " People Participated" },
    ],
    tags: ["#Hack101", "#CS101", "#ACM", "#Amrita", "#Hackathons"],
  },

  "langchain-101": {
    //events/langchain-101 is the route
    name: "LangChain 101",
    category: "Workshop",
    sortDate: "2025/03/27",
    displayDate: "27 Mar 2025",
    details: "27th March 2025 | Seminar Hall, Academic Block 3",
    report:
      "Langchain 101 was the second workshop in the CS101 series, with partcipants diving headfirst into incorporating LLMs into their applications. Participants built chatbots using Langchain and fine-tuned them to get accurate responses.Participants implemented concepts like Retrieval Augmented Generation (RAG), training LLMs to write blockchain code using provided documentation and agents & tool integration. Participants were tasked with building a chatbot interface using Streamlit and LangChain. This hands-on project allowed attendees to apply their newly acquired knowledge in a practical context, fostering innovation and creativity.",
    mainImage: "/events/langchain-101-workshop/langchain-101-1.jpg",
    stats: [{ value: 90, prefix: "More Than ", suffix: " Atendees" }],
    gallery: [
      "/events/langchain-101-workshop/langchain-101-2.jpg",
      "/events/langchain-101-workshop/langchain-101-3.jpg",
    ],
    tags: [
      "#Langchain101",
      "#CS101",
      "#ACM",
      "#Amrita",
      "#LLM",
      "#Chatbots",
      "#Workshop",
    ],
  },

  "git-github-foundations-workshop": {
    //events/git-github-foundations-workshop is the route
    name: "Git & GitHub Foundations Workshop",
    category: "Workshop",
    sortDate: "2025/07/02",
    displayDate: "02 Jul 2025",
    details: "2nd Jul 2025 | Seminar Hall, Academic Block 3",
    report:
      "The hands-on Git & GitHub foundations workshop held at ACM Amrita. Participants mastered repository management, version control workflows, branching strategies, and collaborative development practices. The workshop wrapped up with live PR demonstrations and comprehensive open source collaboration guidance. The workshop attracted students from various academic years.",
    mainImage: "/events/git-workshop/git-workshop-1.jpg",
    stats: [{ prefix: "Attended By Over ", value: 200, suffix: " Students" }],
    gallery: ["/events/git-workshop/git-workshop-2.jpg"],
    tags: [
      "#ACM",
      "#Amrita",
      "#Git",
      "#GitHub",
      "#VersionControl",
      "#OpenSource",
      "#Collaboration",
      "#Workshop",
    ],
  },

  "how-to-win-a-hackathon": {
    //events/how-to-win-a-hackathon is the route
    name: "How to Win a Hackathon",
    category: "Workshop",
    sortDate: "2025/07/03",
    displayDate: "03 Jul 2025",
    details: "3rd Jul 2025 | Seminar Hall, Academic Block 3",
    report:
      "How to Win a Hackathon was a comprehensive hackathon mastery workshop with 80+ participants, equipping students with winning strategies. Participants gained expertise in team formation, problem selection, idea validation, and crucial storytelling techniques. The session featured live ideation challenges and hands-on demonstrations of Generative AI, Agentic AI, and low-code tools.",
    mainImage: "/events/how-to-win-hack/how-to-win-hack-1.jpg",
    stats: [
      { prefix: "Attendance exceeded ", value: 80, suffix: " Participants" },
    ],
    gallery: ["/events/how-to-win-hack/how-to-win-hack-2.jpg"],
    tags: [
      "#ACM",
      "#Amrita",
      "#Hackathon",
      "#TeamFormation",
      "#AITools",
      "#Ideation",
      "#TechStack",
      "#Workshop",
    ],
  },

  "gen-ai-workshop": {
    //events/generative-ai-workshop is the route
    name: "GenAI Workshop",
    category: "Workshop",
    sortDate: "2025/07/17",
    displayDate: "17 Jul 2025",
    details: "17th Jul 2025 | Anugraha Hall, Academic Block 3",
    report:
      "ACM Amrita successfully organised a Generative AI workshop conducted by Ms. Smitha Mave, an Engineering Lead at Google. The session introduced students to key Gen AI tools like ChatGPT and Gemini, covering prompt engineering and real world applications in coding, academic writing, and research. The workshop emphasized ethical AI use, human oversight, and gave students practical insights into boosting productivity, creativity & encouraging further exploration of Generative AI.",
    mainImage: "/events/gen-ai-workshop/gen-ai-workshop-1.jpg",
    stats: [{ prefix: "More than ", value: 60, suffix: " Attended" }],
    gallery: ["/events/gen-ai-workshop/gen-ai-workshop-2.jpg"],
    tags: [
      "#ACM",
      "#Amrita",
      "#GenerativeAI",
      "#ChatGPT",
      "#Gemini",
      "#PromptEngineering",
      "#Google",
      "#Workshop",
    ],
  },

  "bootstrap-2025": {
    //events/bootstrap-2025 is the route
    name: "Bootstrap 2025",
    category: "Induction",
    sortDate: "2025/09/17",
    displayDate: "17 Sep 2025",
    details: "17th September 2025 | Anugraha Hall, Academic Block 3",
    report: `The Amrita Coimbatore ACM Student Chapter successfully conducted "ACM Bootstrap '25," its annual induction program. The primary objective of the event was to introduce the student chapter to the freshers and junior students of the university, detail its vision and activities, and encourage them to become active members. The program featured an insightful address by a distinguished alumnus, presentations from the core team, and an interactive quiz. Furthermore, the event also served as the official launchpad for the Defang.io Hackathon, setting the stage for a month of innovation and learning.`,
    mainImage: "/events/bootstrap-2025/bootstrap-2025-1.jpg",
    stats: [{ prefix: "Welcomed Over  ", value: 180, suffix: " Students" }],
    gallery: [
      "/events/bootstrap-2025/bootstrap-2025-2.jpg",
      "/events/bootstrap-2025/bootstrap-2025-3.jpg",
      "/events/bootstrap-2025/bootstrap-2025-4.jpg",
      "/events/bootstrap-2025/bootstrap-2025-5.jpg",
    ],
    tags: ["#ACM", "#Induction", "#Amrita", "#Tech", "#Community"],
  },

  "defang-io-hackathon": {
    //events/defang-io-hackathon is the route
    name: "Defang.io Hackathon 2025",
    category: "Hackathon",
    sortDate: "2025/09/17",
    displayDate: "17 Sep 2025",
    details: "17th September 2025 | Anugraha Hall, Academic Block 3",
    report:
      "The Defang.io Hackathon was officially launched as part of the ACM Bootstrap '25 activities, marking the beginning of a focused and technically engaging competition. Participants were challenged to build a personalized Learning Management System (LMS) leveraging Generative AI, MCP, Agentic AI, and other cutting-edge technologies, with Defang powering cloud deployments and services. The competition showcased incredible innovation and teamwork, culminating in outstanding projects from all participants.\n\nWinners:\n🥇 1st Place: Error_404 (Rajas Mirzapure, Prakhar Goyal, Arin Pal, Narendra R)\n🥈 2nd Place: The Secret Agents (Rakeshkumar, S N Deepak, Abinithi S)\n🥉 3rd Place: Bug Busters (Sanjjiiev S, Sanjai PG, Karthikkashree E, Manasha P Y)",
    mainImage: "/events/defang-hackathon/defang-hackathon-1.jpg",
    sponsors: ["/events/defang-hackathon/defang-sponsor.svg"],
    stats: [{ prefix: "Engaged Over ", value: 100, suffix: " Participants" }],
    gallery: [
      "/events/defang-hackathon/defang-hackathon-2.JPG",
      "/events/defang-hackathon/defang-hackathon-3.JPG",
      "/events/defang-hackathon/defang-hackathon-4.JPG",
      "/events/defang-hackathon/defang-hackathon-5.jpg",
    ],
    tags: [
      "#DefangHackathon",
      "#Hackathons",
      "#ACM",
      "#Amrita",
      "#Tech",
      "#Innovation",
      "#Cloud",
    ],
  },

  "blueprint-workshop-ep1": {
    //events/blueprint-workshop-ep1 is the route
    name: "Blueprint Workshop - EP1 (P2P)",
    category: "Workshop",
    sortDate: "2025/11/26",
    displayDate: "26 Nov 2025",
    details: "26th November 2025 | Anugraha Hall, Academic Block 3",
    report:
      `We designed the Blueprint workshop series on a simple premise: system design feels abstract until you start reverse engineering a real world problem. To set the tone for the series, Episode 01 focused on tearing down Rainstorm's P2P architecture.
       We explored its decentralized model to better understand how distributed systems maintain robustness without a central point of failure. By analysing the differences between peer-to-peer and traditional client-server setups, we got a clear look at the engineering decisions that go into building fault tolerant networks. But we didn't stop at theory. We dug into the actual code structure, using Go to see how concepts like concurrency and file chunking are implemented in practice. From architectural diagrams to live interactions between trackers, peers, and checksums, this session established the Blueprint approach: bridging the gap between high level concepts and the clean code required to make them scalable.`,
    mainImage: "/events/blueprint-workshop/blueprint-workshop-ep1-1.jpg",
    stats: [{ prefix: "Seeded Ideas to Over ", value: 50, suffix: " Active Peers in the Network" }],
    gallery: [
      "/events/blueprint-workshop/blueprint-workshop-ep1-2.jpg",
      "/events/blueprint-workshop/blueprint-workshop-ep1-3.jpg",
      "/events/blueprint-workshop/blueprint-workshop-ep1-4.jpg",
    ],
    tags: [
      '#Blueprint',
      "#SystemDesign",
      "#P2P",
      "#Torrenting",
      "#ACM",
      "#Amrita",
      "#Tech",
      "#Innovation",
      "#Workshop",
      "#Golang"
    ],
  },

  "winter-of-code-2026": {
    //events/winter-of-code-2026 is the route
    name: "Winter of Code 2026",
    category: "Challenge",
    sortDate: "2026/01/03",
    displayDate: "Winter 2025-26",
    details: "03rd Jan 2026 - 9th Jan 2026",
    report: "Following the tremendous success of the first edition, we knew we had to bring Winter of Code back. This time, we collaborated with Anokha 2026, our campus's annual national-level techfest, to bring our event to a much larger stage. This allowed us to expand our participant base well beyond just our own campus. We decided to cap registrations at exactly 100 participants - and every single spot filled up within just a few days. It was awesome to see that level of enthusiasm from the community right out of the gate.\n\nBecause the timeline was a lot tighter this year, we decided to switch to a sprint strategy. Instead of issues being claimed on a first-come, first-served basis, we left them open for anyone to grab at any time. It turned into a fast paced race: the first PR that met all the maintainer's criteria got merged and scored the bounty. To handle the strategy shift, the chaos of an expanded project list, and multiple devs racing for the same issues, we shipped a fully redesigned platform. We integrated repo and issue search features right into the platform so participants could find what they needed in one place. We also deployed our custom GitHub bot to automate workflows and take the manual load off our maintainers. Watching the participants thrive under the sprint pressure was a great reminder of the core spirit of open-source - bringing developers together to collaborate, learn, and build.",
    mainImage: "/events/winter-of-code-26.png",
    stats: [{ prefix: "An Exclusive Cohort of ", value: 100, suffix: " Devs" }],
    tags: ["#WinterOfCode", "#Anokha26", "#ACM", "#Amrita", "#OpenSource", "#Challenge"],
  },

  "java-basics-workshop": {
    //events/java-basics-workshop is the route
    name: "Java Basics Workshop",
    category: "Workshop",
    sortDate: "2026/02/05",
    displayDate: "05 Feb 2026",
    details: "5th February 2026 | Anugraha Hall, Academic Block 3",
    report:
      "The session aimed to equip students with foundational programming skills and essential career guidance, successfully bridging the gap between academic learning and industry expectations.\n\nThe workshop kicked off with an engaging overview of Java's relevance in today's software industry. Students were introduced to essential concepts in a simple, digestible way, covering basic syntax, data types, control structures, and Object-Oriented Programming principles. Beyond writing code, the session focused heavily on career preparation. Students received actionable advice on how to leverage Java in technical interviews, along with strategies for effective learning and skill development.\n\nThe event concluded with an active Q&A session where participants were highly engaged, stepping up to clarify their technical queries and solidify their understanding. To ensure continuous learning, participants were given access to a curated GitHub repository serving as a self-paced learning hub. This repository features foundational resources, practice assignments, reference materials, and an introduction to advanced Java topics to help students strengthen their knowledge independently.",
    mainImage: "/events/java-basics-workshop.png",
    stats: [{ prefix: "Over ", value: 100, suffix: " Students Inherited the Basics" }],
    tags: [
      "#Java",
      "#ACM",
      "#Amrita",
      "#Java",
      "#OOP",
      "#CareerGuidance",
      "#Placements",
      "#Workshop",
    ],
  },

  "girls-hackathon-2026": {
    //events/girls-hackathon-2026 is the route
    name: "Girl's Hackathon 2026",
    category: "Hackathon",
    sortDate: "2026/02/19",
    displayDate: "19 Feb 2026",
    details: "19th February 2026 | Seminar Hall, Academic Block 3",
    report:
      "The Amrita Vishwa Vidyapeetham ACM Student Chapter organised a 12-hour Girls Hackathon on February 19, 2026, aimed at encouraging innovation, hands-on learning, and collaborative problem-solving among female developers from 1st, 2nd, and 3rd years. A total of 32 teams participated, with team sizes ranging from 1 to 3 members, supported by a team of 5 ACM volunteers.\n\nTo promote spontaneous creativity, the problem themes were revealed only during the inauguration. The three themes were:\n- Tech for Good - solutions focused on social, environmental, or community impact\n- Tech for Fun - engaging and interactive digital applications\n- Tech for Proving Developer Skills - projects showcasing technical depth using Blockchain, AI, and ML\n\nTeams were given 1.5 hours for brainstorming before moving into the development phase.\n\nThe evaluation was conducted in three rounds. The first two rounds focused on idea clarity and development progress, with mentorship provided throughout. In the final round, 6 shortlisted teams presented their projects before faculty judges. Projects were evaluated based on technical excellence, uniqueness of the problem statement, and novelty.",
    mainImage: "/events/girls-hackathon-2026/girls-hackathon-2026-1.jpg",
    sponsors: ["/events/girls-hackathon-2026/tartlabs-sponsor.jpeg"],
    stats: [{ value: 32, suffix: " Teams Competed" }],
    gallery: [
      "/events/girls-hackathon-2026/girls-hackathon-2026-2.jpg",
      "/events/girls-hackathon-2026/girls-hackathon-2026-3.jpg",
      "/events/girls-hackathon-2026/girls-hackathon-2026-4.jpg",
      "/events/girls-hackathon-2026/girls-hackathon-2026-5.jpg",
    ],
    tags: [
      "#GirlsHackathon",
      "#Hackathon",
      "#ACM",
      "#Amrita",
      "#WomenInTech",
      "#Innovation",
      "#TechForGood",
    ],
  },

  "works-on-my-machine-docker-workshop": {
    name: "Works on My Machine – Docker Workshop",
    category: "Workshop",
    sortDate: "2026/07/16",
    displayDate: "16 Jul 2026",
    details: "16th July 2026 | A104, Academic Block 3",
    report: "The Amrita Vishwa Vidyapeetham ACM Student Chapter conducted a hands-on Docker Workshop as part of its ongoing workshop series aimed at building practical containerization skills among students. The session drew 40+ participants, primarily second-year CSE students, with Python/Flask used as the running example throughout the hands-on activities.\n The workshop followed a structured, hands-on format: \n -  Check-in and welcome \n - Module presentation covering Dockerfile concepts and best practices \n - Hands-on lab activity interspersed with the presentation, allowing participants to apply concepts as they were introduced \n - Wrap-up with feedback collection via Microsoft Forms and a short introduction to the ACM Student Chapter",
    mainImage: "/events/docker-workshop/docker-1.jpg",
    stats: [{ value: 40, suffix: " + Participants" }],
    gallery: [
      "/events/docker-workshop/docker-2.jpg",
      "/events/docker-workshop/docker-3.jpg",
      "/events/docker-workshop/docker-4.jpg",
      "/events/docker-workshop/docker-5.jpg",
      "/events/docker-workshop/docker-6.jpg",
      "/events/docker-workshop/docker-7.jpg",
      "/events/docker-workshop/docker-8.jpg",
      "/events/docker-workshop/docker-9.jpg",
      "/events/docker-workshop/docker-10.jpg",
    ],
    tags: [
      "#Docker",
      "#DevOps",
      "#Workshop",
      "#ACM",
      "#Amrita"
    ],
  },

  "bootstrap-2026": {
    //events/bootstrap-2026 is the route
    name: "Bootstrap 2026",
    category: "Induction",
    sortDate: "2026/08/06",
    displayDate: "06 Aug 2026",
    details: "6th August 2026 | Anugraha Hall, Academic Block 3",
    report:
      "The Amrita ACM Student Chapter organized \"Bootstrap 2026,\" an induction ceremony to formally welcome new members into the chapter and introduce them to ACM's mission, activities, and opportunities for technical growth. The event brought together students, faculty, and distinguished chief guests from the industry, with an enthusiastic turnout of students from all four years.\n\nThe chapter was honoured to host two chief guests. Mr. Devaraja G, Lead Software Engineer at SprintFour and an alumnus of Amrita Vishwa Vidyapeetham, has built a versatile career in software engineering, with full-stack development roles including at Nanomarx, and as the founder of TheFuturAcad. Ms. Janaki B, Customer Service Engineering Manager at Accenture, brought close to 19 years of experience in software development and currently serves as a Technical Lead for a banking client, focusing on AI-driven enhancements. In her address, she reflected on how the industry has evolved and encouraged inductees to stay adaptable and embrace new technical areas as opportunities for growth.\n\nThe program began with a welcome address and an introduction to the ACM Student Chapter, followed by the addresses from both chief guests. This was followed by the formal induction of new members and an overview of why students should join the ACM Student Chapter and how to join. Students interested in joining as Core Members or ACM Members applied and went through an interview process for selection.\n\nAttendees appreciated the opportunity to interact with industry professionals and found the guest addresses insightful for understanding real-world software engineering roles. Many expressed enthusiasm about contributing to upcoming chapter activities, including hackathons, workshops, and technical sessions.",
    mainImage: "/events/bootstrap-2026/bootstrap-2026-1.jpg",
    stats: [{ prefix: "Welcomed ", value: 50, suffix: "+ Students" }],
    gallery: [
      "/events/bootstrap-2026/bootstrap-2026-2.jpg",
      "/events/bootstrap-2026/bootstrap-2026-3.jpg",
      "/events/bootstrap-2026/bootstrap-2026-4.jpg",
    ],
    tags: ["#ACM", "#Induction", "#Amrita", "#Tech", "#Community"],
  },

  "code-it-connect-it-python-workshop": {
    //events/code-it-connect-it-python-workshop is the route
    name: "Code it. Connect it. – Python Workshop",
    category: "Workshop",
    sortDate: "2026/10/09",
    displayDate: "09 Oct 2026",
    details: "9th October 2026 | Anugraha Hall, Academic Block 3",
    report:
      "The ACM Student Chapter, in collaboration with the OpenAI Student Collective, hosted \"Code it. Connect it. – Python Workshop\", an introductory workshop for first-year students. The session combined an introduction to Python with a practical exploration of ChatGPT Work and plugins.\n\nParticipants were shown how AI can be used for studying, understanding difficult concepts, coding, preparing presentations, and working on academic projects. Hands-on plugin activities gave students the chance to try these workflows for themselves. The focus was on discovering what is possible and using these tools meaningfully in everyday student life.\n\nThe workshop was attended by 50+ students, primarily first-year undergraduates, especially engineering and computer science students who were still exploring programming, AI tools, and university life. A joint poster was shared through first-year class groups, with faculty and student representatives helping spread the word. Many in the audience were exploring ChatGPT Work and its plugins for the first time, and the session wrapped up with an introduction to upcoming studio sessions for students to keep exploring and building.",
    mainImage: "/events/python-chatgpt-workshop/python-chatgpt-workshop-1.jpg",
    stats: [{ value: 50, suffix: "+ Students Attended" }],
    gallery: [
      "/events/python-chatgpt-workshop/python-chatgpt-workshop-2.jpg",
      "/events/python-chatgpt-workshop/python-chatgpt-workshop-3.jpg",
      "/events/python-chatgpt-workshop/python-chatgpt-workshop-4.jpg",
      "/events/python-chatgpt-workshop/python-chatgpt-workshop-5.jpg",
    ],
    tags: [
      "#Python",
      "#ChatGPT",
      "#AI",
      "#OpenAI",
      "#ACM",
      "#Amrita",
      "#Workshop",
    ],
  },
  "train-your-own-ai": {
    //events/train-your-own-ai is the route
    name: "Train Your Own AI",
    category: "Workshop",
    sortDate: "2026/12/09",
    displayDate: "09 Dec 2026",
    details: "9th December 2026 | Seminar Hall, Academic Block 3",
    report:
      "\"Train Your Own AI\" was a hands-on machine learning workshop where students taught a computer to recognise their own hand gestures, then used that model to play a game. The session opened with a simple question: can a computer see your hand? Students learned that a computer only sees a grid of pixels, each just three numbers for red, green and blue, and that, just as people learn to recognise a cat from the examples they have seen, a computer can learn patterns from labelled photos instead of hand-written rules.\n\nUsing Google's Teachable Machine, every participant collected webcam photos of an open hand and of no hand at all, trained an image model in the browser and tested it live, watching the confidence bars climb past 90%. Along the way the speakers explained why variety in the data matters, why recording the same pose a thousand times leads to overfitting, and how a neural network improves itself round after round during training.\n\nStudents then exported their models and loaded them into Stretch3, a version of Scratch with AI blocks, to control two games with their hands: Car Racer, where the gesture switches lanes to dodge oncoming cars, and Catch the Apples, where it moves a bowl to catch falling fruit. The session ended with a high-score challenge played with hands only, no keyboard, and a recap of how every student had just built an AI of their own.",
    mainImage: "/events/train-your-own-ai/train-your-own-ai-1.jpg",
    gallery: [
      "/events/train-your-own-ai/train-your-own-ai-2.jpg",
      "/events/train-your-own-ai/train-your-own-ai-3.jpg",
      "/events/train-your-own-ai/train-your-own-ai-4.jpg",
      "/events/train-your-own-ai/train-your-own-ai-5.jpg",
    ],
    tags: [
      "#MachineLearning",
      "#TeachableMachine",
      "#AI",
      "#ACM",
      "#Amrita",
      "#Workshop",
    ],
  },
  "hands-on-with-mcp": {
    //events/hands-on-with-mcp is the route
    name: "Hands-On with MCP – Building AI Integrations Using Codex",
    category: "Workshop",
    sortDate: "2026/12/16",
    displayDate: "16 Dec 2026",
    details: "16th December 2026 | Seminar Hall, Academic Block 3",
    report:
      "The ACM Student Chapter and the OpenAI Student Collective at Amrita Coimbatore hosted \"Hands-On with MCP – Building AI Integrations Using Codex\", the second workshop in their series. Over 100 students took part, and while plenty of computer science students were expected, the session drew participants from eight branches: CSE, CCE, EEE, AAR, CYS, ELC, AIM and MEE, including Mechanical Engineering, Automation and Robotics, and AI and Medical Engineering. The poster was shared through community channels and by university email, and students passed it on to friends in other departments.\n\nThe session opened with a simple question: what can an AI assistant actually do? The campus leads and speakers used the example of a single click. If you ask an assistant to press a button on a web page, how does it know which one to choose? A Playwright demonstration showed how the assistant can use the page structure to find the right button. The speakers then explained how the Model Context Protocol (MCP) lets an assistant discover and use tools, and walked through how to share a Python server as a package on PyPI, list it in the MCP Registry or publish it on the Apify Store.\n\nThe room was at its liveliest during the closing quiz, which mixed questions from the workshop with AI trivia, and prizes were given to the top three scorers.",
    mainImage: "/events/mcp-workshop/mcp-workshop-1.jpg",
    stats: [
      { value: 100, suffix: "+ Students Attended" },
    ],
    gallery: [
      "/events/mcp-workshop/mcp-workshop-2.jpg",
      "/events/mcp-workshop/mcp-workshop-3.jpg",
      "/events/mcp-workshop/mcp-workshop-4.jpg",
      "/events/mcp-workshop/mcp-workshop-5.jpg",
      "/events/mcp-workshop/mcp-workshop-6.jpg",
      "/events/mcp-workshop/mcp-workshop-7.jpg",
    ],
    tags: [
      "#MCP",
      "#Codex",
      "#AI",
      "#OpenAI",
      "#ACM",
      "#Amrita",
      "#Workshop",
    ],
  },
  "reinforcement-learning-battle-of-the-dots": {
    //events/reinforcement-learning-battle-of-the-dots is the route
    name: "Reinforcement Learning & Battle of the Dots",
    category: "Workshop",
    sortDate: "2026/12/22",
    displayDate: "22 Dec 2026",
    details: "22nd December 2026 | Seminar Hall, Academic Block 3",
    report:
      "The OpenAI Student Collective and the ACM Student Chapter at Amrita Coimbatore organised \"Reinforcement Learning and Battle of the Dots\", the third workshop in their series. Over 80 students from CSE, EEE, CCE, AI, ELC and AAR explored how an agent learns to make decisions by observing the results of its actions.\n\nStudents began by tracing two routes through a maze, where each step before the final move cost one point. A six-move route scored -5, while a two-step detour brought the score down to -7, and students used these scores to explain why the agent would favour the shorter route. In the Frost Lake lab, students followed an agent across a grid of slippery tiles, where a move to the right could send it in another direction. Through repeated attempts, the speakers explained how Q-learning updates the estimated value of a move and why an agent benefits from exploring unfamiliar routes.\n\nThe evening wrapped up with Battle of the Dots, hosted by campus leads Vinayak S and Sai Khaushik. For the \"Roast Your Human\" challenge, each participant asked their ChatGPT Dot to write a light-hearted observation about them based on previous conversations, and fourteen students took the microphone to read their entries to the audience. The organisers recognised the top three entries, with the second-place entry capturing a familiar contrast between a student's plans for an early start and the reality of the next morning: \"You go to bed like a disciplined CEO and wake up like the office is closed.\"",
    mainImage: "/events/rl-workshop/rl-workshop-1.jpg",
    stats: [{ value: 80, suffix: "+ Students Attended" }],
    gallery: [
      "/events/rl-workshop/rl-workshop-2.jpg",
      "/events/rl-workshop/rl-workshop-3.jpg",
      "/events/rl-workshop/rl-workshop-4.jpg",
      "/events/rl-workshop/rl-workshop-5.jpg",
      "/events/rl-workshop/rl-workshop-6.jpg",
      "/events/rl-workshop/rl-workshop-7.jpg",
      "/events/rl-workshop/rl-workshop-8.jpg",
    ],
    tags: [
      "#ReinforcementLearning",
      "#QLearning",
      "#AI",
      "#OpenAI",
      "#ACM",
      "#Amrita",
      "#Workshop",
    ],
  },
  "game-development-and-game-jam": {
    //events/game-development-and-game-jam is the route
    name: "Game Development & Game Jam",
    category: "Workshop",
    sortDate: "2026/12/29",
    displayDate: "29 Dec 2026",
    details: "29th December 2026 | Seminar Hall, Academic Block 3",
    report:
      "The fourth OpenAI Student Collective workshop at Amrita Coimbatore, \"Game Development and Game Jam\", introduced students to building playable games with GPT-6.3 Astra. With 80+ participants, the session was designed around building, testing and sharing a working game, rather than simply watching a demonstration.\n\nThe session began with a demonstration of how a game evolves through successive prompts. Students saw how changing a prompt could alter the setting, visual style, objectives, controls and gameplay mechanics, and were encouraged to test each version, identify what was not working and refine their instructions.\n\nStudents then took part in a live Game Jam. Each participant chose an original idea, built the game within the allotted time and tested it before submitting it to a custom platform that made every game available for others to play. Once submissions closed, students played their peers' games and rated them across multiple rounds of community voting, which determined the final winners.\n\nBy the end of the workshop, 67 unique playable games had been built and submitted. The highlight was seeing students use the same tools to create very different games, then celebrate the winners chosen by the community.",
    mainImage: "/events/game-jam-workshop/game-jam-workshop-1.jpg",
    stats: [
      { value: 80, suffix: "+ Students Attended" },
      { value: 67, suffix: " Games Built" },
    ],
    gallery: [
      "/events/game-jam-workshop/game-jam-workshop-2.jpg",
      "/events/game-jam-workshop/game-jam-workshop-3.jpg",
      "/events/game-jam-workshop/game-jam-workshop-4.jpg",
      "/events/game-jam-workshop/game-jam-workshop-5.jpg",
      "/events/game-jam-workshop/game-jam-workshop-6.jpg",
      "/events/game-jam-workshop/game-jam-workshop-7.jpg",
      "/events/game-jam-workshop/game-jam-workshop-8.jpg",
    ],
    tags: [
      "#GameJam",
      "#GameDev",
      "#AI",
      "#OpenAI",
      "#ACM",
      "#Amrita",
      "#Workshop",
    ],
  },
};
