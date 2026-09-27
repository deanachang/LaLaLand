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
import ariannaPhoto from "../assets/members/arianna.png";

export function Members() {
  const members: Member[] = [
    {
      name: "Toine",
      role: "Team Lead",
      tags: ["Wetlab"],
      photoUrl: toinePhoto,
      bio: "I never could choose what my favorite part of iGEM was, and still I could not tell you. It then only makes sense that I have come to do a bit of everything. As Team lead with a background in Biomedical Engineering, I have participated in most, if not all aspects of the project. While actively working on the science behind our project alongside the wet-lab team, me and the people of iGEM Eindhoven have guided each other towards our goals. \n\nWith a motivated team like this, active guidance is more of a luxury than a necessity. But you never know when there is a good use for a jack-of-all-trades or someone who has got the facts straight, so I'll be there when the team needs me most.",
      email: "a.r.j.rommers@student.tue.nl",
      linkedinUrl: "https://www.linkedin.com/in/toine-rommers/",
    },

    {
      name: "Jana",
      role: "Lab Captain",
      tags: ["Wetlab"],
      photoUrl: janaPhoto,
      bio: ".",
      email: "j.stojanovic@student.tue.nl",
      linkedinUrl: "https://www.linkedin.com/in/jana-stojanovic-200a27411/",
    },

    {
      name: "Gonzalo",
      role: "Lab & Modeling",
      tags: ["Wetlab", "Drylab"],
      photoUrl: gonzaloPhoto,
      bio: "Hi! I’m Gonzalo, the team’s *modelling and data analysis guy*. I spend most of my time turning biology into equations, equations into Python, and Python into graphs that hopefully make sense. With a background in Biomedical Engineering, I enjoy living somewhere between biology, maths, and coding. When I’m not debugging simulations, you’ll probably find me at the gym, running, travelling, or finding new ways to procrastinate productively.",
      email: "g.echanove.navarro@student.tue.nl",
      linkedinUrl: "https://www.linkedin.com/in/g-echanove/",
    },

    {
      name: "Guul",
      role: "Finances",
      tags: ["Wetlab"],
      photoUrl: guulPhoto,
      bio: "Hi there, I'm Guul! As the captian of Finance and Sponsoring, I've been taking care of the project's budget and doing outreach to supply both experts and companies to our cause. Via my involvement in the wet lab, I supported many of the experiments towards developping our RESTART cell therapy!",
      email: "g.c.g.jansen@student.tue.nl",
      linkedinUrl: "https://www.linkedin.com/in/guul-jansen-431646399/?locale=en",
    },

    {
      name: "Helia",
      role: "Human Practices",
      tags: ["HP"],
      photoUrl: heliaPhoto,
      bio: "Hi, I am the human practice captain and my job is to connect the outside world to our project. I love talking to people, hearing different perspectives, and figuring out how they can make our project better. I’m curious, social, and usually the one asking just one more question.",
      email: "H.amini@student.Tue.nl",
      linkedinUrl: "https://www.linkedin.com/in/helia-amini-092a9027a/",
    },

    {
      name: "Deana",
      role: "Wiki Developer",
      tags: ["Software"],
      photoUrl: deanaPhoto,
      bio: "“Once an iGEMer, always an iGEMer!” Apparently, I took that seriously because this is now my third year. I’m Deana, a second-year Electrical Engineering student and this year’s web developer, though you’ll also find me making Instagram posts, coding random software tools and sneaking my writing in here and there. My hobbies include bellydancing, watching shows and cooking, whenever I remember there’s life outside of iGEM and my degree of course.",
      email: "t.y.chang@student.tue.nl",
      linkedinUrl: "https://www.linkedin.com/in/deanachang/",
    },

    {
      name: "Polina",
      role: "Public Relations",
      tags: ["HP"],
      photoUrl: polinaPhoto,
      bio: "I'm the one making sure RESTART doesn't just exist in a lab, I write the posts, produce the videos, coordinate the chaos, and somehow keep all the emails from sounding robotic. If there's a message going out, I'm probably the one behind it. Outside of iGEM, you'll find me bouldering, hopping between countries, or deep in a rabbit hole that started as a five-minute search.",
      email: "p.timofeeva@student.tue.nl",
      linkedinUrl: "https://www.linkedin.com/in/polina-timofeeva-a530003b8/",
    },
    
    {
      name: "Claudia",
      role: "Entrepreneur",
      tags: ["HP"],
      photoUrl: "/assets/members/",
      bio: "Hi, I’m Claudia! I’m a third year Chemical Engineering and Chemistry student, and I am responsible for the entrepreneurship side of the project. My role focuses on exploring how our project can create value beyond the lab and how it can be translated into a real world solution. Outside of iGEM, I love spending time with my friends and exploring new places!",
      email: "c.vasilache@student.tue.nl",
      linkedinUrl: "https://www.linkedin.com/in/claudia-vasilache-a213a342b/",
    },

    {
      name: "Nataly",
      role: "Wiki Developer",
      tags: ["Software", "Design"],
      photoUrl: natalyPhoto,
      bio: "something",
      email: "n.zheng.wang@student.tue.nl",
      linkedinUrl: "https://www.linkedin.com/in/nataly-zheng-wang-9aaa4a37b/",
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

  const contributor: Member[] = [
    {
      name: "Arianna Mandile",
      role: "Previous Lab Member",
      photoUrl: ariannaPhoto,
      bio: "Ciaociaooo, I'm Arianna! I come from a background in Mechanical Engineering. I joined iGEM because I want to bridge the gap between my technical training and the fascinating world of biology. When I'm in the lab mastering new protocols, you can almost certainly find me planning my next trip, as I have a deep passion for travelling and exploring new places!",
    },
  ];

  const sections = [
    { title: "Team Members", members },
    { title: "PIs", members: pis },
    { title: "Instructors & Advisors", members: others },
    { title: "External Contributor", members: contributor},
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
              {section.members.map((member, index) => (
                <MemberCard 
                  key={member.name} 
                  member={member} 
                  number={index + 1} 
                />
              ))}
            </div>
          </div>
        ))}      
      </article>
    
    </div>

    </>
  );
}