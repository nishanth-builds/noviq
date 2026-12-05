import "./HeadphoneRide.css";

/** The big red-glow headphone that travels with the scroll (moved/scaled by the ScrollStory timeline). */
export default function HeadphoneRide() {
  return (
    <div className="ride">
      <div className="ride__bike">
        <div className="ride__glow" />
        <img className="ride__img" src={import.meta.env.BASE_URL + "img/violet.webp"} width="1000" height="747" alt="NOVIQ wireless headphones" />
      </div>
    </div>
  );
}
