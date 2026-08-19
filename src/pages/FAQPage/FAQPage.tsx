// Fil: /src/pages/FAQPage/FAQPage.tsx
import { PageBanner } from "../../components/PageBanner/PageBanner";
import { ContentWrapper } from "../../components/ContentWrapper/ContentWrapper";
import { Footer } from "../../components/Footer/Footer";
import styled from "styled-components";

const FaqSection = styled.div`
  margin-bottom: 28px;

  h3 {
    font-size: ${({ theme }) => theme.fontSizes.m};
    font-weight: 700;
    margin-bottom: 8px;
    color: ${({ theme }) => theme.colors.dark};
  }

  p {
    line-height: 1.65;
    margin-bottom: 10px;
    color: ${({ theme }) => theme.colors.text};
  }
`;

const faqItems = [
  {
    question: "Hvad er verdensmålene?",
    answer: (
      <>
        <p>
          Den 25. september 2015 vedtog FN&apos;s medlemslande verdensmålene for
          bæredygtig udvikling, som gælder frem til 2030. De 17 verdensmål har 169
          delmål og 230 globale indikatorer. Verdensmålene er den mest ambitiøse
          aftale for bæredygtig udvikling, som verdens ledere har vedtaget.
          I begrebet bæredygtig udvikling integreres de tre dimensioner af
          bæredygtighed: Social, økonomisk og miljømæssig. Med verdensmålene har
          verdens ledere forpligtet sig til at opnå resultater på fire hovedområder
          frem mod 2030: At afskaffe ekstrem fattigdom, at mindske ulighed og
          uretfærdighed, at fremme fred og retfærdighed, og at løse klimakrisen.
        </p>
        <p>
          Med verdensmålene sigter vi efter at være den første generation, som kan
          udrydde fattigdom og tackle klimaudfordringerne.
        </p>
      </>
    ),
  },
  {
    question: "Hvordan blev verdensmålene udviklet?",
    answer: (
      <p>
        Det er FN&apos;s 193 medlemsstater, som i fællesskab har udviklet
        verdensmålene. Processen for udviklingen af verdensmålene er unik i
        FN&apos;s historie. Den er præget af gennemsigtighed, hvor
        repræsentanter fra regeringer, den private sektor, forskere,
        civilsamfundet og 10 millioner borgere gav deres stemme gennem
        MyWorld2015. For at opretholde en gennemsigtig og vedvarende proces
        kan du indtil 2030 komme med dine inputs til den globale, bæredygtige
        udvikling gennem MyWorld2030&apos;s spørgeskema.
      </p>
    ),
  },
  {
    question: "Hvem har ansvaret for, at verdensmålene realiseres?",
    answer: (
      <p>
        Hvis verdensmålene skal indfries, skal alle dele af samfundet,
        organisationer, industri, den offentlige sektor, forskere og
        enkeltpersoner, inkluderes. Verdensmålene er for alle, og alle skal
        deltage aktivt i arbejdet, for at vi kan opnå en bæredygtig udvikling
        på globalt plan.
      </p>
    ),
  },
  {
    question: "Hvordan skal arbejdet med verdensmålene følges op?",
    answer: (
      <p>
        FN har udviklet 230 indikatorer til måling af verdensmålenes resultater
        på globalt plan. Hvert land skal ligeledes udvikle nationale indikatorer
        og metoder for måling af arbejdet. Hvert af FN&apos;s medlemslande kan
        vælge, om det ønsker at rapportere sit arbejde med at nå målene i FN&apos;s
        High Level Political Forum (HLPF), som hvert år afholdes i New York.
      </p>
    ),
  },
  {
    question: "Hvordan hænger verdensmålene sammen?",
    answer: (
      <p>
        Selvom verdensmålene har 17 tal, betyder det ikke, at det ene mål
        prioriteres højere end det andet. Ved at opfylde ét mål forenkler det
        vejen mod et andet. Hvis flere mennesker for eksempel har adgang til
        rent vand og sanitet (Mål 6), sænkes der bedre betingelser for
        menneskers sundhed (Mål 3). Gennem bedre sundhed kan flere komme i skole
        og få uddannelse (Mål 4), og gennem uddannelse kan flere mennesker få job
        (Mål 8), hvilket reducerer fattigdom (Mål 1).
      </p>
    ),
  },
  {
    question: "Hvorfor er det vigtigt, at alle kender verdensmålene?",
    answer: (
      <p>
        Eftersom verdensmålene gælder for alle 7,6 milliarder mennesker på
        jorden, er det første skridt, at alle kender til målene. Når alle
        kender målene, kan vi samle kræfterne og derved skabe bedre
        forudsætninger for at realisere målene. Enkeltpersoner og
        organisationer kan også stille krav til regeringer og virksomheder på
        baggrund af deres viden om målene.
      </p>
    ),
  },
  {
    question: "Hvordan kan du selv bidrage til en bæredygtig udvikling?",
    answer: (
      <>
        <p>
          Alle kan bidrage til en bedre fremtid. Men måske kan det være svært
          at se, hvordan du som enkeltperson kan bidrage til realiseringen af
          verdensmålene. Der er flere muligheder for at gøre en forskel i din
          hverdag på netop det område, som optager dig.
        </p>
        <p>
          Du kan helt lavpraktisk være at huske at slukke lyset, når du forlader
          et lokale, eller at spare på vandet. Det kan også være ting, som at
          sortere affald eller engagere dig i det lokale foreningsliv. Det kan
          også bakke op om en bæredygtig udvikling med din stemme. Enten i
          debatter eller ved valg til byråd, regionsråd, Folketing og
          Europa-parlamentet.
        </p>
        <p>
          Du kan hente yderligere inspiration til, hvordan du selv kan handle
          i relation til verdensmålene her.
        </p>
      </>
    ),
  },
];

export const FAQPage = () => {
  return (
    <>
      <PageBanner>FAQ</PageBanner>
      <ContentWrapper showTitle={false}>
        {faqItems.map((item) => (
          <FaqSection key={item.question}>
            <h3>{item.question}</h3>
            {item.answer}
          </FaqSection>
        ))}
      </ContentWrapper>
      <Footer />
    </>
  );
};
