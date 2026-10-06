import members from "./assets/members-banner.png";
import sdg from "./assets/sdg-banner.png";

import hp from "./assets/hp.png";
import entre from "./assets/entre.png";
import contri from "./assets/Untitled46.png";
import results from "./assets/Untitled47.png";
import safe from "./assets/Untitled43.png";
import eng from "./assets/Untitled45.png";
import edu from "./assets/Untitled44.png";
import note from "./assets/Untitled49.png";
import project from "./assets/Untitled48.png";
import inclu from "./assets/Untitled51.png";
import model from "./assets/Untitled50.png";

import {
  Home, 
  
  //Project
  Description,  
  Engineering,
  Results,
  Model,
  Contribution,
  Implementation,
  Software,

  //Wet Lab
  Experiments, // not a thing  - is it protocols????
  Notebook,
  SafetyAndSecurity, 
  
  //HP
  HumanPractices,
  Entrepreneurship,
  Inclusivity,
  Education,  
  Sustainability,

  //Team
  Members, 

  //PART COLLECTION
  Parts,

  //-------------------------------------------
  Measurement, //not a thing
 //not a thing 
  //AlternativePlatform,
  //Hardware,  

} from "./contents";

interface Base {
  name: string | undefined;
}

class Folder implements Base {
  name: string | undefined;
  folder: Page[] | undefined;
}

class Page implements Base {
  name: string | undefined;
  title: string | undefined;
  path: string | undefined;
  component: React.FC | undefined;
  backgroundImage?: string;
}

const Pages: (Page | Folder)[] = [

    {
    name: "Home",
    title: "RESTART",
    path: "/",
    component: Home,
  },

  {
    name: "Project",
    folder: [
      {
        name: "Description",
        title: "Description",
        path: "/description",
        component: Description,
        backgroundImage: project,
      },
      {
        name: "Engineering",
        title: "Engineering",
        path: "/engineering",
        component: Engineering,
        backgroundImage: eng,
      },

      {
        name: "Contribution",
        title: "Contribution",
        path: "/contribution",
        component: Contribution,
        backgroundImage: contri,
      },

      {
        name: "Implementation",
        title: "Implementation",
        path: "/implementation",
        component: Implementation,
      },
    ],
  },

  {
    name: "Lab",
    folder: [
      {
        name: "Notebook",
        title: "Notebook",
        path: "/notebook",
        component: Notebook,
        backgroundImage: note,
      },

      {
        name: "Protocols",
        title: "Protocols",
        path: "/experiments",
        component: Experiments,
      },

      {
        name: "Safety",
        title: "Safety",
        path: "/safety-and-security",
        component: SafetyAndSecurity,
        backgroundImage: safe,
      },

      {
        name: "Results",
        title: "Results",
        path: "/results",
        component: Results,
        backgroundImage: results,
      },

      {
        name: "Model",
        title: "Modeling",
        path: "/model",
        component: Model,
        backgroundImage: model,
      },

    ],
  },

  {
    name: "Human Practices",
    folder: [
      {
        name: "IHP",
        title: "Human Practices",
        path: "/human-practices",
        component: HumanPractices,
        backgroundImage: hp,
      },

      {
        name: "Entrepreneurship",
        title: "Entrepreneurship",
        path: "/entrepreneurship",
        component: Entrepreneurship,
        backgroundImage: entre,
      },

      {
        name: "Education",
        title: "Education",
        path: "/education",
        component: Education,
        backgroundImage: edu,
      },
      {
        name: "Inclusivity",
        title: "Inclusivity",
        path: "/inclusivity",
        component: Inclusivity,
        backgroundImage: inclu,
      },
      {
        name: "SDGs",
        title: "SDGs",
        path: "/sustainability",
        component: Sustainability,
        backgroundImage: sdg,

      },
    ],
  },

  {
    name: "★ Parts Collection",
    title: "Parts Collection",
    path: "/parts",
    component: Parts,
  },

  {
    name: "Team",
    title: "Meet Our Team",
    path: "/team",
    component: Members,
    backgroundImage: members,
  },

];

export default Pages;