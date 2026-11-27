import { ExperienceProps } from "@/proptypes";

export default function Experience(props: ExperienceProps) {
    return (
        <div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
                <h1>{props.company}</h1>
                <div>{props.startDate} - {props.endDate}</div>
            </div>
            <div className='text-primary-400'>
                {props.position}
            </div>
            <div className="flex flex-wrap gap-2 leading-6">
                {props.skills.map((skill, i) => {
                    return <span key={i} className="bg-primary-300 p-1 text-sm text-black">{skill}</span>
                })}
            </div>
            <ul className='mt-2 ml-5 list-disc space-y-1 leading-6 text-slate-400 text-sm'>
                {props.bullets.map((bullet, i) => <li key={i}>{bullet}</li>)}
            </ul>
        </div>
    )
}