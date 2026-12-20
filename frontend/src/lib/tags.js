import { PROJECTS, TAG_GROUPS } from "../data/projects"
import { SKILL_GROUPS } from "../data/skills"

const GROUP_INDEX = Object.fromEntries(SKILL_GROUPS.map((g, i) => [g.title, i]))

const GROUP_OF = {
  ...Object.fromEntries(SKILL_GROUPS.flatMap((g, i) => g.items.map((item) => [item.name, i]))),
  ...Object.fromEntries(Object.entries(TAG_GROUPS).map(([tag, title]) => [tag, GROUP_INDEX[title]])),
}

/** How many projects use each tag. */
export const TAG_COUNTS = PROJECTS.flatMap((p) => p.tags).reduce((counts, tag) => ({ ...counts, [tag]: (counts[tag] ?? 0) + 1 }), {})

/** Tags outside every skill group (or with an unknown group) go last. */
const rank = (tag) => GROUP_OF[tag] ?? SKILL_GROUPS.length

/** Skill-group order first (see data/skills.js), then most-used. */
export const compareTags = (a, b) => rank(a) - rank(b) || TAG_COUNTS[b] - TAG_COUNTS[a]

export const sortTags = (tags) => [...tags].sort(compareTags)
