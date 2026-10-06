import { useState } from "react";
import TableOfContents from "../components/Sidebar";
import { Member, MemberCard } from "../components/MemberCard";
import toinePhoto from "../assets/members/toine.JPG";
//import janaPhoto from "../assets/members/jana.JPG";
import gonzaloPhoto from "../assets/members/gonzalo.JPG";
import guulPhoto from "../assets/members/guul.JPG";
import heliaPhoto from "../assets/members/helia.JPG";
import deanaPhoto from "../assets/members/deana.JPG";
import polinaPhoto from "../assets/members/polina.JPG";
import natalyPhoto from "../assets/members/nataly.JPG";
import ariannaPhoto from "../assets/members/arianna.png";
import maartenPhoto from "../assets/members/maarten.jpg";
import tomPhoto from "../assets/members/tom.jpg";
import lucPhoto from "../assets/members/luc.jpg";
import wouterPhoto from "../assets/members/wouter.webp";
import daniPhoto from "../assets/members/dani.jpeg"
import maikPhoto from "../assets/members/maik.jpeg"
import bryanPhoto from "../assets/members/bryan.jpeg"
import memory1 from "../assets/members/memory1.jpeg";
import memory2 from "../assets/members/memory2.jpg";
import memory3 from "../assets/members/memory3.jpg";
import memory4 from "../assets/members/memory4.jpg";
import memory5 from "../assets/members/memory5.jpg";
import memory6 from "../assets/members/memory6.jpg";

const memories = [
  {
    photo: memory1,
    caption: "Our first ever team picture!",
    alt: "Our first ever team picture!",
  },
  {
    photo: memory2,
    caption: "Toine and Guul at TU/e contest.",
    alt: "Toine and Guul posing at TU/e contest.",
  },
  {
    photo: memory3,
    caption: "Our team at the BFH Hamburg meetup!",
    alt: "Our team at the BFH Hamburg meetup!",
  },
  {
    photo: memory4,
    caption: "We won 2nd-Runner-Up at TU/e Contest!!",
    alt: "Jana and Deana holding the 2nd-Runner-Up trophy at TU/e Contest.",
  },
  {
    photo: memory5,
    caption: "The team right before they announced the winners for TU/e contest!",
    alt: "The team right before they announced the winners for TU/e contest!",
  },
];

function MemoriesCarousel() {
  const [current, setCurrent] = useState(0);
  const memory = memories[current];

  function changePhoto(direction: number) {
    setCurrent((previous) =>
      (previous + direction + memories.length) % memories.length
    );
  }

  return (
    <section
      className="team-memories"
      aria-labelledby="memories-heading"
      aria-roledescription="carousel"
    >
      <h3 id="memories-heading">Our Memories Together</h3>
      <hr />

      <p className="memories-intro">
        A little glimpse into the people, places, and moments behind RESTART.
      </p>

      <div className="memories-carousel">
        <figure className="memories-slide">
          <img
            src={memory.photo}
            alt={memory.alt}
            className="memories-photo"
          />

          <figcaption className="memories-caption" aria-live="polite">
            <span className="memories-count">
              {current + 1} / {memories.length}
            </span>
            <p>{memory.caption}</p>
          </figcaption>
        </figure>

        <button
          type="button"
          className="memories-arrow memories-prev"
          onClick={() => changePhoto(-1)}
          aria-label="Previous memory"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5L8 12L15 19" />
          </svg>
        </button>

        <button
          type="button"
          className="memories-arrow memories-next"
          onClick={() => changePhoto(1)}
          aria-label="Next memory"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 5L16 12L9 19" />
          </svg>
        </button>
      </div>

      <div className="memories-dots" role="group" aria-label="Choose a memory">
        {memories.map((item, index) => (
          <button
            key={item.photo}
            type="button"
            className={`memories-dot ${index === current ? "is-active" : ""}`}
            onClick={() => setCurrent(index)}
            aria-label={`Show memory ${index + 1}`}
            aria-pressed={index === current}
          />
        ))}
      </div>
    </section>
  );
}

