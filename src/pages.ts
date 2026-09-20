import sketch from "./assets/sketch1.png"; 
import proto from "./assets/protp.jpeg";
import organs from "./assets/organs.jpeg";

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
    name: "Team",
    folder: [
      {
        name: "Members",
        title: "Meet Our Team",
        path: "/team",
        component: Members,
        backgroundImage: organs,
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
        name: "Results",
        title: "Results",
        path: "/results",
        component: Results,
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
    name: "Wet Lab",
    folder: [
      {
        name: "Experiments",
        title: "Experiments/protocols",
        path: "/experiments",
        component: Experiments,
        backgroundImage: sketch,
      },
      {
        name: "Notebook",
        title: "Notebook",
        path: "/notebook",
        component: Notebook,
      },

      {/*      
      {
        name: "Measurement",
        title: "Measurement",
        path: "/measurement",
        component: Measurement,
      },

        {
          name: "Alternative Platform",
          title: "Alternative Platform",
          path: "/alternative-platform",
          component: AlternativePlatform,
        },        
      
      */},

      {
        name: "Safety and Security",
        title: "Safety and Security",
        path: "/safety-and-security",
        component: SafetyAndSecurity,
        backgroundImage: proto,
      },
    ],
  },
  {
    name: "Dry Lab",
    folder: [
      {
        name: "Model",
        title: "Model",
        path: "/model",
        component: Model,
      },
      {
        name: "Software",
        title: "Software",
        path: "/software",
        component: Software,
      },

      {/*
        {
          name: "Hardware",
          title: "Hardware",
          path: "/hardware",
          component: Hardware,
        },        
      
        */},

    ],
  },
  {
    name: "Engagement",
    folder: [
      {
        name: "Entrepreneurship",
        title: "Entrepreneurship",
        path: "/entrepreneurship",
        component: Entrepreneurship,
      },
      {
        name: "Human Practices",
        title: "Human Practices",
        path: "/human-practices",
        component: HumanPractices,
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
        name: "Sustainability",
        title: "Sustainability",
        path: "/sustainability",
        component: Sustainability,
      },
    ],
  },

  {
    name: "Parts Collection",
    title: "Parts Collection",
    path: "/parts",
    component: Parts,
  },

];

export default Pages;
