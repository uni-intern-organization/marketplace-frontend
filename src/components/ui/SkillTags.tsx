import { parseSkills } from '../../utils/skills'

interface SkillTagsProps {
  skills: string
  max?: number
  className?: string
}

/** Отдельные бейджи навыков с переносом строк */
export function SkillTags({ skills, max = 48, className = '' }: SkillTagsProps) {
  const list = parseSkills(skills).slice(0, max)
  if (list.length === 0) return null

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {list.map((skill) => (
        <span
          key={skill}
          className="inline-flex max-w-full items-center rounded-md border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-800"
        >
          <span className="truncate">{skill}</span>
        </span>
      ))}
    </div>
  )
}
