/*
 * import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import BootstrapNavbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { Link } from "react-router-dom";
import Pages from "../pages.ts";
import "./Navbar.css";

import { SearchBar } from './SearchBar.tsx';
import restartLogo from "../assets/trans.png";

export function Navbar() {
  const pages = Pages.map((item, pageIndex) => {
    if ("folder" in item && item.folder) {
      const folderItems = item.folder.map((subpage, subpageIndex) => {
        if (subpage.path) {
          return (
            <NavDropdown.Item
              key={`subpage-${pageIndex}-${subpageIndex}`}
              as={Link}
              to={subpage.path}
            >
              {subpage.name}
            </NavDropdown.Item>
          );
        }
      });
      return (
        <NavDropdown
          key={`page-${pageIndex}`}
          title={item.name}
          id={`page-${pageIndex}`}
        >
          {folderItems}
        </NavDropdown>
      );
    } else if ("path" in item && item.path) {
      const isHome = item.name === "Home"; // adjust match condition if needed

      return (
        <Nav.Link 
          key={`page-${pageIndex}`} 
          as={Link} to={item.path} 
          className={`d-flex align-items-center${isHome ? ' home-link' : ''}`}>
          {isHome ? (
            <img
              src={restartLogo}
              alt="Home"
              style={{ height: "50px" }} // adjust size to fit your navbar
            />
          ) : (
            item.name
          )}
        </Nav.Link>
      );
    }

  });

  return (
    <BootstrapNavbar expand="lg" className="custom-navbar" fixed="top">
      <Container fluid>

        //<BootstrapNavbar.Brand>
          //{import.meta.env.VITE_TEAM_NAME}
        //</BootstrapNavbar.Brand>


        <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">{pages}</Nav>
          <SearchBar />
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}
 */

import { useEffect, useRef, useState } from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import BootstrapNavbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { Link } from "react-router-dom";
import Pages from "../pages.ts";
import "./Navbar.css";

import { SearchBar } from "./SearchBar.tsx";
import restartLogo from "../assets/trans.png";
import { EcgProgress } from "./ProgressBar";

export function Navbar() {
  const [expanded, setExpanded] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  // Close the menu when clicking anywhere outside the navbar
  useEffect(() => {
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (expanded && navRef.current && !navRef.current.contains(e.target as Node)) {
        setExpanded(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
    };
  }, [expanded]);

  let homeLink: React.ReactNode = null;
  const pages: React.ReactNode[] = [];

  Pages.forEach((item, pageIndex) => {
    if ("folder" in item && item.folder) {
      const folderItems = item.folder.map((subpage, subpageIndex) => {
        if (subpage.path) {
          return (
            <NavDropdown.Item
              key={`subpage-${pageIndex}-${subpageIndex}`}
              as={Link}
              to={subpage.path}
            >
              {subpage.name}
            </NavDropdown.Item>
          );
        }
      });
      pages.push(
        <NavDropdown
          key={`page-${pageIndex}`}
          title={item.name}
          id={`page-${pageIndex}`}
        >
          {folderItems}
        </NavDropdown>
      );
    } else if ("path" in item && item.path) {
      const isHome = item.name === "Home";

      const link = (
        <Nav.Link
          key={`page-${pageIndex}`}
          as={Link}
          to={item.path}
          className={`d-flex align-items-center${isHome ? " home-link" : ""}`}
        >
          {isHome ? (
            <img src={restartLogo} alt="Home" style={{ height: "50px" }} />
          ) : (
            item.name
          )}
        </Nav.Link>
      );

      if (isHome) homeLink = link;
      else pages.push(link);
    }
  });

  return (
    <BootstrapNavbar
      ref={navRef}
      expand="lg"
      className="custom-navbar"
      fixed="top"
      expanded={expanded}
      onToggle={setExpanded}
      collapseOnSelect
    >
      <Container fluid>
        {/* Home stays on the bar at all sizes */}
        <Nav className="flex-row">{homeLink}</Nav>

        <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" className="ms-auto" />

        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">{pages}</Nav>
          <SearchBar />
        </BootstrapNavbar.Collapse>
      </Container>
      <EcgProgress />
    </BootstrapNavbar>
  );
}