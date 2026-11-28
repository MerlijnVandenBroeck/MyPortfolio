import { type Project } from "../data/projects";

export function ProjectTeamCredits({ project }: { project: Project }) {
  const credits = project.teamCredits;
  if (!credits) return <>Team member details to add.</>;
  return (
    <>
      {credits.before}
      {credits.members.map((member, index) => (
        <span key={member.name}>
          {index > 0 && (index === credits.members.length - 1 ? " and " : ", ")}
          {member.url ? (
            <a href={member.url} target="_blank" rel="noreferrer">{member.name}</a>
          ) : member.name}
        </span>
      ))}
      {credits.after}
    </>
  );
}
