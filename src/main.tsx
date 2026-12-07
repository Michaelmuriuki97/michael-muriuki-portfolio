import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const googleFontsLink = document.getElementById('mm-google-fonts');
if (googleFontsLink instanceof HTMLLinkElement && googleFontsLink.media !== 'all') {
  if (googleFontsLink.sheet) {
    googleFontsLink.media = 'all';
  } else {
    googleFontsLink.addEventListener(
      'load',
      () => {
        googleFontsLink.media = 'all';
      },
      { once: true },
    );
  }
}

createRoot(document.getElementById('root')!).render(<App />);
