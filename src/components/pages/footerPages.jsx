import React from "react";
import { Link } from "react-router-dom";

const FooterPages = () => {
  return (
    <footer className="footer-pages">
      <section className="social-media">
        <ul>
          <li>
            <Link to="/">
              <img src="https://img.icons8.com/color/48/000000/home" />
            </Link>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/giovanni-montin/"
              target="_blank"
            >
              <img src="https://img.icons8.com/color/48/000000/linkedin.png" />
            </a>
          </li>
          <li>
            <a href="https://github.com/GiovannaMontin" target="_blank">
              <img src="https://img.icons8.com/color/48/000000/github.png" />
            </a>
          </li>
          <li>
            <a href="https://www.instagram.com/ciapaideia/" target="_blank">
              <img src="https://img.icons8.com/color/48/000000/instagram-new.png" />
            </a>
          </li>
          <li>
            <a href="giovannamontinb@gmail.com" target="_blank">
              <img src="https://img.icons8.com/color/48/ffffff/send.png" />
            </a>
          </li>
        </ul>
      </section>

      <section className="footer-bottom">
        <p> Portifólio - Montin's Stage</p>
        <h4>Desenvolvido por Giovanni Montin</h4>
        <p>Dezembro 2023</p>
      </section>
    </footer>
  );
};

export default FooterPages;
