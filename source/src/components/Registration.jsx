import React, { useRef, useState } from 'react';
import PropTypes from 'prop-types';
import './Registration.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STATUS_MESSAGE = 'Interest details reviewed. No information has been sent.';

function validate({ name, email, property }) {
  const errors = {};
  const trimmedName = name.trim();
  if (trimmedName.length < 2 || trimmedName.length > 80) {
    errors.name = 'Enter a name between 2 and 80 characters.';
  }
  if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (!property) {
    errors.property = 'Choose a property.';
  }
  return errors;
}

export default function Registration({ properties, selectedId, onSelectedChange }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const refs = {
    name: useRef(null),
    email: useRef(null),
    property: useRef(null),
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const found = validate({ name, email, property: selectedId });
    setErrors(found);
    const firstInvalid = ['name', 'email', 'property'].find((key) => found[key]);
    if (firstInvalid) {
      setStatus('');
      refs[firstInvalid].current.focus();
      return;
    }
    setStatus(STATUS_MESSAGE);
  };

  const handleChange = (setter) => (event) => {
    setter(event.target.value);
    setStatus('');
  };

  return (
    <section id="register" className="registration" aria-labelledby="register-title">
      <div className="container">
        <div className="registration__panel">
          <h2 id="register-title" className="registration__title">Start your property search</h2>
          <p className="registration__copy">
            Choose a property and register your interest. No booking or payment is required.
          </p>
          <form className="registration__form" onSubmit={handleSubmit} noValidate>
            <div className="registration__fields">
              <div className="registration__field">
                <label className="registration__label" htmlFor="reg-name">
                  <span>Name</span>
                  <input
                    ref={refs.name}
                    id="reg-name"
                    type="text"
                    autoComplete="off"
                    value={name}
                    onChange={handleChange(setName)}
                    aria-required="true"
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? 'reg-name-error' : undefined}
                  />
                </label>
                {errors.name && (
                  <p id="reg-name-error" className="registration__error">{errors.name}</p>
                )}
              </div>
              <div className="registration__field">
                <label className="registration__label" htmlFor="reg-email">
                  <span>Email</span>
                  <input
                    ref={refs.email}
                    id="reg-email"
                    type="email"
                    autoComplete="off"
                    value={email}
                    onChange={handleChange(setEmail)}
                    aria-required="true"
                    aria-invalid={errors.email ? 'true' : 'false'}
                    aria-describedby={errors.email ? 'reg-email-error' : undefined}
                  />
                </label>
                {errors.email && (
                  <p id="reg-email-error" className="registration__error">{errors.email}</p>
                )}
              </div>
              <div className="registration__field">
                <label className="registration__label" htmlFor="reg-property">
                  <span>Property preference</span>
                  <select
                    ref={refs.property}
                    id="reg-property"
                    value={selectedId}
                    onChange={handleChange(onSelectedChange)}
                    aria-required="true"
                    aria-invalid={errors.property ? 'true' : 'false'}
                    aria-describedby={errors.property ? 'reg-property-error' : undefined}
                  >
                    <option value="">Select a property</option>
                    {properties.map((property) => (
                      <option key={property.id} value={property.id}>{property.title}</option>
                    ))}
                  </select>
                </label>
                {errors.property && (
                  <p id="reg-property-error" className="registration__error">{errors.property}</p>
                )}
              </div>
            </div>
            <button type="submit" className="button">Review interest</button>
          </form>
          <p className="registration__status" role="status" aria-live="polite">{status}</p>
        </div>
      </div>
    </section>
  );
}

Registration.propTypes = {
  properties: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
  })).isRequired,
  selectedId: PropTypes.string.isRequired,
  onSelectedChange: PropTypes.func.isRequired,
};
