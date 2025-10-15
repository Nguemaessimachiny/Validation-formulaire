// L fonction ajouterPays
function ajouterPays() {
    const valeurInput = document
      .querySelector("#C5")
      .value.trim()
      .toLowerCase();
    const Lespays = document.querySelectorAll("#lepays option");
    let erreurPays = document.querySelector("#T5");
    erreurPays.classList.add("erreur");

    if (!valeurInput) {
      erreurPays.textContent = "Veuillez saisir le nom de votre pays";
      return;
    }

    // Vérifions si le pays existe déjà
    for (let pays of Lespays) {
      if (pays.textContent.toLowerCase() === valeurInput) {
        // Message d'erreur pour signaler qu'un pays existe déjà
        erreurPays.textContent = "Ce pays existe déjà";
        return;
      }
    }

    // Si le pays n'existe pas, on l'ajoute
    const nouvelleOption = document.createElement("option");
    nouvelleOption.textContent =
      valeurInput.charAt(0).toUpperCase() + valeurInput.slice(1);
    document.querySelector("#lepays").appendChild(nouvelleOption);

    // On vide le champ de saisie
    document.querySelector("#C5").value = "";
    document.querySelector("#T5").textContent = "";
  }

  // Fonction pour vérifier le nom
  function verifierNom() {
    const nom = document.querySelector("#C1").value.trim();
    const champNom = document.querySelector(".C1");
    const erreurNom = document.querySelector("#T2");

    if (!nom) {
      erreurNom.textContent = "Veuillez saisir votre nom";
      erreurNom.classList.add("erreur");
      champNom.classList.add("erreur");
      return "";
    }

    if (nom.length < 8 || nom.length > 20) {
      erreurNom.textContent = `Nom invalide, le nom doit etre entre 8 et 20 caractères.`;
      erreurNom.classList.add("erreur");
      champNom.classList.add("erreur");
      return "";
    } else {
      document.querySelector("#T2").textContent = "";
      champNom.classList.remove("erreur");
      return nom;
    }
  }

  // Fonction pour vérifier l'adresse
  function verifierAdresse() {
    const adresse = document.querySelector("#C2").value.trim();
    const champAdresse = document.querySelector(".C2");
    if (adresse.length < 20) {
      let erreurAdress = document.querySelector("#T3");
      erreurAdress.textContent = `Adresse invalide, l'adresse doit contenir 20 caractères minimum`;
      erreurAdress.classList.add("erreur");
      champAdresse.classList.add("erreur");
      return "";
    } else {
      document.querySelector("#T3").textContent = "";
      champAdresse.classList.remove("erreur");
      return adresse;
    }
  }

  // Fonction pour vérifier le code postal

  function verifierpostal() {
    const valeurPostal = Number(document.querySelector("#C3").value.trim());
    const localite = document.querySelector("#C4");
    const champPostal = document.querySelector(".C3");

    // const localite = document.querySelector("#C4");
    let erreurNoPostal = document.querySelector("#T4");

    if (!isNaN(valeurPostal)) {
      if (valeurPostal !== 3000 && valeurPostal !== 4000) {
        erreurNoPostal.textContent = `Erreur, il faut choisir seulement 3000 ou 4000`;
        erreurNoPostal.classList.add("erreur");
        champPostal.classList.add("erreur");
        localite.value = "";
      } else {
        erreurNoPostal.textContent = "";
        champPostal.classList.remove("erreur");
      }
    } else {
      erreurNoPostal.textContent = `Veuillez saisir un nombre`;
      erreurNoPostal.classList.add("erreur");
      champPostal.classList.add("erreur");
      localite.value = "";
    }

    if (valeurPostal === 3000) {
      let info = {
        valeur : 3000,
        ville : "Ville 1"
      }

      localite.value = info.ville
      return info
    }else if(valeurPostal === 4000){
      let info = {
        valeur : 4000,
        ville : "Ville 2"
      }
      localite.value = info.ville
      return info
    }
  }

  function VerifierFormulaire() {
    verifierNom();
    verifierAdresse();
    verifierpostal();
  }

  function AfficherAlert() {
    // Récupérons la liste des noms de civils
    const listeNomsCivils = [
      ...document.querySelectorAll("input[name='civilite']"),
    ];

    // Le nom civil coché
    let nomCivil;
    for (let civil of listeNomsCivils) {
      if (civil.checked) {
        nomCivil = civil.value;
      }
    }

    // Récupérons le nom de l'utilisateur
    let nomUtil = verifierNom();
    let Adresse = verifierAdresse();
    let numeroPostal = verifierpostal();

    if (!nomUtil || !Adresse || !numeroPostal) {
      alert("Veuillez convenablement remplir vos informations");
      return;
    }

    alert(
      `Bonjour ${nomCivil} ${nomUtil}
Votre adresse est ${Adresse}
Votre No Postal ${numeroPostal.valeur}
Votre localité ${numeroPostal.ville}
  `
    );
  }

  // Fonction enregistrer
  function Enregistrer(){

      const NomUser = verifierNom();
      const Adresse =  verifierAdresse()
      const NoPostal = verifierpostal() 
      const localite = verifierpostal()
      
     if(!NomUser || !Adresse || !NoPostal || !localite){
      return
     }else{
      localStorage.setItem("Nom", NomUser)
      localStorage.setItem("Adresse", Adresse)
      localStorage.setItem("NoPostal", NoPostal.valeur)
      localStorage.setItem("Localite", localite.ville)
     }
  }

  // Fonction récuérer
  function Recuperer(){
    const Nom = localStorage.getItem("Nom")
    const Adresse = localStorage.getItem("Adresse")
    const NoPostal = localStorage.getItem("NoPostal")
    const Localite = localStorage.getItem("Localite")

    if(!Nom || !Adresse || !NoPostal || !Localite){
      alert("Pas de données enrégistrées")
    }
    if(Nom){
      document.querySelector("#C1").value = Nom
      document.querySelector("#C2").value = Adresse
      document.querySelector("#C3").value = NoPostal
      document.querySelector("#C4").value = Localite
    }
  }