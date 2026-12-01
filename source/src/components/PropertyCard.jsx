import React from 'react';
import PropTypes from 'prop-types';
import './PropertyCard.css';

export default function PropertyCard({ property, onSelect }) {
  const {
    id, title, city, details, description, image,
  } = property;

  return (
    <article className="property-card">
      <img
        className="property-card__image"
        src={image}
        alt={`Illustration of the ${title} residential concept in ${city}`}
        width="960"
        height="600"
        loading="lazy"
        decoding="async"
      />
      <div className="property-card__body">
        <h3 className="property-card__title">{title}</h3>
        <p className="property-card__city">{city}</p>
        <p className="property-card__details">{details}</p>
        <p className="property-card__description">{description}</p>
        <a
          className="property-card__cta"
          href="#register"
          onClick={() => onSelect(id)}
          aria-label={`Register interest in ${title}`}
        >
          Register interest
        </a>
      </div>
    </article>
  );
}

PropertyCard.propTypes = {
  property: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    city: PropTypes.string.isRequired,
    details: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
  }).isRequired,
  onSelect: PropTypes.func.isRequired,
};
