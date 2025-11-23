// Arquivo: LandingPage.js
import React, { useState } from "react";
import Header from "./header";
import Navegacao from "./globals/navegacao";

const LandingPage = () => {
  const [descricao, setDescricao] = useState("Intro");

  return (
    <main className="landing-page">
      <Navegacao setDescricao={setDescricao} />
      <Header descricao={descricao} />
    </main>
  );
};

export default LandingPage;
