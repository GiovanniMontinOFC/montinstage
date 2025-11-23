import React from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";

// Estilização do Botao
const ButtonStyle = styled.button`
  display: ${(props) => (props.view ? "block" : "none")};

  font-size: 1em;
  margin: 1em;
  padding: 0.25em 1em;
  border: 2px solid #513229;
  border-radius: 15px;
`;

const Button = ({ path, text }) => {
  const isMobileView = window.innerWidth <= 500; // Define a largura de tela considerada como "mobile"

  return (
    <Link to={path} className="link">
      <ButtonStyle view={isMobileView} className="button">
        {text}
      </ButtonStyle>
    </Link>
  );
};

export default Button;
