// Fil: /src/components/Header/Header.tsx
import { NavLink } from "react-router-dom";
import { HeaderStyled, NavStyled } from "./Header.styled";
import logo from "../../assets/fn.png";

const navLinks = [
  { to: "/", label: "Verdensmålene" },
  { to: "/undervisning", label: "Undervisning" },
  { to: "/byg-dit-eget-maal", label: "Byg dit eget mål" },
  { to: "/faq", label: "Faq" },
  { to: "/kontakt", label: "Kontakt os" },
  { to: "/login", label: "Login" },
];

export const Header = () => {
  return (
    <HeaderStyled>
      <NavLink to="/">
        <img className="logo" src={logo} alt="FN's Verdensmål for bæredygtig udvikling" />
      </NavLink>

      <NavStyled>
        <ul>
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} end={to === "/"}>
                {label.toUpperCase()}
              </NavLink>
            </li>
          ))}
        </ul>
      </NavStyled>
    </HeaderStyled>
  );
};
