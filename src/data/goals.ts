// Fil: /src/data/goals.ts
// Samler alle 17 verdensmål ét sted, så vi kan mappe over dem i stedet for
// at skrive 17 ens GoalCard-komponenter i hånden.

import goal1 from "../assets/1.png";
import goal2 from "../assets/2.png";
import goal3 from "../assets/3.png";
import goal4 from "../assets/4.png";
import goal5 from "../assets/5.png";
import goal6 from "../assets/6.png";
import goal7 from "../assets/7.png";
import goal8 from "../assets/8.png";
import goal9 from "../assets/9.png";
import goal10 from "../assets/10.png";
import goal11 from "../assets/11.png";
import goal12 from "../assets/12.png";
import goal13 from "../assets/13.png";
import goal14 from "../assets/14.png";
import goal15 from "../assets/15.png";
import goal16 from "../assets/16.png";
import goal17 from "../assets/17.png";

export type Goal = {
  id: number;
  title: string;
  image: string;
  color: string;
  description: string;
  videoUrl: string;
};

export const goals: Goal[] = [
  {
    id: 1,
    title: "Afskaf fattigdom",
    image: goal1,
    color: "#E5243B",
    description:
      "Verdensmål 1 handler om at afskaffe alle former for fattigdom, overalt. Det betyder at sikre social beskyttelse, lige rettigheder til økonomiske ressourcer og modstandsdygtighed over for klima- og økonomiske kriser for verdens fattigste.",
    videoUrl: "https://www.youtube.com/embed/97WCzjyY_u0",
  },
  {
    id: 2,
    title: "Stop sult",
    image: goal2,
    color: "#DDA63A",
    description:
      "Verdensmål 2 handler om at stoppe sult, opnå fødevaresikkerhed og forbedret ernæring samt fremme bæredygtigt landbrug, så alle mennesker har adgang til tilstrækkelig og nærende mad hele året rundt.",
    videoUrl: "https://www.youtube.com/embed/2UK5mY8b8gg",
  },
  {
    id: 3,
    title: "Sundhed og trivsel",
    image: goal3,
    color: "#4C9F38",
    description:
      "Verdensmål 3 handler om at sikre et sundt liv for alle og fremme trivsel for alle aldersgrupper, blandt andet gennem bedre sundhedsydelser og bekæmpelse af sygdomme.",
    videoUrl: "https://www.youtube.com/embed/m0C27MJcf-0",
  },
  {
    id: 4,
    title: "Kvalitetsuddannelse",
    image: goal4,
    color: "#C5192D",
    description:
      "Verdensmål 4 handler om at sikre alle lige adgang til kvalitetsuddannelse og fremme alles muligheder for læring hele livet, så uddannelse bliver en vej ud af fattigdom.",
    videoUrl: "https://www.youtube.com/embed/pGoUZY80nyY",
  },
  {
    id: 5,
    title: "Ligestilling mellem kønnene",
    image: goal5,
    color: "#FF3A21",
    description:
      "Verdensmål 5 handler om at opnå ligestilling mellem kønnene og styrke kvinders og pigers rettigheder og muligheder overalt i verden.",
    videoUrl: "https://www.youtube.com/embed/0oUlBtJgkas",
  },
  {
    id: 6,
    title: "Rent vand og sanitet",
    image: goal6,
    color: "#26BDE2",
    description:
      "Verdensmål 6 handler om at sikre bæredygtig adgang til vand og sanitet for alle mennesker. Det omfatter både drikkevand af høj kvalitet og ordentlige sanitetsforhold.",
    videoUrl: "https://www.youtube.com/embed/ln_XaxNJ764",
  },
  {
    id: 7,
    title: "Bæredygtig energi",
    image: goal7,
    color: "#FCC30B",
    description:
      "Verdensmål 7 handler om at sikre adgang til pålidelig, bæredygtig og moderne energi til en overkommelig pris for alle, samt at øge andelen af vedvarende energi markant.",
    videoUrl: "https://www.youtube.com/embed/9tastDSYfsM",
  },
  {
    id: 8,
    title: "Anstændige jobs og økonomisk vækst",
    image: goal8,
    color: "#A21942",
    description:
      "Verdensmål 8 handler om at fremme vedvarende, inklusiv og bæredygtig økonomisk vækst, fuld og produktiv beskæftigelse samt anstændigt arbejde til alle.",
    videoUrl: "https://www.youtube.com/embed/8ps6yr2IQjA",
  },
  {
    id: 9,
    title: "Industri, innovation og infrastruktur",
    image: goal9,
    color: "#FD6925",
    description:
      "Verdensmål 9 handler om at bygge robust infrastruktur, fremme inklusiv og bæredygtig industrialisering og understøtte innovation.",
    videoUrl: "https://www.youtube.com/embed/Rb7nxUS8U7M",
  },
  {
    id: 10,
    title: "Mindre ulighed",
    image: goal10,
    color: "#DD1367",
    description:
      "Verdensmål 10 handler om at reducere ulighed i og mellem lande, blandt andet ved at fremme lige muligheder og bekæmpe diskrimination.",
    videoUrl: "https://www.youtube.com/embed/Fi7JdkMwQlo",
  },
  {
    id: 11,
    title: "Bæredygtige byer og lokalsamfund",
    image: goal11,
    color: "#FD9D24",
    description:
      "Verdensmål 11 handler om at gøre byer og bosættelser inkluderende, sikre, robuste og bæredygtige, så flere mennesker kan leve et godt liv i dem.",
    videoUrl: "https://www.youtube.com/embed/EHeWPWny3BE",
  },
  {
    id: 12,
    title: "Ansvarligt forbrug og produktion",
    image: goal12,
    color: "#BF8B2E",
    description:
      "Verdensmål 12 handler om at sikre bæredygtige forbrugs- og produktionsformer, så ressourcer bruges mere effektivt og affald reduceres markant.",
    videoUrl: "https://www.youtube.com/embed/2ojNg2RZmWw",
  },
  {
    id: 13,
    title: "Klimaindsats",
    image: goal13,
    color: "#3F7E44",
    description:
      "Verdensmål 13 handler om at handle hurtigt for at bekæmpe klimaforandringer og deres konsekvenser, blandt andet ved at styrke modstandsdygtighed over for klimarelaterede katastrofer.",
    videoUrl: "https://www.youtube.com/embed/p4L_yIKhN9I",
  },
  {
    id: 14,
    title: "Livet i havet",
    image: goal14,
    color: "#0A97D9",
    description:
      "Verdensmål 14 handler om at bevare og sikre bæredygtig brug af verdens have og deres ressourcer, blandt andet ved at reducere havforurening markant.",
    videoUrl: "https://www.youtube.com/embed/qnyRm05yofs",
  },
  {
    id: 15,
    title: "Livet på land",
    image: goal15,
    color: "#56C02B",
    description:
      "Verdensmål 15 handler om at beskytte, genoprette og fremme bæredygtig brug af økosystemer på land, standse tab af biodiversitet og bekæmpe ørkendannelse.",
    videoUrl: "https://www.youtube.com/embed/-ZbMirEktjA",
  },
  {
    id: 16,
    title: "Fred, retfærdighed og stærke institutioner",
    image: goal16,
    color: "#00689D",
    description:
      "Verdensmål 16 handler om at fremme fredelige og inkluderende samfund, give alle adgang til retssikkerhed og opbygge effektive og ansvarlige institutioner på alle niveauer.",
    videoUrl: "https://www.youtube.com/embed/wk3aR_0nWOA",
  },
  {
    id: 17,
    title: "Partnerskaber for handling",
    image: goal17,
    color: "#19486A",
    description:
      "Verdensmål 17 handler om at styrke det globale partnerskab for bæredygtig udvikling og revitalisere samarbejdet mellem lande, organisationer og virksomheder.",
    videoUrl: "https://www.youtube.com/embed/VaEERDea7fk",
  },
];

export const getGoalById = (id: number): Goal | undefined =>
  goals.find((goal) => goal.id === id);
