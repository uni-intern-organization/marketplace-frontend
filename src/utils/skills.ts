/** Разбивает длинную строку навыков (через пробел) на отдельные технологии */
function tokenizeTechLine(line: string): string[] {
  const words = line.trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) return []
  if (words.length === 1) return [words[0]]

  const out: string[] = []
  let i = 0

  while (i < words.length) {
    const w = words[i]

    if (w === 'Java' && i + 1 < words.length && /^\d/.test(words[i + 1])) {
      let token = `${w} ${words[i + 1]}`
      i += 2
      if (i < words.length && words[i] === '+') {
        token += '+'
        i++
      }
      out.push(token)
      continue
    }

    if (w === 'Spring' && i + 1 < words.length) {
      if (words[i + 1] === 'Data' && i + 2 < words.length && words[i + 2] === 'JPA') {
        out.push('Spring Data JPA')
        i += 3
        continue
      }
      const springSecond = ['Boot', 'Security', 'Data', 'Cloud', 'MVC', 'Web']
      if (springSecond.includes(words[i + 1])) {
        out.push(`${w} ${words[i + 1]}`)
        i += 2
        continue
      }
    }

    if (w === 'REST' && i + 1 < words.length && words[i + 1] === 'API') {
      out.push('REST API')
      i += 2
      continue
    }

    if (w === 'ASP' && i + 1 < words.length && words[i + 1] === 'NET') {
      out.push('ASP.NET')
      i += 2
      continue
    }

    if (w === 'Node' && i + 1 < words.length && /^js\.?$/i.test(words[i + 1])) {
      out.push('Node.js')
      i += 2
      continue
    }

    if (w === 'C' && i + 1 < words.length && words[i + 1] === '#') {
      out.push('C#')
      i += 2
      continue
    }

    if (w === 'CI' && i + 1 < words.length && words[i + 1] === 'CD') {
      out.push('CI/CD')
      i += 2
      continue
    }

    out.push(w)
    i++
  }

  return out
}

function dedupeSkills(items: string[]): string[] {
  const seen = new Set<string>()
  const out: string[] = []
  for (const s of items) {
    const key = s.toLowerCase()
    if (!key || seen.has(key)) continue
    seen.add(key)
    out.push(s)
  }
  return out
}

/**
 * Парсит поле skills из профиля: запятые, переносы, «+», длинные строки через пробел.
 */
export function parseSkills(skills: string): string[] {
  if (!skills || typeof skills !== 'string') return []
  const trimmed = skills.trim()
  if (!trimmed) return []

  const segments = trimmed
    .split(/[,;|\n]+|\s*\+\s*(?=[A-Za-zА-Я])/)
    .map((s) => s.trim())
    .filter(Boolean)

  const result: string[] = []
  for (const seg of segments) {
    const wordCount = seg.split(/\s+/).length
    if (wordCount <= 3 && seg.length <= 48) {
      result.push(seg)
    } else {
      result.push(...tokenizeTechLine(seg))
    }
  }

  return dedupeSkills(result).slice(0, 48)
}
