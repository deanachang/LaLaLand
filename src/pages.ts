import sketch from "./assets/sketch1.png"; 
import proto from "./assets/protp.jpeg";
import organs from "./assets/organs.jpeg";
import sketchi from "./assets/sketchi.png";
import num1 from "./assets/banner.png";
import hp from "./assets/hp.jpg";
import sdg from "./assets/sdg.png";
import entre from "./assets/entre.jpg";

import {
  Home, 
  
  //Project
  Description,  
  Engineering,
  Results,
  Model,
  Contribution,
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
  Attributions,  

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
        title: "Project Description",
        path: "/description",
        component: Description,
      },
      {
        name: "Engineering",
        title: "Engineering Success",
        path: "/engineering",
        component: Engineering,
      },

      {
        name: "Contribution",
        title: "Contribution",
        path: "/contribution",
        component: Contribution,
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
      },

      {
        name: "Protocols",
        title: "Protocols",
        path: "/experiments",
        component: Experiments,
        backgroundImage: sketch,
      },

      {
        name: "Safety",
        title: "Safety",
        path: "/safety-and-security",
        component: SafetyAndSecurity,
        backgroundImage: proto,
      },

      {
        name: "Results",
        title: "Results",
        path: "/results",
        component: Results,
      },

      {
        name: "Model",
        title: "Model",
        path: "/model",
        component: Model,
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
      },
      {
        name: "Inclusivity",
        title: "Diversity and Inclusion",
        path: "/inclusivity",
        component: Inclusivity,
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
    name: "Parts Collection",
    title: "Parts Collection",
    path: "/parts",
    component: Parts,
  },

    {
    name: "Team",
    folder: [
      {
        name: "Members",
        title: "Meet Our Team",
        path: "/team",
        component: Members,
        backgroundImage: num1,
      },
      {
        name: "Attributions",
        title: "Attributions",
        path: "/attributions",
        component: Attributions,
        backgroundImage: organs,
      },

    ],
  },

];

export default Pages;