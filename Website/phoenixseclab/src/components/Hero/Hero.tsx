import "./Hero.css";
import Phoenix from "../Phoenix/Phoenix";

function Hero() {
  return (
    <section className="hero">

      <div className="hero__left">

        <span className="hero__badge">
          🛡️ PhoenixSec Lab
        </span>

        <h1>
          Future <span>Cybersecurity Analyst</span>
        </h1>

        <p>
          Je conçois des infrastructures sécurisées,
          j'analyse les incidents
          et je développe mon laboratoire cyber.
        </p>

        <div className="hero__buttons">

          <button>
            Explorer le Lab
          </button>

          <button>
            Voir mes projets
          </button>

        </div>

      </div>

      <div className="hero__right">

        <Phoenix />

      </div>

    </section>
  );
}

export default Hero;