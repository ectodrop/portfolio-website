import { ProjectProps } from "@/proptypes"

const projects: ProjectProps[] = [
    {
        title: "Self-Hosted Kubernetes Platform",
        description: "I run my own k3s cluster for side projects, tucked behind a WireGuard VPN. Everything shares one Postgres cluster through CloudNativePG, migrations run in init containers, and scheduled work runs as CronJobs.",
        links: [],
    },
    {
        title: "Parallel Flocking Simulation (OpenMP + MPI)",
        description: "Boids in C++, parallelized with OpenMP and MPI and run on the SciNet cluster. With a spatial grid for neighbour lookups it got about 9x faster on 12 cores.",
        links: [
            { kind: "github", url: "https://github.com/ectodrop/boids" },
        ],
    },
    {
        title: "GPU Pathtracing Renderer",
        description: "I wanted to learn more about computer graphics, so I started as low level as I could and wrote a pathtracer from scratch in C++ and OpenGL. The BVH traversal runs on the GPU.",
        links: [
            { kind: "github", url: "https://github.com/ectodrop/lightweight-renderer" },
        ],
    },
    {
        title: "Terminal Packet Sniffer",
        description: "Basically Wireshark in the terminal, written in C with libpcap and ncurses. I did the packet detail view and the filters.",
        links: [
            { kind: "github", url: "https://github.com/vai9er/termShark" },
        ],
    },
    {
        title: "GridWay: Game Jam Winner",
        description: "Made in 72 hours for Mini Jam 179. Out of 80 entries, it took 1st place for Enjoyment in the community vote.",
        links: [
            { kind: "itch", url: "https://itch.io/jam/mini-jam-179-energy/rate/3363350" },
        ],
    },
    {
        title: "Loop: Capstone Game",
        description: "Our capstone game, made in Unity with a team of 10 and shown at the Level Up Showcase to thousands of attendees. I worked on the core gameplay.",
        links: [
            { kind: "github", url: "https://github.com/ectodrop/loop-game" },
            { kind: "itch", url: "https://ectodrop.itch.io/loop" },
        ],
    },
    {
        title: "Course Prerequisite Scraper",
        description: "Scrapes UTSC course data so you can look up everything a course requires, or every course that requires it.",
        links: [
            { kind: "github", url: "https://github.com/ectodrop/Course-Scraper" },
        ],
    },
    {
        title: "Aseprite Frame Reduction Script",
        description: "A small Aseprite script for cutting frames out of GIFs. You pick a step size and it shows you which frames will get deleted.",
        links: [
            { kind: "github", url: "https://github.com/ectodrop/Aseprite-Scripts" },
        ],
    },
    {
        title: "Handwritten Digit Neural Network",
        description: "A neural network written from scratch in C for an AI course. It learned to read hand-drawn digits.",
        links: [],
    },
    {
        title: "Compactor",
        description: "Having a lot of time on my hands in the summer of 2020, I released my biggest game to date!",
        links: [
            { kind: "itch", url: "https://ectodrop.itch.io/compactor" },
        ],
    },
]

export default projects;
