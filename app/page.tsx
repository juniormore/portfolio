import Roll from './components/Roll'
import SoundToggle from './components/SoundToggle'
import Strings from './components/Strings'
import Work from './components/Work'
import { EMAIL, LINKEDIN } from './lib/content'

function Name({ children }: { children: string }) {
  return (
    <span className="name-line">
      {[...children].map((letter, i) => <span key={i} data-letter="">{letter}</span>)}
    </span>
  )
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#work">Skip to my work</a>
      <Strings />
      <header className="top">
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#career">Career</a>
          <a href="#people">People</a>
          <a href="#contact">Contact</a>
        </nav>
        <SoundToggle />
      </header>

      <main>
        <section className="hero" data-scene>
          <h1 aria-label="Junior Moremong">
            <span aria-hidden="true"><Name>Junior</Name><Name>Moremong</Name></span>
          </h1>
          <div className="hero-foot">
            <p>I build secure systems, and lead the team that runs them. DevOps, cloud and cybersecurity, from Gaborone, Botswana.</p>
            <p className="hint">Draw across the strings.</p>
          </div>
        </section>

        <section className="work" id="work" data-scene>
          <div className="lede">
            <h2>Security analyst to team lead in five months</h2>
            <p>I joined Abaricom as an analyst in March 2026. By August I was leading the DevOps and cloud function I had built there. Before that I spent nearly two years writing secure software, so protection is part of how I build, not something added at the end.</p>
          </div>
          <Work />
        </section>

        <section className="career" id="career" data-scene>
          <h2>The career so far, as a piano roll</h2>
          <Roll />
        </section>

        <section className="people" id="people" data-scene>
          <h2>The work that happens with other people</h2>
          <ul>
            <li><p>I founded a Google developer community at the University of Botswana. It passed 100 active members in its first year.</p></li>
            <li><p>I was one of two Batswana on Team Africa at the first International Cybersecurity Challenge, in Athens.</p></li>
            <li><p>I chaired discussions on Botswana’s Cybersecurity Bill with more than 20 people from government, industry and academia. It is now law.</p></li>
          </ul>
        </section>

        <section className="contact" id="contact" data-scene>
          <h2><a href={`mailto:${EMAIL}`}>Say hello</a></h2>
          <div className="contact-foot">
            <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a><br /><a href={LINKEDIN} rel="noopener noreferrer" target="_blank">LinkedIn</a></p>
            <p>I also teach piano, which explains the strings.</p>
          </div>
        </section>
      </main>
    </>
  )
}
