import React from "react";
import TemplateCard from "../globals/templateCard";
import FooterPages from "./footerPages";
import HeaderPages from "./headerPages";

const Tech = () => {
  const templateData = [
    {
      id: "me",
      nameClass: "card-container load",
      title: "DESCRIÇÃO PROFISSIONAL",
      text: "Sou um desenvolvedor em formação, focado em Front-End e apaixonado por criar interfaces funcionais e atraentes. Tenho conhecimento sólido em React.JS, HTML5, CSS3, JavaScript e UX/UI Design, e estou ampliando minhas habilidades em tecnologias como Git, Cloud e lógica de programação. Atualmente, curso Engenharia de Software e atuo como Jovem Aprendiz na área de TI, onde estou aprendendo e contribuindo com gestão de acessos e segurança da informação.",
    },
    {
      id: "artTech",
      nameClass: "card-container load templateReverse",
      title: "PROJETOS",
      text: [
        "Hackathon Hospital Sírio-Libanês (Destaque Individual, 2024)",
        "HackAbdias (1º Lugar, 2023)",
        "Hackathon Oracle (1º Lugar, 2023)",
        "Arduino Day (Participação: 2022 e 2023)",
        "The Schools Challenge (Destaque Individual, 2022)",
        "Games4Good (Oracle e Etec Abdias do Nascimento, 2021)",
      ],
    },
    {
      id: "wait",
      nameClass: "card-container load",
      title: "EM AJUSTE",
      text: "Estou preparando o roteiro para inserir os meus projetos pessoais envolvendo tecnologia, mostrando a trilha do meu aprendizado! Por enquanto acesse meu github - ali no rodapé - e aproveite para explorar minhas redes sociais!",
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
          text={
            Array.isArray(data.text) ? (
              <ul>
                {data.text.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            ) : (
              data.text
            )
          }
        />
      ))}
    </section>
  );
};

const SegundoAto = () => {
  return (
    <>
      <HeaderPages
        title="Technology (Tecnologia)"
        subtitle="Segundo Ato"
        text={
          "Página em Desenvolvimento. Estou coletando e organizando as informações necessárias para que o site possa ser completamente construído. Agradeço a todos que estão lendo e que têm interesse em acompanhar a minha história. Acompanhem que as peças da minha obra estarão completas em breve."
        }
      />
      <main>
        <Tech />
        <FooterPages />
      </main>
    </>
  );
};

export default SegundoAto;
