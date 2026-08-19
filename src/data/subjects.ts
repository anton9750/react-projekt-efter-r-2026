// Fil: /src/data/subjects.ts
// Samler alle fag til undervisningssiden ét sted, så vi kan mappe over dem
// i stedet for at skrive hvert SubjectCard i hånden.

export type Subject = {
  id: string;
  title: string;
  color: string;
};

export const subjects: Subject[] = [
  { id: "biologi", title: "Biologi", color: "#A6193B" },
  { id: "bioteknologi", title: "Bioteknologi", color: "#DDA63A" },
  { id: "kemi", title: "Kemi", color: "#4C9F38" },
  { id: "dansk", title: "Dansk", color: "#FF7DFB" },
  { id: "design", title: "Design", color: "#3300B2" },
  { id: "historie", title: "Historie", color: "#A3CBA3" },
  { id: "fysik", title: "Fysik", color: "#0C5E8C" },
  { id: "idraet", title: "Idræt", color: "#29B6E8" },
  { id: "matematik", title: "Matematik", color: "#6E8DA6" },
];
