import React from "react";
import TemplateCard from "../globals/templateCard";
import FooterPages from "./footerPages";
import HeaderPages from "./headerPages";

const Teatro = () => {
  const templateData = [
    {
      id: "ota",
      nameClass: "card-container load templateReverse",
      title: "PRODUÇÃO DE 2024",
      topic: "Eu, Ota, o rio de Hiroshima",
      text: "Apresentação realizada pelo Núcleo de Vivência Teatral de 2024 da Cia Paideia para Jovens.",
      sinopse: "",
    },
    {
      id: "till",
      nameClass: "card-container load",
      title: "Produção de 2023.",
      topic: "Um exercicio Épico de Till Eulenspiegel.",
      text: "Apresentação realizada pelo Núcleo de Vivência Teatral de 2023 da Cia Paideia para Jovens.",
      sinopse:
        "Sinopse: Luis Alberto de Abreu escreveu este texto épico brilhante que dá vida às histórias icônicas do personagem Till Eulenspiegel. A peça é uma aventura cômica que mescla humor sagaz e críticas sociais, proporcionando ao público uma experiência teatral envolvente e reflexiva ao trazer esteriótipos da nossa sociedade no cotidiano do século XIII. ",
    },
    {
      id: "i-povo",
      nameClass: "card-container load templateReverse",
      title: "PRODUÇÃO DE 2021",
      topic: "O inimigo do povo!",
      text: "Apresentação realizada pelo Núcleo de Vivência Teatral de 2021 da Cia Paideia para Jovens.",
      sinopse: "",
    },
    {
      id: "rua",
      nameClass: "card-container load",
      title: "PRODUÇÃO ESPECIAL 2021",
      topic: "Se essa rua fosse!",
      text: "Apresentação realizada pelo Núcleo de Vivência Teatral de 2021 da Cia Paideia para Jovens.",
      sinopse: "",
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
          topic={data.topic}
          sinopse={data.sinopse}
        />
      ))}
    </section>
  );
};

const PrimeiroAto = () => {
  return (
    <>
      <HeaderPages
        title="THEATRE (teatro)"
        subtitle="Primeiro Ato"
        text={
          " Página em Desenvolvimento. Estou coletando e organizando as informações necessárias para que o site possa ser completamente construído. Agradeço a todos que estão lendo e que têm interesse em acompanhar a minha história. Acompanhem que as peças da minha obra estarão completas em breve. "
        }
      />
      "
      <main>
        <Teatro />
        <FooterPages />
      </main>
    </>
  );
};

export default PrimeiroAto;
