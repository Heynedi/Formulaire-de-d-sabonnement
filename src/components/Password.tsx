import {useState} from "react";
import { useNavigate } from "react-router-dom";

function Password() {
  const [labelText, setLabelText] = useState<string | null>(null);
  const [label2Text, setLabel2Text] = useState<string | null>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const validatePassword = (value: string) => {
    // reset second label by default
    setLabel2Text(null);
    if (username.trim() === "") {
      setLabelText("le nom d'utilisateur doit être existant...");
      return false;
    }
    if (value === "") {
      setLabelText("votre mot de passe doit être existant...");
      return false;
    }
    if (value.length < 10) {
      setLabelText(null);
      setLabel2Text("votre mot de passe doit contenir au moins 10 caractères...");
      return false;
    }
    if (!/[A-Z]/.test(value)) {
      setLabelText(null);
      setLabel2Text("votre mot de passe doit contenir au moins une majuscule...");
      return false;
    }
    if (!/[0-9]/.test(value)) {
      setLabelText(null);
      setLabel2Text("votre mot de passe doit contenir au moins un chiffre...");
      return false;
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(value)) {
      setLabelText(null);
      setLabel2Text("votre mot de passe doit contenir au moins un caractère spécial...");
      return false;
    }
    if (/(.)\1/.test(value)) {
      setLabelText(null);
      setLabel2Text("votre mot de passe ne doit pas contenir deux caractères identiques consécutifs...");
      return false;
    }
    if (!value.includes('julie') && !value.includes('Julie')) {
      setLabelText(null);
      setLabel2Text("votre mot de passe doit contenir le prénom de la fille de Gérard Depardieu (Julie) ...");
      return false;
    }
    if (/[aoyAOY]/.test(value)) {
      setLabelText(null);
      setLabel2Text("finalement, votre mot de passe ne peut pas contenir de voyelles, exepté pour 'i', 'e' et 'u' ...");
      return false;
    }
    if (value[4] !== '4') {
      setLabelText(null);
      setLabel2Text("votre mot de passe doit contenir la seconde décimal de pi comme 5ème caractère ...");
      return false;
    }
    if (value.length > 20) {
      setLabelText(null);
      setLabel2Text("votre mot de passe ne peut pas contenir plus de 20 caractères ...");
      return false;
    }
    if (!value.includes("mdp")) {
      setLabelText(null);
      setLabel2Text("votre mot de passe doit contenir l'expression 'mdp' ...");
      return false;
    }
    if (!/([A-Za-z])([A-Za-z])([A-Za-z])\2\1/.test(value)) {
      setLabelText(null);
      setLabel2Text("votre mot de passe doit contenir un palindrome de 5 lettres ...");
      return false;
    }

    // all checks passed
    setLabelText("Vous être authentifié(e) avec succès !\n");
    setLabel2Text("Vous avez le même mot de passe que Alain&Giselle4Ever et +9 autres utilisateurs, pensez à le changer pour votre sécurité !");
    return true;
  };

  
  return (
    <>
      <div className="flex flex-col items-left gap-4 mt-10 mr-30 ml-30 mb-10">
      <input
        type="text"
        className="p-0.5 bg-col flex w-full border-2 rounded"
        placeholder="nom d'utilisateur"
        value={username}
        onInput={e => setUsername((e.target as HTMLInputElement).value)}
      />
        <input
          type="text"
          className="p-0.5 bg-col flex w-full border-2 rounded"
          placeholder="mot de passe"
          value={password}
          onInput={e => {
            const value = (e.target as HTMLInputElement).value;
            setPassword(value);
            validatePassword(value);
          }}
        />
        <button
          className="p-0.5 bg-gray-300 border-2 rounded"
          onClick={() => {
            if (validatePassword(password)) {
              navigate('/page1');
            }
          }}
        >
          Valider
        </button>
        {labelText && <label className="" style={{whiteSpace: 'pre-line'}}>{labelText}</label>}
        {label2Text && <label className="text-red-600">{label2Text}</label>}
      </div>
    </>
  )
}

export default Password;
