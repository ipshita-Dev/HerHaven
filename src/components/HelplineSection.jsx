import "../styles/Helpline.css";
import HelplineCard from "./HelplineCard";

function HelplineSection() {
  return (
    <section id="helplines" className="helpline-section">
      <h2>Emergency Helplines</h2>

      <div className="helpline-container">
        <HelplineCard
          service="Women Helpline"
          number="1091"
        />

        <HelplineCard
          service="Women's Distress Helpline"
          number="181"
        />

        <HelplineCard
          service="Emergency Response Support"
          number="112"
        />
      </div>
    </section>
  );
}

export default HelplineSection;