import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PropertyList from './components/PropertyList';
import Registration from './components/Registration';
import Footer from './components/Footer';
import properties from './properties.json';

export default function App() {
  const [selectedId, setSelectedId] = useState('');

  return (
    <>
      <Header />
      <main>
        <Hero />
        <PropertyList properties={properties} onSelect={setSelectedId} />
        <Registration
          properties={properties}
          selectedId={selectedId}
          onSelectedChange={setSelectedId}
        />
      </main>
      <Footer />
    </>
  );
}
