import React from "react";
import Button from "../globals/button";

const CardPrologo = ({ pathAtual }) => {
  return (
    <section className="section-card" id="sec-prologo">
      <h2 className="title-card">Prólogo</h2>
      <p className="text-card">
        No teatro grego antigo, o prólogo era a parte introdutória, uma cena
        dialogada para a plateia, que antecedia a peça propriamente dita, com a
        apresentação de elementos importantes para o entendimento do enredo.
      </p>
      <Button path={pathAtual} text="Continuar" />
    </section>
  );
};

export default CardPrologo;
