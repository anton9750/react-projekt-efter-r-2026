// Fil: /src/pages/ContactPage/ContactPage.tsx
import { useState, type FormEvent } from "react";
import { PageBanner } from "../../components/PageBanner/PageBanner";
import { ContentWrapper } from "../../components/ContentWrapper/ContentWrapper";
import { Footer } from "../../components/Footer/Footer";
import { Button } from "../../components/Button/Button";
import styled from "styled-components";

const Form = styled.form`
  max-width: 480px;

  input,
  textarea {
    display: block;
    width: 100%;
    margin-bottom: 16px;
    padding: 10px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.radii.s};
  }

  textarea {
    min-height: 120px;
  }

  label {
    display: block;
    margin-bottom: 5px;
  }
`;

const Message = styled.p`
  margin-top: 16px;
  color: ${({ theme }) => theme.colors.primary};
`;

export const ContactPage = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [feedback, setFeedback] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setFeedback("Udfyld venligst alle felter.");
      return;
    }

    setFeedback("Tak for din besked! Vi vender tilbage hurtigst muligt.");

    setForm({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <>
      <PageBanner>KONTAKT OS</PageBanner>

      <ContentWrapper showTitle={false}>
        <p>
          Udfyld og send formularen, og vi vil hurtigst muligt besvare dine
          spørgsmål.
        </p>

        <Form onSubmit={handleSubmit}>
          <label>Navn:</label>
          <input
            type="text"
            placeholder="Indtast dit navn"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <label>Email:</label>
          <input
            type="email"
            placeholder="Indtast din email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <label>Besked:</label>
          <textarea
            placeholder="Indtast din besked"
            value={form.message}
            onChange={(e) =>
              setForm({ ...form, message: e.target.value })
            }
          />

          <Button textValue="Send" type="submit" />
        </Form>

        {feedback && <Message>{feedback}</Message>}
      </ContentWrapper>

      <Footer />
    </>
  );
};