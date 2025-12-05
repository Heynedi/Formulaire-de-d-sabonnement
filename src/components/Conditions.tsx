import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Conditions() {
  const [pos, setPos] = useState({ x: typeof window !== 'undefined' ? window.innerWidth / 2 : 0, y: typeof window !== 'undefined' ? window.innerHeight / 2 : 0 });
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    const onTouch = (e: TouchEvent) => {
      if (e.touches && e.touches[0]) {
        setPos({ x: e.touches[0].clientX, y: e.touches[0].clientY });
      }
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onTouch, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onTouch as EventListener);
    };
  }, []);

  const maskStyle: React.CSSProperties = {
    position: 'fixed',
    inset: 0,
    pointerEvents: 'none',
    zIndex: 9999,
    background: 'rgba(0,0,0,0.95)',
    // create a circular hole around the cursor using mask (and -webkit-mask for Safari)
    WebkitMaskImage: `radial-gradient(circle 120px at ${pos.x}px ${pos.y}px, transparent 0, black 140px)`,
    maskImage: `radial-gradient(circle 120px at ${pos.x}px ${pos.y}px, transparent 0, black 140px)`,
  };

  return (
    <>
      {/* overlay that hides everything except a circular area around cursor */}
      <div style={maskStyle} />

      <h1 className='left text-4xl mt-10 mr-30 ml-30'>Rappel sur notre politique de confidentialité et nos conditions d'utilisation</h1>
      <div className='mt-10 mr-30 ml-30 text-justify'>
        <p>Depuis que vous accédez à nos service, vous acceptez l'intégralité des présentes conditions. Si vous ne les acceptez pas, c'est regrettable.
        Dans le cadre de votre inscription "Gold Special", nous collectons les informations suivantes : nom, prénom, adresse e-mail, numéro de téléphone, adresse postale, données de navigation, données de paiement, préférences d'investissement, historique des transactions, informations démographiques, données comportementales, pointure de chaussures, couleur préférée, nom du premier animal de compagnie, écart type entre le 1er et le 2nd chiffre de votre date de naissance, fréquence cardiaque au repos, et toute autre information que vous choisissez de fournir.
        Nous utilisons ces informations pour personnaliser votre expérience, améliorer nos services, vous envoyer des communications marketing ciblées, analyser les tendances d'investissement, prévenir la fraude, et pour toute autre finalité décrite dans notre politique de confidentialité.
        Nous partageons vos informations avec des tiers uniquement dans les cas qui nous sont profitable et peu importe votre consentement.
        <input
          type="checkbox"
          id="acceptConditions"
          name="acceptConditions"
          checked={accepted}
          onChange={e => { setAccepted(e.target.checked); setError(null); }}
        />
        <label htmlFor="acceptConditions"> J'ai lu et j'accepte les conditions d'utilisation et la politique de confidentialité même si je ne suis pas d'accord.</label>
        La garanti de nos service étant inéxistante, nous déclinons toute responsabilité en cas de perte financière, de dommage matériel, de préjudice moral, de troubles psychologiques, de crise existentielle, de perte de sens de la vie, ou de tout autre dommage direct ou indirect résultant de l'utilisation ou de l'incapacité à utiliser nos services.
        Une compensation financière pourra être envisagée dans le cas où un de nos services fonctionnerait parfaitement et vous rapporterait de l'argent, mais nous ne garantissons pas ce scénario.
        Il serait même irresponsable de votre part de souscrire à l'un de nos services dans cette optique.
        Le rendement de notre société dépend de votre capacité à accepter ces conditions sans les lire ni les comprendre.
        Nous nous dédouannons de toute résponsabilité en cas de difficultés rencontrées lors de la lecture de ce présent document et de la validation de votre consentement.
        </p>
        <div className="mt-4">
          <button
            className="p-0.5 bg-gray-300 border-2 rounded"
            onClick={() => {
              if (accepted) {
                setError(null);
                navigate('/page2');
              } else {
                setError("Vous devez accepter les conditions pour continuer.");
              }
            }}
          >
            Valider et continuer
          </button>
          {error && <div className="text-red-600 mt-2">{error}</div>}
        </div>
      </div>
    </>
  )
}

export default Conditions;