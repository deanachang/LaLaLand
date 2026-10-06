import { stringToSlug } from "../utils";
import "./footer.css";
import { 
  FaPhone,
  FaEnvelope,
  FaLocationDot,
  FaInstagram,
  FaLinkedin,
 } from "react-icons/fa6";

export function Footer() {
  const teamYear = import.meta.env.VITE_TEAM_YEAR;
  const teamName = import.meta.env.VITE_TEAM_NAME;
  const teamSlug = stringToSlug(teamName);

  return (
    <footer className="footer mt-5">
      <div className="container">
        <div className="row mb-4">
          <div className="col-12 footer-left">
            <div className="footer-team">
            <h4 className="mb-3">TU EINDHOVEN 2026</h4>

            <p style={{ fontStyle: "italic", fontSize: "18px" }}>
              RESTART lives, one organ at a time.
            </p>
            </div>
            <section className="footer-sponsors">
              <h4>Sponsors</h4>

              <div className="sponsor-carousel">
                <div className="sponsor-track">
                  {/* Original sponsor group */}
                  <div className="sponsor-group">
                    <a
                      href="https://www.tue.nl/"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img src={`${import.meta.env.BASE_URL}images/tue.png`} alt="TU Eindhoven"/>
                    </a>

                    <a
                      href="https://www.tue.nl/en/research/institutes/institute-for-complex-molecular-systems"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img src={`${import.meta.env.BASE_URL}images/icms.png`} alt="ICMS"/>
                    </a>

                    <a 
                      href="https://www.tue.nl/studeren/tue-innovation-space"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img src={`${import.meta.env.BASE_URL}images/innospace.jpg`} alt="Innovation Space"/>
                    </a>

                    <a 
                      href="https://ufe.tue.nl/"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img src={`${import.meta.env.BASE_URL}images/ufe.png`} alt="UFe"/>
                    </a>

                    <a 
                      href="https://www.qiagen.com/us"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img src={`${import.meta.env.BASE_URL}images/qiagen.png`} alt="QIAGEN"/>
                    </a>

                    <a 
                      href="https://livingtechnologies.ewuu.nl/"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img src={`${import.meta.env.BASE_URL}images/CLT.png`} alt="Centre for Living Technologies"/>
                    </a>

                    <a 
                      href="https://demcon.com/nl"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img src={`${import.meta.env.BASE_URL}images/demcon.webp`} alt="Demcon"/>
                    </a>

                    <a 
                      href="https://nld.promega.com/"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img src={`${import.meta.env.BASE_URL}images/promega.png`} alt="Promega"/>
                    </a>

                    <a 
                      href="https://www.idtdna.com/"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img src={`${import.meta.env.BASE_URL}images/idt.png`} alt="IDT"/>
                    </a>

                    <a 
                      href="https://www.lonza.com/"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img src={`${import.meta.env.BASE_URL}images/lonza.png`} alt="Lonza"/>
                    </a>

                    <a 
                      href="https://www.cellsignal.com/?srsltid=AU7gw4Vj-2wAS3TXiHZrFNDnr6q5PdFoYgD6cz1IM4JlKwpDgpftONiW"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img src={`${import.meta.env.BASE_URL}images/cst.png`} alt="Cell Signaling Technologies"/>
                    </a>

                    <a 
                      href="https://basicpharma.nl/"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img src={`${import.meta.env.BASE_URL}images/basicpharma.jpg`} alt="Basic Pharma"/>
                    </a>

                    <a 
                      href="https://www.sanbio.nl/"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img src={`${import.meta.env.BASE_URL}images/sanbio.png`} alt="Sanbio"/>
                    </a>

                    <a 
                      href="https://www.biorender.com/"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img src={`${import.meta.env.BASE_URL}images/biorender.png`} alt="Biorender"/>
                    </a>

                    <a 
                      href="http://thermofisher.com/nl/en/home.html"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img src={`${import.meta.env.BASE_URL}images/thermofisher.jpg`} alt="Thermofisher Scientific"/>
                    </a>

                    <a 
                      href="https://www.acrobiosystems.com/"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img src={`${import.meta.env.BASE_URL}images/acro.png`} alt="ACRO biosystems"/>
                    </a>
                  </div>

                  {/* Identical duplicate group for continuous movement */}
                  <div className="sponsor-group" aria-hidden="true">
                    <a
                      href="https://www.tue.nl/"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={-1}
                    >
                      <img src={`${import.meta.env.BASE_URL}images/tue.png`} alt="TU Eindhoven"/>
                    </a>

                    <a 
                      href="https://www.tue.nl/en/research/institutes/institute-for-complex-molecular-systems"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer" 
                      tabIndex={-1}
                    >
                      <img src={`${import.meta.env.BASE_URL}images/icms.png`} alt="ICMS"/>
                    </a>

                    <a 
                      href="https://www.tue.nl/studeren/tue-innovation-space"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={-1}
                    >
                      <img src={`${import.meta.env.BASE_URL}images/innospace.jpg`} alt="Innovation Space"/>
                    </a>

                    <a 
                      href="https://ufe.tue.nl/"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={-1}
                    >
                      <img src={`${import.meta.env.BASE_URL}images/ufe.png`} alt="UFe"/>
                    </a>

                    <a 
                      href="https://www.qiagen.com/us"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={-1}
                    >
                      <img src={`${import.meta.env.BASE_URL}images/qiagen.png`} alt="QIAGEN"/>
                    </a>

                    <a 
                      href="https://livingtechnologies.ewuu.nl/"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={-1}
                    >
                      <img src={`${import.meta.env.BASE_URL}images/CLT.png`} alt="Centre for Living Technologies"/>
                    </a>

                    <a 
                      href="https://demcon.com/nl"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={-1}
                    >
                      <img src={`${import.meta.env.BASE_URL}images/demcon.webp`} alt="Demcon"/>
                    </a>

                    <a 
                      href="https://nld.promega.com/"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={-1}
                    >
                      <img src={`${import.meta.env.BASE_URL}images/promega.png`} alt="Promega"/>
                    </a>

                    <a 
                      href="https://www.idtdna.com/"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={-1}
                    >
                      <img src={`${import.meta.env.BASE_URL}images/idt.png`} alt="IDT"/>
                    </a>

                    <a 
                      href="https://www.lonza.com/"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={-1}
                    >
                      <img src={`${import.meta.env.BASE_URL}images/lonza.png`} alt="Lonza"/>
                    </a>

                    <a 
                      href="https://www.cellsignal.com/?srsltid=AU7gw4Vj-2wAS3TXiHZrFNDnr6q5PdFoYgD6cz1IM4JlKwpDgpftONiW"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={-1}
                    >
                      <img src={`${import.meta.env.BASE_URL}images/cst.png`} alt="Cell Signaling Technologies"/>
                    </a>

                    <a 
                      href="https://basicpharma.nl/"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={-1}
                    >
                      <img src={`${import.meta.env.BASE_URL}images/basicpharma.jpg`} alt="Basic Pharma"/>
                    </a>

                    <a 
                      href="https://www.sanbio.nl/"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={-1}
                    >
                      <img src={`${import.meta.env.BASE_URL}images/sanbio.png`} alt="Sanbio"/>
                    </a>

                    <a 
                      href="https://www.biorender.com/"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={-1}
                    >
                      <img src={`${import.meta.env.BASE_URL}images/biorender.png`} alt="Biorender"/>
                    </a>

                    <a 
                      href="http://thermofisher.com/nl/en/home.html"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={-1}
                    >
                      <img src={`${import.meta.env.BASE_URL}images/thermofisher.jpg`} alt="Thermofisher Scientific"/>
                    </a>

                    <a 
                      href="https://www.acrobiosystems.com/"
                      className="sponsor-card"
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={-1}
                    >
                      <img src={`${import.meta.env.BASE_URL}images/acro.png`} alt="ACRO biosystems"/>
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </div>
          <div className="col-12 col-lg-5 footer-contact">
            <div className="contact-information">
              <div className="social-icons">
                <a
                  className="social-bubble"
                  href="https://www.instagram.com/igem_eindhoven"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <FaInstagram />
                </a>
                <a
                  className="social-bubble"
                  href="https://www.linkedin.com/company/igem-tu-eindhoven"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin />
                </a>
                <a
                  className="social-bubble"
                  href="https://share.google/84UU3Ux2LcVtXQWqj"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google Map"
                >
                  <FaLocationDot />
                </a>
              </div>
              <h4
                className="mt-lg-0 mt-sm-3"
                style={{ textAlign: "center", textTransform: "uppercase" }}
              >
                Contact Us!
              </h4>
              <div className="contact-details">
                <div className="contact-row">
                  <FaPhone className="contact-icon" />
                  <p>+31 06738289189</p>
                </div>
                <div className="contact-row">
                  <FaEnvelope className="contact-icon" />
                  <p>igem@tue.nl</p> 
                </div>
                <div className="contact-row contact-row-address">
                  <FaLocationDot className="contact-icon" />
                  <p>Traverse, De Zaale, Eindhoven</p>
                </div>
              </div>
            </div>

            <div className="contact-logo">
              <img
                src={`${import.meta.env.BASE_URL}images/logo_final.jpg`}
                alt="TU Eindhoven iGEM 2026 Logo"
              />
            </div>
          </div>
        </div>
        
        <hr />
        {/* The following MUST be on every page: license information and link to the repository on gitlab.igem.org */}
        <div className="row mt-4">
          <div className="col">
            <p className="mb-0">
              <small>
                © {teamYear} - Content on this site is licensed under a{" "}
                <a
                  className="subfoot"
                  href="https://creativecommons.org/licenses/by/4.0/"
                  rel="license"
                >
                  Creative Commons Attribution 4.0 International license
                </a>
                .
              </small>
            </p>
            <p>
              <small>
                The repository used to create this website is available at{" "}
                <a href={`https://gitlab.igem.org/${teamYear}/${teamSlug}`}>
                  gitlab.igem.org/{teamYear}/{teamSlug}
                </a>
                .
              </small>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
