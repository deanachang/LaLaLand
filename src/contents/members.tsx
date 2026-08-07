import TableOfContents from "../components/Sidebar";
import { Member, MemberCard } from "../components/MemberCard";


export function Members() {
  const members: Member[] = [
    {
      name: "Toine",
      role: "",
      photoUrl: "/img/members/",
      bio: ".",
    },

    {
      name: "Jana",
      role: "",
      photoUrl: "/img/members/",
      bio: ".",
    },

    {
      name: "Gonzalo",
      role: "",
      photoUrl: "/img/members/",
      bio: ".",
    },

    {
      name: "Guul",
      role: "",
      photoUrl: "/img/members/",
      bio: ".",
    },

    {
      name: "Helia",
      role: "",
      photoUrl: "/img/members/",
      bio: ".",
    },

    {
      name: "Arianna",
      role: "",
      photoUrl: "/img/members/",
      bio: ".",
    },

    {
      name: "Deana",
      role: "",
      photoUrl: "/img/members/",
      bio: ".",
    },

    {
      name: "Polina",
      role: "",
      photoUrl: "/img/members/",
      bio: ".",
    },
    
    {
      name: "Claudia",
      role: "",
      photoUrl: "/img/members/",
      bio: ".",
    },

    {
      name: "Nataly",
      role: "",
      photoUrl: "/img/members/",
      bio: "something",
    },
  
  ];

  const pis: Member[] = [
    {
      name: "Maarten Merkx",
      role: "Principal Investigator",
      photoUrl: "/img/members/smith.jpg",
    },
  ];

  const others: Member[] = [
    {
      name: "Bryan Nathalia",
      role: "Instructor/PhD Candidate",
      photoUrl: "/img/members/",
    },

    {
      name: "Maik Derks",
      role: "Instructor/Post Doc",
      photoUrl: "/img/members/",
    },
  ];

  const sections = [
    { title: "Team Members", members },
    { title: "PIs", members: pis },
    { title: "Instructors & Advisors", members: others },
  ];

  return (
    <>
    <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 32 }}>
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