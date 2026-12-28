import { CDN_URL } from "../utils/constants";

const RestaurantCard = ({ resData }) => {
  const { name, cloudinaryImageId, cuisines, costForTwo, avgRating, sla } = resData.info;

  return (
    <article className="res-card">
      {cloudinaryImageId && (
        <img
          className="res-logo"
          src={CDN_URL + cloudinaryImageId}
          alt={name}
          loading="lazy"
        />
      )}
      <div className="res-title">
        <h2>{name}</h2>
        {avgRating > 0 && (
          <span className="res-rating" role="img" aria-label={`Rating: ${avgRating} out of 5`}>
            &#9733; {avgRating}
          </span>
        )}
      </div>
      <p>{cuisines?.join(", ")}</p>
      {sla?.slaString && <p>Delivery: {sla.slaString}</p>}
      <strong>{costForTwo}</strong>
    </article>
  );
};

export default RestaurantCard;
