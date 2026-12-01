import React from 'react';
import PropTypes from 'prop-types';
import PropertyCard from './PropertyCard';
import './PropertyList.css';

export default function PropertyList({ properties, onSelect }) {
  return (
    <section id="properties" className="properties" aria-labelledby="properties-title">
      <div className="container">
        <h2 id="properties-title" className="properties__title">Featured properties</h2>
        <p className="properties__intro">Explore three residential concepts.</p>
        <div className="properties__grid">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} onSelect={onSelect} />
          ))}
        </div>
      </div>
    </section>
  );
}

PropertyList.propTypes = {
  properties: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string.isRequired,
  })).isRequired,
  onSelect: PropTypes.func.isRequired,
};
