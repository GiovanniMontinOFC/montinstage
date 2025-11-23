import React from "react";
import TemplateCard from "../globals/templateCard";
import FooterPages from "./footerPages";
import HeaderPages from "./headerPages";
import styled from "styled-components";

// Componente do formulário
const EpilogueForm = () => {
  return (
    <FormContainer>
      <FormTitle>Vamos conversar?</FormTitle>
      <FormDescription>
        Muito obrigado por visitar meu portfólio. Entre em contato através do
        formulário abaixo!
      </FormDescription>
      <Form>
        <FormGroup>
          <Label htmlFor="name">Nome</Label>
          <FormInput type="text" id="name" required />
        </FormGroup>
        <FormGroup>
          <Label htmlFor="email">Email</Label>
          <FormInput type="email" id="email" required />
        </FormGroup>
        <FormGroup>
          <Label htmlFor="message">Mensagem</Label>
          <FormTextarea id="message" rows="4" required></FormTextarea>
        </FormGroup>
        <FormButton type="submit">Enviar</FormButton>
      </Form>
    </FormContainer>
  );
};

// Componente Epílogo
const Epilogo = () => {
  const templateData = [
    {
      id: "wait",
      nameClass: "card-container load",
      title: "EM AJUSTE",
      text: "Estou preparando o roteiro para me despedir com a grandeza que, a plateia mais incrível do Brasil, merece. Por enquanto acesse meu LinkedIn - ali no rodapé - e aproveite para me conhecer mais!",
    },
  ];

  return (
    <section>
      {templateData.map((data) => (
        <TemplateCard
          key={data.id}
          id={data.id}
          name={data.nameClass}
          title={data.title}
          text={data.text}
        />
      ))}
    </section>
  );
};

const PageEpilogo = () => {
  return (
    <>
      <HeaderPages
        title="E agora? (Tá loonge do fim)"
        subtitle="Epílogo"
        text={
          "Página em Desenvolvimento. Estou coletando e organizando as informações necessárias para que o site possa ser completamente construído. Agradeço a todos que estão lendo e que têm interesse em acompanhar a minha história. Acompanhem que as peças da minha obra que em breve estarão completas."
        }
      />
      <main>
        <Epilogo />
        <EpilogueForm />
        <FooterPages />
      </main>
    </>
  );
};

export default PageEpilogo;

// Styled Components

const FormContainer = styled.div`
  max-width: 600px;
  margin: 40px auto;
  padding: 20px;
  background-color: #f9f9f9;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
`;

const FormTitle = styled.h1`
  text-align: center;
  color: #333;
  font-size: 2rem;
  margin-bottom: 10px;
`;

const FormDescription = styled.p`
  text-align: center;
  color: #555;
  font-size: 1.1rem;
  margin-bottom: 20px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

const Label = styled.label`
  font-size: 1rem;
  color: #333;
  margin-bottom: 5px;
`;

const FormInput = styled.input`
  padding: 10px;
  font-size: 1rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  outline: none;
  &:focus {
    border-color: #007bff;
  }
`;

const FormTextarea = styled.textarea`
  padding: 10px;
  font-size: 1rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  outline: none;
  &:focus {
    border-color: #007bff;
  }
`;

const FormButton = styled.button`
  padding: 12px 20px;
  font-size: 1.1rem;
  color: #fff;
  background-color: #007bff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  &:hover {
    background-color: #0056b3;
  }
`;
