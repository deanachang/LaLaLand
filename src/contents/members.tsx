import TableOfContents from "../components/Sidebar";
import { Member, MemberCard } from "../components/MemberCard";
import toinePhoto from "../assets/members/toine.JPG";
import janaPhoto from "../assets/members/jana.JPG";
import gonzaloPhoto from "../assets/members/gonzalo.JPG";
import guulPhoto from "../assets/members/guul.JPG";
import heliaPhoto from "../assets/members/helia.JPG";
import deanaPhoto from "../assets/members/deana.JPG";
import polinaPhoto from "../assets/members/polina.JPG";
import natalyPhoto from "../assets/members/nataly.JPG";


export function Members() {
  const members: Member[] = [
    {
      name: "Toine",
      role: "Team Lead",
      tags: ["Wetlab"],
      photoUrl: toinePhoto,
      bio: ".",
    },

    {
      name: "Jana",
      role: "Lab Captain",
      tags: ["Wetlab"],
      photoUrl: janaPhoto,
      bio: ".",
    },

    {
      name: "Gonzalo",
      role: "Lab & Modeling",
      tags: ["Wetlab", "Drylab"],
      photoUrl: gonzaloPhoto,
      bio: ".",
    },

    {
      name: "Guul",
      role: "Finances",
      tags: ["Wetlab"],
      photoUrl: guulPhoto,
      bio: ".",
    },

    {
      name: "Helia",
      role: "Human Practices",
      tags: ["HP"],
      photoUrl: heliaPhoto,
      bio: ".",
    },

    {
      name: "Deana",
      role: "Wiki Developer",
      tags: ["Software"],
      photoUrl: deanaPhoto,
      bio: ".",
    },

    {
      name: "Polina",
      role: "Public Relations",
      tags: ["HP"],
      photoUrl: polinaPhoto,
      bio: ".",
    },
    
    {
      name: "Claudia",
      role: "Entrepreneur",
      tags: ["HP"],
      photoUrl: "/assets/members/",
      bio: ".",
    },

    {
      name: "Nataly",
      role: "Wiki Developer",
      tags: ["Software", "Design"],
      photoUrl: natalyPhoto,
      bio: "something",
    },
  
  ];

  const pis: Member[] = [
    {
      name: "Maarten Merkx",
      role: "Principal Investigator",
      photoUrl: "/img/members/smith.jpg",
      bio: "lol",
    },
  ];

  const others: Member[] = [
    {
      name: "Bryan Nathalia",
      role: "Instructor/PhD Candidate",
      photoUrl: "/img/members/",
      bio: "gg",
    },

    {
      name: "Maik Derks",
      role: "Instructor/Post Doc",
      photoUrl: "/img/members/",
      bio: " ",
    },
  ];

  const sections = [
    { title: "Team Members", members },
    { title: "PIs", members: pis },
    { title: "Instructors & Advisors", members: others },
  ];

  return (
    <>
    <div>
      <TableOfContents containerSelector="#content" scrollOffset={80} />
      <article id="content">
        {sections.map((section) => (
          <div key={section.title} className="mb-5">
            <h3>{section.title}</h3>
            <hr />
            <div className="row">
              {section.members.map((member) => (
                <MemberCard key={member.name} member={member} />
              ))}
            </div>
          </div>
        ))}      
      </article>
    
    </div>

    </>
  );
}