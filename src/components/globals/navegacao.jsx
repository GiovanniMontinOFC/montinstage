import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Navegacao = ({ setDescricao }) => {
  const navigate = useNavigate();
  const { innerWidth: width } = window;
  const [navPath, setNavPath] = useState("");

  const navClick = () => {
    if (width > 500) {
      navigate(navPath);
    }
  };

  return (
    <nav className="principal-nav" onMouseOut={() => setDescricao("Intro")}>
      <ul>
        <li
          onMouseOver={() => {
            setDescricao("Prólogo");
            setNavPath("/Prologo");
          }}
          onClick={() => navClick()}
        >
          <a href="#">Prólogo</a>
        </li>
        <li
          onMouseOver={() => {
            setDescricao("Ato1");
            setNavPath("/PrimeiroAto");
          }}
          onClick={() => navClick()}
        >
          <a href="#">Ato 1</a>
        </li>
        <li
          onMouseOver={() => {
            setDescricao("Ato2");
            setNavPath("/SegundoAto");
          }}
          onClick={() => navClick()}
        >
          <a href="#">Ato 2</a>
        </li>
        <li
          onMouseOver={() => {
            setDescricao("Epílogo");
            setNavPath("/Epilogo");
          }}
          onClick={() => navClick()}
        >
          <a href="#">Epílogo</a>
        </li>
      </ul>
    </nav>
  );
};

export default Navegacao;
