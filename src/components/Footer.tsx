import { stringToSlug } from "../utils";
import "./Navbar.css";

import restartLogo from "../assets/restart_logo_1.jpg";
import trial1 from "../assets/trial.jpeg";

export function Footer() {
  const teamYear = import.meta.env.VITE_TEAM_YEAR;
  const teamName = import.meta.env.VITE_TEAM_NAME;
  const teamSlug = stringToSlug(teamName);
  const sponsors = [
    {name: "Restart", logo: restartLogo}, 
    {name: "trial", logo: trial1}, {}
  ];


  return (
    <footer className="pt-5 pb-5 footer py-5 mt-5 bg-dark text-white position-relative">
            {/* Wave shape divider — sits above the footer, scales with width */}
      <svg
        className="position-absolute start-0 w-100"
        style={{ top: 0, transform: "translateY(-99%)", display: "block" }}
        viewBox="0 0 1200 70"
        preserveAspectRatio="none"
      >
        <path
          d="M0,40 C300,100 900,0 1200,60 L1200,120 L0,120 Z"
          className="text-dark"
          fill="#7d192f"
        />
      </svg>
      <div className="container">
        <div className="row mb-4 g-4 g-lg-5">
          <div className="col-lg-7 col-12 mb-4 mb-lg-0">
            <h4 className="mb-3">Sponsors</h4>

            <div className="sponsor-carousel">
              <div className="sponsor-track">
                {[...sponsors, ...sponsors].map((sponsor, i) => (
                  <div className="sponsor-item" key={i}>
                    <img src={sponsor.logo} alt={sponsor.name} />
                  </div>
                ))}
              </div>
            </div>

          </div>
          <div className="col-lg-5 col-12">
            <div
              className="p-4"
              style={{
                background: "rgb(212, 109, 109)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
            <h4 className="mb-3">Contact us</h4>
            <p className="mb-2">
              <strong>iGEM Team {teamYear}</strong>
            </p>
            <p className="mb-2">
                Technical university of Eindhoven
            </p>
            <p className="mb-2">
              📧 <a href="mailto:igem@tue.nl">igem@tue.nl</a>
            </p>
            <p className="mb-0">
              🌐 <a href="https://igem.tue.nl">igem.tue.nl</a>
            </p>
          </div>
          </div>
        </div>
        <hr />
        {/* The following MUST be on every page: license information and link to the repository on gitlab.igem.org */}
        <div className="row mt-4">
          <div className="col text-center">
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
