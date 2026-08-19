// Fil: /src/pages/ContactPage/ContactPage.tsx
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
  max-width: 480px;
`;

const FormRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 16px;

  label {
    min-width: 80px;
    padding-top: 8px;
    font-size: ${({ theme }) => theme.fontSizes.s};
    color: ${({ theme }) => theme.colors.text};

    span {
      color: #c00;
    }
  }

  input,
  textarea {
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

  textarea {
    min-height: 120px;
    resize: vertical;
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

export const ContactPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFeedback("Udfyld venligst alle felter.");
      return;
    }
    setFeedback("Tak for din besked! Vi vender tilbage hurtigst muligt.");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <>
      <PageBanner>KONTAKT OS</PageBanner>
      <ContentWrapper showTitle={false}>
        <Intro>
          Udfyld og send formularen og vi vil hurtigst muligt besvare dine
          spørgsmål.
        </Intro>

        <Form onSubmit={handleSubmit}>
          <FormRow>
            <label htmlFor="name">
              Navn:<span>*</span>
            </label>
            <input
              id="name"
              type="text"
              placeholder="Indtast dit navn"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </FormRow>
          <FormRow>
            <label htmlFor="email">
              Email:<span>*</span>
            </label>
            <input
              id="email"
              type="email"
              placeholder="Indtast dit navn"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </FormRow>
          <FormRow>
            <label htmlFor="besked">
              Besked:<span>*</span>
            </label>
            <textarea
              id="besked"
              placeholder="Indtast din besked"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </FormRow>
          <ButtonRow>
            <Button textValue="Send" type="submit" />
          </ButtonRow>
        </Form>

        {feedback && (
          <Message $error={feedback.includes("Udfyld")}>{feedback}</Message>
        )}
      </ContentWrapper>
      <Footer />
    </>
  );
};
