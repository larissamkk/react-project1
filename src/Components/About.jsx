const features = [
  { icon: "🪴", title: "Natural Materials", text: "Oak, linen, clay and stone. Pieces that age beautifully." },
  { icon: "🛋️", title: "Curated Furniture", text: "Every item is handpicked from small independent makers." },
  { icon: "✨", title: "Personal Design", text: "One-on-one planning to match your space and your style." },
];

function About() {
  return (
    <section className="about" id="about">
      <div className="section-head">
        <p className="eyebrow">About Us</p>
        <h2>Design that feels like home</h2>
        <p className="section-text">
          Maison Oak started as a tiny studio with one big idea: a home should
          be calm, warm and personal. We mix modern minimalism with cozy
          natural details to create spaces you never want to leave.
        </p>
      </div>

      <div className="cards">
        {features.map((f) => (
          <div className="card" key={f.title}>
            <span className="card-icon">{f.icon}</span>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default About;