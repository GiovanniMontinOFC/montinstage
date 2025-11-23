import React from "react";
import TemplateCard from "../globals/templateCard";
import FooterPages from "./footerPages";
import HeaderPages from "./headerPages";

const Prologo = () => {
  const templateData = [
    {
      id: "me",
      nameClass: "card-container",
      title: "GIOVANNI MONTIN",
      text: "Muito Prazer! Eu sou o Giovanni, tenho 19 anos e moro em São Paulo. Sou uma pessoa não binária, e minha história é como uma montanha-russa - cheia de desafios. Nesse processo, me encontrei ao equilibrar alguns aspectos essenciais da minha identidade: minha paixão pela arte e meu fascínio pela tecnologia.",
    },
    {
      id: "artTech",
      nameClass: "card-container templateReverse",
      title: "MINHAS ESSENCIAS",
      text: "Desde a infância, esses pilares têm guiado minha jornada, levando-me a mergulhar no universo da vivência teatral e a dedicar meu tempo ao estudo da programação, pois sonho em me tornar um dia um profissional na área.",
    },
    {
      id: "our",
      nameClass: "card-container",
      title: "FAMÍLIA",
      text: "Em meio a essa quebra da dualidade, encontro conexões profundas e significativas. Tenho a sorte de ter uma família que me apoia nessa jornada, meu maior parceiro é meu irmão gêmeo. Não somos idênticos, mas compartilhamos da mesma vontade: se encontrar nesse mundão e viver feliz.",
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

const PagePrologo = () => {
  return (
    <>
      <HeaderPages
        title="Quem sou eu?"
        subtitle="Prólogo"
        text={
          " As próximas seções deste site são como capítulos ainda não revelados da minha história que começam a se desenrolar, oferecendo um vislumbre mais aprofundado da minha experiência e das tramas que estão por vir."
        }
      />
      "
      <main>
        <Prologo />
        <FooterPages />
      </main>
    </>
  );
};

export default PagePrologo;
