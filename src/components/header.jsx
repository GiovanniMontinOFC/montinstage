// Arquivo: Header.js
import React from "react";

import CardPrologo from "./cardsDescricao/cardPrologo";
import CardAto from "./cardsDescricao/cardAto";
import CardEpilogo from "./cardsDescricao/cardEpilogo";

const Header = ({ descricao, pathAtual }) => {
  return (
    <header className="intro">
      {descricao === "Intro" && <Intro />}
      {descricao === "Prólogo" && <CardPrologo pathAtual={"/Prologo"} />}
      {descricao === "Ato1" && <CardAto pathAtual={"/PrimeiroAto"} />}
      {descricao === "Ato2" && <CardAto pathAtual={"/SegundoAto"} />}
      {descricao === "Epílogo" && <CardEpilogo pathAtual={"/Epilogo"} />}
    </header>
  );
};

const Intro = () => {
  return (
    <section className="section-card" id="sec-intro">
      <h1 className="title">Montin</h1>
      <h2 className="subtitle">Tech & Theatre</h2>
      <h3>Bem-Vindes à minha obra!</h3>
    </section>
  );
};

export default Header;
