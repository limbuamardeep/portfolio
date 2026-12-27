import { DecryptText } from "@/components/DecryptText";
import { skills } from "@/data/skills";

export function SkillList() {
  return (
    <dl className="group/skills border-t border-border">
      {skills.map((group) => (
        <div
          key={group.category}
          className="grid gap-x-8 gap-y-2 border-b border-border py-5 transition-opacity duration-300 group-hover/skills:opacity-40 hover:opacity-100! md:grid-cols-[1fr_3fr] md:py-6"
        >
          <dt className="text-muted md:leading-9">{group.category}</dt>
          <dd>
            <ul className="flex flex-wrap gap-x-7 gap-y-1 font-mono text-xl leading-8 font-medium tracking-tight md:gap-x-9 md:text-[1.75rem] md:leading-9">
              {group.items.map((item) => (
                <li key={item} className="transition-colors hover:text-accent">
                  <DecryptText text={item} />
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}
