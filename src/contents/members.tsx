import { Inspirations, InspirationLink } from "../components/Inspirations";
import { Member } from "../components/MemberCard";
import { MemberGrid } from "../components/MemberGrid";

export function Members() {
  const links: InspirationLink[] = [
    { year: 2025, teamName: "McGill", pageName: "team" },
    { year: 2025, teamName: "EPFL", pageName: "team" },
    { year: 2024, teamName: "Waseda-Tokyo", pageName: "members" },
    { year: 2024, teamName: "Aachen", pageName: "team" },
    { year: 2024, teamName: "Patras", pageName: "team" },
  ];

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

  return (
    <>
    {/*
      <div className="row">
        <div className="col-8">
          <h2>Team members</h2>
          <hr />
          Text goes here
        </div>
        <Inspirations inspirationLinkList={links} />
      </div>
    */}  
      <MemberGrid title="Team Members" members={members} />
      <MemberGrid title="PIs" members={pis} />
      <MemberGrid title="Others: Instructors & Advisors" members={others} />
    </>
  );
}