import { useEffect, useState } from "react";
import { FooterStyled } from "./Footer.styled";
import { Button } from "../Button/Button";
import globaleLogo from "../../assets/globale.png";
import verdensklasseLogo from "../../assets/verdensklasse-image.png";

const TARGET_DATE = new Date("2030-01-01T00:00:00Z").getTime();

const getSecondsLeft = () =>
  Math.max(0, Math.floor((TARGET_DATE - Date.now()) / 1000));

export const Footer = () => {
  const [email, setEmail] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(getSecondsLeft());

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft(getSecondsLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleSubscribe = () => {
    if (!email) return;

    alert(`Tak for din tilmelding, ${email}!`);
    setEmail("");
  };

  return (
    <FooterStyled>
      <div className="footer-grid">
        <div>
          <h3>OM HJEMMESIDEN</h3>

          <p>
            Dette digitale læringsforløb er udviklet af UNDP's nordiske kontor
            i Danmark, Globale Gymnasier og Mellemfolkeligt
            Samvirke/Verdensklasse med støtte fra Danidas Oplysningsbevilling.
          </p>

          <p>
            Vores mål med dette site er at give lærere og elever på
            ungdomsuddannelser mulighed for at opnå viden, holdninger og
            handlingskompetence i forhold til FN's verdensmål for bæredygtig
            udvikling. Sitet opdateres løbende med nyeste statistik, viden og
            nye undervisningsforløb.
          </p>

          <h3 style={{ marginTop: "24px" }}>TILMELD NYHEDSBREV</h3>

          <p>
            Tilmeld dig vores nyhedsbrev og få seneste nyt tilsendt direkte
            til din indbakke.
          </p>

          <div className="newsletter-form">
            <input
              type="email"
              placeholder="Indtast din email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <Button
              textValue="Tilmeld"
              onClick={handleSubscribe}
            />
          </div>
        </div>

        <div>
          <h3>ORGANISATIONERNE BAG</h3>

          <div className="org-logos">
            <img
              src={verdensklasseLogo}
              alt="Verdensklasse - Mellemfolkeligt Samvirke og ActionAid"
            />

            <img
              src={globaleLogo}
              alt="Globale Gymnasier - med verden som klasseværelse"
            />
          </div>
        </div>
      </div>

      <p className="countdown">
        ANTAL SEKUNDER TIL 2030:{" "}
        {secondsLeft.toLocaleString("da-DK")} sekunder
      </p>
    </FooterStyled>
    
  );


};