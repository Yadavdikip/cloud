import React, { useEffect, useMemo, useState } from 'react';
import { Cloud, Sparkles, Shuffle, Copy, Check, Bookmark, BookmarkCheck, ArrowUpRight, Github, Menu } from 'lucide-react';
import { categories } from './data/facts';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryFilter from './components/CategoryFilter';
import FactCard from './components/FactCard';
import Topics from './components/Topics';
import AboutStrip from './components/AboutStrip';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [facts, setFacts] = useState([]);
  const [apiLoading, setApiLoading] = useState(true);
  const [apiError, setApiError] = useState("");
  const [category, setCategory] = useState('All topics');
  const [currentFact, setCurrentFact] = useState(null);
  const [saved, setSaved] = useState([]);
  const [copied, setCopied] = useState(false);
  const [showSaved, setShowSaved] = useState(false);

  useEffect(() => {
    async function loadFacts() {
      try {
        setApiLoading(true);
        setApiError("");

        const response = await fetch("http://localhost:3001/facts");

        if (!response.ok) {
          throw new Error("Facts load nahi ho paaye");
        }

        const data = await response.json();

        setFacts(data);
        console.log("Facts loaded:", data);
      } catch (error) {
        console.error("API Error:", error);
        setApiError(error.message);
      } finally {
        setApiLoading(false);
      }
    }

    loadFacts();
  }, []);

  const filtered = useMemo(() => facts.filter(f => category === 'All topics' || f.category === category), [category, facts]);
  function generateFact() {
    const filteredFacts =
      showSaved
        ? saved
        : category === "All" || category === "All topics"
        ? facts
        : facts.filter((item) => item.category === category);

    if (filteredFacts.length === 0) {
      setApiError("Is category mein koi fact available nahi hai.");
      return;
    }

    setApiError("");
    const randomIndex = Math.floor(
      Math.random() * filteredFacts.length
    );

    setCurrentFact(filteredFacts[randomIndex]);
  }
  const toggleSave = () => {
    if (!currentFact) return;
    setSaved(prev => prev.some(f => f.id === currentFact.id) ? prev.filter(f => f.id !== currentFact.id) : [...prev, currentFact]);
  };
  const isSaved = currentFact && saved.some(f => f.id === currentFact.id);
  const copy = async () => {
    if (!currentFact) return;
    try { await navigator.clipboard.writeText(`${currentFact.fact}\n\n${currentFact.funny}`); setCopied(true); setTimeout(() => setCopied(false), 1800); }
    catch { alert('Clipboard permission was blocked by your browser.'); }
  };
  const chooseCategory = (c) => { setCategory(c); setShowSaved(false); setCurrentFact(null); setApiError(""); };
  return <div className="app-shell">
    <Navbar savedCount={saved.length} showSaved={showSaved} onToggleSaved={() => {setShowSaved(v => !v); setCurrentFact(null);}} />
    <main id="top"><Hero />
      <section className="generator-section" id="generator">
        <div className="section-heading"><div><div className="eyebrow">THE FUN FACT MACHINE</div><h2>What will you learn today?</h2></div><div className="section-count"><Sparkles size={15}/> {facts.length} bite-sized facts</div></div>
        <div className="generator-layout">
          <CategoryFilter category={category} showSaved={showSaved} onChoose={chooseCategory} />
          <FactCard current={currentFact} showSaved={showSaved} savedCount={saved.length} factsLength={facts.length} onGenerate={generateFact} onSave={toggleSave} isSaved={!!isSaved} onCopy={copy} copied={copied} apiLoading={apiLoading} apiError={apiError} />
        </div>
      </section>
      <Topics onChoose={chooseCategory} />
      <AboutStrip />
    </main>
    <Footer />
  </div>;
}
export default App;
