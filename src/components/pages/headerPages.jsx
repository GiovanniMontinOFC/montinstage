import React from "react";
import NavPage from "./navPages";

const HeaderPages = ({ title, subtitle, text, setNavPath }) => {
  return (
    <header className="pagesHeader">
      <NavPage />
      <section className="sec-header">
        <h1> {title} </h1>
        <h2> {subtitle} </h2>
        <p>{text}</p>
      </section>
    </header>
  );
};
export default HeaderPages;
