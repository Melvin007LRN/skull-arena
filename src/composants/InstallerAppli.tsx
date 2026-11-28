// Encart « Installer l'appli » : bouton sur Android, instructions sur iPhone, rien si déjà installée.
import { useState } from 'react';
import { useInstallation } from '../lib/installation.ts';

export function InstallerAppli({ compact = false }: { compact?: boolean }) {
  const { etat, installer } = useInstallation();
  const [aide, setAide] = useState(false);
  const [masque, setMasque] = useState(() => { try { return compact && localStorage.getItem('skull-install-masque') === '1'; } catch { return false; } });

  if (etat === 'installee' || etat === 'indisponible' || masque) return null;
  const masquer = () => { try { localStorage.setItem('skull-install-masque', '1'); } catch { /* rien */ } setMasque(true); };

  return (
    <div className="installer-appli">
      <img src="/icones/icone-192.png" alt="" />
      <div className="installer-texte">
        <strong>Installe Skull Arena</strong>
        <small>{etat === 'ordinateur' ? 'Une icône sur ton bureau, le jeu dans sa propre fenêtre.' : 'Une icône sur ton écran d’accueil, le jeu en plein écran.'}</small>
        {aide && etat === 'iphone' && (
          <ol>
            <li>Touche le bouton <strong>Partager</strong> <span aria-hidden="true">⬆️</span> en bas de Safari</li>
            <li>Choisis <strong>« Sur l’écran d’accueil »</strong></li>
            <li>Touche <strong>Ajouter</strong></li>
          </ol>
        )}
        {aide && etat === 'android' && (
          <ol>
            <li>Ouvre le jeu dans <strong>Chrome</strong></li>
            <li>Touche le menu <strong>⋮</strong> en haut à droite</li>
            <li>Choisis <strong>« Installer l’application »</strong> (ou « Ajouter à l’écran d’accueil »)</li>
          </ol>
        )}
        {aide && etat === 'ordinateur' && (
          <ol>
            <li>Ouvre le jeu dans <strong>Chrome</strong> ou <strong>Edge</strong></li>
            <li>Clique sur l’icône <strong>Installer</strong> <span aria-hidden="true">⊕</span> au bout de la barre d’adresse (ou menu <strong>⋮</strong> › « Installer Skull Arena »)</li>
            <li>Le jeu s’ouvre dans sa fenêtre, avec une icône sur le bureau et dans le menu Démarrer</li>
          </ol>
        )}
      </div>
      <div className="installer-boutons">
        {etat === 'pret'
          ? <button type="button" className="bouton-or petit" onClick={installer}>Installer</button>
          : <button type="button" className="bouton-or petit" onClick={() => setAide((a) => !a)}>{aide ? 'OK' : 'Comment ?'}</button>}
        {compact && <button type="button" className="lien" onClick={masquer}>Plus tard</button>}
      </div>
    </div>
  );
}
