export type ProjectLink = {
    kind: "github" | "itch" | "link",
    url: string,
}

export type ProjectProps = {
    title: string,
    description: string,
    links: ProjectLink[],
}

export type ExperienceProps = {
    company: string,
    position: string,
    startDate: string,
    endDate: string,
    bullets: string[],
    skills: string[],
}
