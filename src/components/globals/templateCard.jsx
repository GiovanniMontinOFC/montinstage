import React from "react";

const TemplateCard = ({ title, topic, sinopse, text, name, id }) => {
  return (
    <section className={name}>
      <section className="card-text">
        <h2 className="topic">{topic}</h2>
        <p>{sinopse}</p>
        <p className="text">{text}</p>
      </section>

      <aside className="card" id={id}>
        <div className="card-wrapper">
          <h3>{title}</h3>
        </div>
      </aside>
    </section>
  );
};

export default TemplateCard;
