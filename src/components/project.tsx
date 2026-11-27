import { ProjectLink, ProjectProps } from "@/proptypes"
import { FaExternalLinkAlt, FaGithub, FaItchIo } from "react-icons/fa"

const linkMeta: Record<ProjectLink["kind"], { label: string, Icon: typeof FaGithub }> = {
    github: { label: "Source code", Icon: FaGithub },
    itch: { label: "Play on itch.io", Icon: FaItchIo },
    link: { label: "Website", Icon: FaExternalLinkAlt },
}

export default function ProjectDescription(props: ProjectProps) {
    return (
        <div className="h-full flex flex-col gap-2 p-4 bg-primary-700 border border-primary-600 hover:border-primary-400 duration-200">
            <div className="flex items-start justify-between gap-4">
                <h2 className="font-bold leading-7">{props.title}</h2>
                <div className="flex gap-3 shrink-0 pt-1">
                    {props.links.map((link, i) => {
                        const { label, Icon } = linkMeta[link.kind]
                        return (
                            <a key={i} href={link.url} target="_blank" rel="noopener noreferrer"
                               title={label} aria-label={`${props.title}: ${label}`}
                               className="text-primary-400 hover:text-primary-200 duration-200">
                                <Icon size="1.25em" />
                            </a>
                        )
                    })}
                </div>
            </div>
            <p className="text-sm leading-6 text-primary-400">{props.description}</p>
        </div>
    )
}
