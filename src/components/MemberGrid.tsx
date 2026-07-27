import { Member, MemberCard } from "./MemberCard";

export function MemberGrid({
  title,
  members,
}: {
  title: string;
  members: Member[];
}) {
  return (
    <div className="mb-5">
      <h3>{title}</h3>
      <hr />
      <div className="row">
        {members.map((m) => (
          <MemberCard key={m.name} member={m} />
        ))}
      </div>
    </div>
  );
}