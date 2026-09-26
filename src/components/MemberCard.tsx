import { useState, type KeyboardEvent } from "react";
import "./MemberCard.css";

export interface Member {
  name: string;
  role?: string; // e.g. "Team Captain", "Wet Lab", "Dry Lab"
  tags?: string[];
  photoUrl: string;
  bio?: string;
}

export function MemberCard({ member }: { member: Member }) {
  const [flipped, setFlipped] = useState(false);

  // Only cards with a bio have something on the back, so only those flip.
  const flippable = Boolean(member.bio);

  const toggle = () => flippable && setFlipped((f) => !f);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  };

  const label = flipped
    ? `${member.name}. ${member.bio}. Press to show photo.`
    : `${member.name}${member.role ? `, ${member.role}` : ""}${
        flippable ? ". Press to read bio." : ""
      }`;

  return (
    <div className="col-md-4 col-sm-6 mb-4">
      <div
        className={`flip-card${flipped ? " is-flipped" : ""}${
          flippable ? " is-flippable" : ""
        }`}
        onClick={toggle}
        onKeyDown={onKeyDown}
        {...(flippable
          ? { role: "button", tabIndex: 0, "aria-pressed": flipped }
          : {})}
        aria-label={label}
      >
        <div className="flip-card-inner">
          {/* Front */}
          <div className="flip-card-face flip-card-front">
            <div className="member-card-panel" aria-hidden="true"/>
            <img
              src={member.photoUrl}
              alt=""
              className="rounded-circle mb-3"
              style={{ width: "150px", height: "150px", objectFit: "cover" }}
            />
            <h5 className="mb-1">{member.name}</h5>
            {member.role && <p className="text-muted mb-2">{member.role}</p>}
            {member.tags && member.tags.length > 0 && (
              <div className="member-tags">
                {member.tags.map((tag) => (
                  <span key={tag} className="member-role-tag" data-tag={tag.toLowerCase().replace(/\s+/g, "")}>
                    {tag}
                  </span>
                ))}
              </div>
            )}
            {flippable && <span className="flip-card-hint">Tap to read bio</span>}
          </div>

          {/* Back */}
          {flippable && (
            <div className="flip-card-face flip-card-back" aria-hidden="true">
              <h5 className="mb-1">{member.name}</h5>
              {member.role && <p className="text-muted mb-3">{member.role}</p>}
              <p className="small mb-0 flip-card-bio">{member.bio}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
