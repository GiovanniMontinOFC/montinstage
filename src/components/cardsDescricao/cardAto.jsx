import React from "react";
import Button from "../globals/button";

const CardAto = ({ pathAtual }) => {
  return (
    <section className="section-card" id="sec-ato">
      <h2 className="title-card">Ato</h2>
      <p className="text-card">
        O ato é a parte principal do teatro, onde a história se desenvolve. É a
        seção que contem o conteúdo. Possuem semântica semelhante as tags
        'mains' ou 'sections'- que conhecemos no html. O número de atos de uma
        produção pode variar de 1 para 5 ou mais, dependendo de como o autor
        estrutura a sua obra
      </p>
      <Button path={pathAtual} text="Continuar" />
    </section>
  );
};

export default CardAto;