export function Members() {
  const members: Member[] = [
    {
      name: "Toine Rommers",
      role: "Team Lead",
      tags: ["Wetlab"],
      photoUrl: toinePhoto,
      bio: "I never could choose what my favorite part of iGEM was, and still I could not tell you. It then only makes sense that I have come to do a bit of everything. As Team lead with a background in Biomedical Engineering, I have participated in most, if not all aspects of the project. While actively working on the science behind our project alongside the wet-lab team, me and the people of iGEM Eindhoven have guided each other towards our goals. \n\nWith a motivated team like this, active guidance is more of a luxury than a necessity. But you never know when there is a good use for a jack-of-all-trades or someone who has got the facts straight, so I'll be there when the team needs me most.",
      email: "a.r.j.rommers@student.tue.nl",
      linkedinUrl: "https://www.linkedin.com/in/toine-rommers/",
    },

    {
      name: "Jana Stojanović",
      role: "Lab Captain",
      tags: ["Wetlab"],
      photoUrl: "/assets/members/",
      bio: "Hi Queens! \n\nI’m Jana, this year’s Lab Captain and proud mother of billions of cells. My main job is looking after my babies (our cells, and occasionally my teammates) and making sure things run smoothly in the lab. \n\nWith a background in chemical engineering and chemistry, iGEM has been a big jump into unfamiliar biology. But the lab has always felt like my safe space, so I was excited to dive in. \n\nWhen I’m not in the lab, I’m probably thinking about what we could try next, following the latest F1 race, discovering a new sport to watch or play, or planning an event or trip with friends and family.",
      email: "j.stojanovic@student.tue.nl",
      linkedinUrl: "https://www.linkedin.com/in/jana-stojanovic-200a27411/",
    },

    {
      name: "Gonzalo Echanove Navarro",
      role: "Lab & Modeling",
      tags: ["Wetlab", "Drylab"],
      photoUrl: gonzaloPhoto,
      bio: "Hi! I’m Gonzalo, the team’s *modelling and data analysis guy*. I spend most of my time turning biology into equations, equations into Python, and Python into graphs that hopefully make sense. With a background in Biomedical Engineering, I enjoy living somewhere between biology, maths, and coding. When I’m not debugging simulations, you’ll probably find me at the gym, running, travelling, or finding new ways to procrastinate productively.",
      email: "g.echanove.navarro@student.tue.nl",
      linkedinUrl: "https://www.linkedin.com/in/g-echanove/",
    },

    {
      name: "Guul Jansen",
      role: "Finances",
      tags: ["Wetlab"],
      photoUrl: guulPhoto,
      bio: "Hi there, I'm Guul! As the captian of Finance and Sponsoring, I've been taking care of the project's budget and doing outreach to supply both experts and companies to our cause. Via my involvement in the wet lab, I supported many of the experiments towards developping our RESTART cell therapy!",
      email: "g.c.g.jansen@student.tue.nl",
      linkedinUrl: "https://www.linkedin.com/in/guul-jansen-431646399/?locale=en",
    },

    {
      name: "Helia Amini",
      role: "Human Practices",
      tags: ["HP"],
      photoUrl: heliaPhoto,
      bio: "Hi, I am the human practice captain and my job is to connect the outside world to our project. I love talking to people, hearing different perspectives, and figuring out how they can make our project better. I’m curious, social, and usually the one asking just one more question.",
      email: "H.amini@student.Tue.nl",
      linkedinUrl: "https://www.linkedin.com/in/helia-amini-092a9027a/",
    },

    {
      name: "Deana (Ting-Yu) Chang",
      role: "Wiki Developer",
      tags: ["Software"],
      photoUrl: deanaPhoto,
      bio: "“Once an iGEMer, always an iGEMer!” Apparently, I took that seriously because this is now my third year. I’m Deana, a second-year Electrical Engineering student and this year’s web developer, though you’ll also find me making Instagram posts, coding random software tools and sneaking my writing in here and there. My hobbies include bellydancing, watching shows and cooking, whenever I remember there’s life outside of iGEM and my degree of course.",
      email: "t.y.chang@student.tue.nl",
      linkedinUrl: "https://www.linkedin.com/in/deanachang/",
    },

    {
      name: "Polina Timofeeva",
      role: "Public Relations",
      tags: ["HP"],
      photoUrl: polinaPhoto,
      bio: "I'm the one making sure RESTART doesn't just exist in a lab, I write the posts, produce the videos, coordinate the chaos, and somehow keep all the emails from sounding robotic. If there's a message going out, I'm probably the one behind it. Outside of iGEM, you'll find me bouldering, hopping between countries, or deep in a rabbit hole that started as a five-minute search.",
      email: "p.timofeeva@student.tue.nl",
      linkedinUrl: "https://www.linkedin.com/in/polina-timofeeva-a530003b8/",
    },
    
    {
      name: "Claudia Vasilache",
      role: "Entrepreneur",
      tags: ["HP"],
      photoUrl: "/assets/members/",
      bio: "Hi, I’m Claudia! I’m a third year Chemical Engineering and Chemistry student, and I am responsible for the entrepreneurship side of the project. My role focuses on exploring how our project can create value beyond the lab and how it can be translated into a real world solution. Outside of iGEM, I love spending time with my friends and exploring new places!",
      email: "c.vasilache@student.tue.nl",
      linkedinUrl: "https://www.linkedin.com/in/claudia-vasilache-a213a342b/",
    },

    {
      name: "Nataly Zheng Wang",
      role: "Wiki Developer",
      tags: ["Software", "Design"],
      photoUrl: natalyPhoto,
      bio: "Hi! I’m the team’s web developer and illustrator, bringing our project to life through design and storytelling. I’m responsible for building our iGEM wiki and creating the illustrations and animations featured throughout it, from visuals that make complex biomedical concepts accessible to experts and newcomers alike to the artwork that gives our project its unique identity. I love transforming complicated ideas into engaging, intuitive visuals that people can understand at a glance. Creative and detail-oriented, I strive to make every element both visually appealing and meaningful!",
      email: "n.zheng.wang@student.tue.nl",
      linkedinUrl: "https://www.linkedin.com/in/nataly-zheng-wang-9aaa4a37b/",
    },
  
  ];

  const pis: Member[] = [
    {
      name: "Maarten Merkx",
      role: "Primary PI",
      photoUrl: maartenPhoto,
      bio: "Prof. dr. Maarten Merkx is an expert on protein sensors and leads the research group Protein Engineering at Eindhoven University of Technology. Working at the intersection of chemical biology and synthetic biology, he guides innovative research that inspires and supports our project.",
      email: "M.Merkx@TUE.NL",
      linkedinUrl: "https://www.linkedin.com/in/maarten-merkx-0576827/",
    },

    {
      name: "Tom de Greef",
      role: "Secondary PI",
      photoUrl: tomPhoto,
      bio: "Prof. dr. ir. Tom de Greef is Professor of Synthetic Biology at Eindhoven University of Technology. He is an expert at modelling dynamic systems and designing genetic and protein-based circuits that mimic natural cellular functions.",
      email: "t.f.a.d.greef@tue.nl",
      linkedinUrl: "https://www.linkedin.com/in/tom-de-greef-52865676/",
    },

    {
      name: "Luc Brunsveld",
      role: "Secondary PI",
      photoUrl: lucPhoto,
      bio: "Prof. dr. ir. Luc Brunsveld's work focuses on chemical biology in the Department of Biomedical Engineering. He leads a research group that combines synthetic chemistry, peptide and protein design, and supramolecular chemistry to understand and modulate protein-protein interactions.",
      email: "l.brunsveld@tue.nl",
      linkedinUrl: "",
    },
  ];

  const others: Member[] = [
    {
      name: "Bryan Nathalia",
      role: "Instructor/PhD Candidate",
      photoUrl: bryanPhoto,
      bio: "Bryan is a PhD candidate in TU/e’s Synthetic Biology group and the lab mother of our iGEM family. He taught us how to culture cells, helped us plan and carry out experiments, and kept us on track when the lab got busy. He also made sure we had what we needed to keep going, including the supplies we had inevitably forgotten to order. Outside the lab, Bryan is an avid David Bowie fan. We are incredibly grateful for his patience and guidance, this project would not have been possible without him. ",
      email: "b.l.nathalia@tue.nl",
      linkedinUrl: "https://www.linkedin.com/in/bryan-nathalia/",
    },

    {
      name: "Daniel Lorenzo García",
      role: "Instructor/PhD Candidate",
      photoUrl: daniPhoto,
      bio: "Dani is a PhD candidate in TU/e’s Synthetic Biology group and the fun uncle every lab family needs. He has spent many afternoons supervising our experiments, answering questions and showing us the little shortcuts that make lab life easier. When he is away from the bench, he enjoys hiking and dancing. We are so grateful for his generosity with his time and knowledge, this project would not have been possible without him. ",
      email: "d.lorenzo.garcia@tue.nl",
      linkedinUrl: "https://www.linkedin.com/in/dlorenzoga/?locale=es",
    },

    {
      name: "Maik Derks",
      role: "Instructor/Post Doc",
      photoUrl: maikPhoto,
      bio: "Maik is a postdoctoral researcher in TU/e’s Synthetic Biology group and our team’s lab father. His knowledge has been invaluable, especially when we were designing our cloning strategy and working through the experiments. He can help untangle a complicated lab problem and deliver a wonderfully bad dad joke in the same conversation. We are hugely grateful for the time and expertise he has shared with us, this project would not have been possible without him. ",
      email: "m.g.n.derks@tue.nl",
      linkedinUrl: "https://www.linkedin.com/in/maik-derks/",
    },
  ];

  const contributor: Member[] = [
    {
      name: "Arianna Mandile",
      role: "Previous Lab Member",
      photoUrl: ariannaPhoto,
      bio: "Ciaociaooo, I'm Arianna! I come from a background in Mechanical Engineering. I joined iGEM because I want to bridge the gap between my technical training and the fascinating world of biology. When I'm in the lab mastering new protocols, you can almost certainly find me planning my next trip, as I have a deep passion for travelling and exploring new places!",
      email: "562685@student.fontys.nl",
    },
    {
      name: "Wouter Langers",
      role: "External Advisors",
      photoUrl: wouterPhoto,
      bio: "As an iGEM alumni and a PhD candidate in Protein Engineering and Biosensing, Wouter complements the team with both strategic insights and practical guidance. We want to specifically thank Wouter for his support to iGEM.",
      email: "w.m.a.j.langers@tue.nl",
      linkedinUrl: "https://www.linkedin.com/in/wouterlangers/",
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
            <div className="row member-cards">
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
        <MemoriesCarousel />      
      </article>
    
    </div>

    </>
  );
}