// Fil: /src/pages/LoginPage/LoginPage.tsx
import { useState, type FormEvent } from "react";
import { PageBanner } from "../../components/PageBanner/PageBanner";
import { ContentWrapper } from "../../components/ContentWrapper/ContentWrapper";
import { Footer } from "../../components/Footer/Footer";
import { Button } from "../../components/Button/Button";
import styled from "styled-components";

const Intro = styled.p`
  margin-bottom: 24px;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.text};
`;

const Form = styled.form`
  max-width: 420px;
`;

const FormRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;

  label {
    min-width: 110px;
    font-size: ${({ theme }) => theme.fontSizes.s};
    color: ${({ theme }) => theme.colors.text};

    span {
      color: #c00;
    }
  }

  input {
    flex: 1;
    padding: 8px 12px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.radii.s};
    font-size: ${({ theme }) => theme.fontSizes.s};
    font-family: inherit;

    &::placeholder {
      color: #aaa;
    }

    &:focus {
      outline: none;
      border-color: ${({ theme }) => theme.colors.primary};
    }
  }
`;

const ButtonRow = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 8px;
`;

const Message = styled.p<{ $error?: boolean }>`
  margin-top: 16px;
  color: ${({ $error, theme }) => ($error ? "#c00" : theme.colors.primary)};
  font-size: ${({ theme }) => theme.fontSizes.s};
`;

export const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setMessage("Udfyld venligst både email og adgangskode.");
      return;
    }
    setMessage("Login-funktionen er endnu ikke tilgængelig. Tak for din interesse!");
  };

  return (
    <>
      <PageBanner>LOGIN</PageBanner>
      <ContentWrapper showTitle={false}>
        <Intro>
          Indtast din email og adgangskode og klik login for at logge ind. Din
          email er dit brugernavn.
        </Intro>

        <Form onSubmit={handleSubmit}>
          <FormRow>
            <label htmlFor="email">
              Email:<span>*</span>
            </label>
            <input
              id="email"
              type="email"
              placeholder="Indtast din email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </FormRow>
          <FormRow>
            <label htmlFor="password">
              Adgangskode:<span>*</span>
            </label>
            <input
              id="password"
              type="password"
              placeholder="Indtast din adgangskode"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </FormRow>
          <ButtonRow>
            <Button textValue="Login" type="submit" />
          </ButtonRow>
        </Form>

        {message && <Message $error={message.includes("Udfyld")}>{message}</Message>}
      </ContentWrapper>
      <Footer />
    </>
  );
};
