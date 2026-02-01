
import React from 'react';
import Navbar from './components/layout/Navbar';
import Home from './components/weigde/Home';
import About from './components/weigde/About';
import Plants from './components/weigde/Plants';
import InquiryForm from './components/weigde/InquiryForm';
import Gallery from './components/weigde/Gallery';
import Contact from './components/weigde/Contact';
import Footer from './components/layout/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-zen-green selection:text-white">
      <Navbar />
      <main>
        <Home />
        <About />
        <Plants />
        <InquiryForm />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
