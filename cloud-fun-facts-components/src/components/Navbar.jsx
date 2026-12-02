import { Cloud, Bookmark, Menu } from 'lucide-react';
export default function Navbar({ savedCount, showSaved, onToggleSaved }) {
 return <header className="topbar"><a className="brand" href="#top"><span className="brand-mark"><Cloud size={21}/></span><span>cloud<span className="brand-accent">fun</span></span></a><nav className="nav-links"><a href="#generator">Fact generator</a><a href="#topics">Topics</a><a href="#about">About</a></nav><button className="saved-nav" onClick={onToggleSaved}><Bookmark size={16}/><span>{showSaved ? 'All facts' : 'Saved'}</span><b>{savedCount}</b></button><button className="mobile-menu" aria-label="Menu"><Menu size={20}/></button></header>;
}
