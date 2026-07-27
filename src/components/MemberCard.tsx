export interface Member {
  name: string;
  role?: string; // e.g. "Team Captain", "Wet Lab", "Dry Lab"
  photoUrl: string;
  bio?: string;
}

export function MemberCard({ member }: { member: Member }) {
  return (
    <div className="col-md-3 col-sm-6 mb-4">
      <div className="card h-100 text-center p-3">
        <img
          src={member.photoUrl}
          alt={member.name}
          className="rounded-circle mx-auto mb-3"
          style={{ width: "150px", height: "150px", objectFit: "cover" }}
        />
        <h5 className="mb-1">{member.name}</h5>
        {member.role && <p className="text-muted mb-2">{member.role}</p>}
        {member.bio && <p className="small">{member.bio}</p>}
      </div>
    </div>
  );
}