import { useState, type KeyboardEvent } from "react";
import "./MemberCard.css";
import { FaLinkedin, FaEnvelope } from "react-icons/fa6";

export interface Member {
  name: string;
  role?: string; // e.g. "Team Captain", "Wet Lab", "Dry Lab"
  tags?: string[];
  photoUrl: string;
  bio?: string;
  email?: string;
  linkedinUrl?: string;
}

export function MemberCard({ 
  member,
  number,
}: { 
  member: Member;
  number?: number; 
}) {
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
          <div className="flip-card-face flip-card-front" aria-hidden={flipped}>
            <div className="member-card-panel" aria-hidden="true"/>

            {number !== undefined && (
              <span className="member-card-number">
                {String(number).padStart(2, "0")}
              </span>
            )}

            <img
              src={member.photoUrl}
              alt=""
              className="rounded-circle member-photo"
            />
            <h5 className="mb-1 member-name">{member.name}</h5>
            {member.role && <p className="text-muted mb-2 member-role">{member.role}</p>}
            {member.tags && member.tags.length > 0 && (
              <div className="member-tags">
                {member.tags.map((tag) => (
                  <span key={tag} className="member-role-tag" data-tag={tag.toLowerCase().replace(/\s+/g, "")}>
                    {tag}
                  </span>
                ))}
              </div>
            )}
            {(member.email || member.linkedinUrl) && (
              <div
                className="member-socials"
                onClick={(event) => event.stopPropagation()}
                onKeyDown={(event) => event.stopPropagation()}
              >
                {member.email && (
                  <a
                    href={`mailto:${member.email}`}
                    aria-label={`Email ${member.name}`}
                    title={`Email ${member.name}`}
                  >
                    <FaEnvelope aria-hidden="true" />
                  </a>
                )}

                {member.linkedinUrl && (
                  <a
                    href={member.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name}'s LinkedIn profile`}
                    title={`${member.name}'s LinkedIn profile`}
                  >
                    <FaLinkedin aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
            {flippable && (
              <div className="member-card-footer">
                <span>Tap to meet {member.name}</span>
                <span className="member-card-arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 12H19 M13 6L19 12L13 18"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            )}
          </div>

          {/* Back */}
          {flippable && (
            <div
              className="flip-card-face flip-card-back"
              aria-hidden={!flipped}
            >
              {/* HEADER */}
              <div className="member-back-header">
                <div className="member-back-topline">
                  {number !== undefined && (
                    <span className="member-back-number">
                      {String(number).padStart(2, "0")}
                    </span>
                  )}

                  <span className="member-back-eyebrow">
                    Meet {member.name}
                  </span>
                </div>

                <h5 className="member-name">{member.name}</h5>

                {member.role && (
                  <p className="member-role">{member.role}</p>
                )}
              </div>

              {/* BIOGRAPHY */}
              <div
                className="member-back-content"
                role="region"
                aria-label={`${member.name}'s biography`}
                tabIndex={flipped ? 0 : -1}
                onClick={(event) => event.stopPropagation()}
                onKeyDown={(event) => event.stopPropagation()}
              >
                <p className="flip-card-bio member-bio">
                  {member.bio}
                </p>
              </div>

              {/* FOOTER */}
              <div className="member-card-footer member-back-footer">
                <span className="member-card-arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M19 12H5 M11 6L5 12L11 18"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>

                <span>Back to photo</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
