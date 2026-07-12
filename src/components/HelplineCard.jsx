function HelplineCard(props) {
  return (
    <div className="helpline-card">
      <h3>{props.service}</h3>
      <p>{props.number}</p>
    </div>
  );
}

export default HelplineCard;