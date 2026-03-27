import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CodeTransformation from './components/CodeTransformation';
import Features from './components/Features';
import Footer from './components/Footer';

function App() {
  return (
    <div style={{ backgroundColor: 'var(--bg)', minHeight: '100vh', color: 'var(--text-1)' }}>
      <Header />
      <main>
        <Hero />
        <CodeTransformation />
        <Features />
      </main>
      <Footer />
    </div>
  );
}

export default App;