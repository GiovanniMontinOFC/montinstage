import React from "react";
import { Link } from "react-router-dom";

const navPages = () => {
  return (
    <nav className="principal-nav">
      <ul>
        <li>
          <Link to="/Prologo"> Prólogo </Link>
        </li>
        <li>
          <Link to="/PrimeiroAto"> Ato 1 </Link>
        </li>
        <li>
          <Link to="/SegundoAto"> Ato 2 </Link>
        </li>
        <li>
          <Link to="/Epilogo"> Epílogo </Link>
        </li>
      </ul>
    </nav>
  );
};

export default navPages;
