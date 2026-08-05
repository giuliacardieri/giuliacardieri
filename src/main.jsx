import { render } from "preact";
import "./style.css";

import { Cards } from "./components/Cards/Cards.jsx";

import { Section } from "./components/Section/Section.jsx";

function App() {
  return (
    <>
      <Section title="Work Highlights" isPink>
        <Cards />
      </Section>
    </>
  );
}

render(<App />, document.querySelector("#app"));
