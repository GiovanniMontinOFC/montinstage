import React from "react";
import Button from "../globals/button";

const CardEpilogo = ({pathAtual}) => {
  return (
    <section className="section-card" id="sec-epilogo">
      <h2 className="title-card">Epílogo</h2>
      <p className="text-card">
        É a última cena da peça teatral, que oferece um fechamento, dando ao
        público um último vislumbre do que foi visto durante a história. É como
        a última peça do quebra-cabeça que completa a experiência teatral, que
        ao encerrar deixa um espaço para o sentir e pensar do público perante o
        fim.
      </p>
      <Button path={pathAtual} text="Continuar" />
    </section>
  );
};

export default CardEpilogo;
