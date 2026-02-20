import { Link } from 'react-router-dom';
import LanguageSelector from './LanguageSelector';
import './PikeswopHeader.css';

export default function PikeswopHeader() {

  return (
    <header className="pikeswop-header">
      <div className="header-inner">
        <a
          href="https://pikeswop.com"
          target="_blank"
          rel="noopener noreferrer"
          className="logo-link"
          aria-label="Pikeswop - Visit main site"
        >
          <span className="logo-text">Pikeswop</span>
        </a>
        <nav className="header-nav">
          <LanguageSelector />
        </nav>
      </div>
    </header>
  );
}
