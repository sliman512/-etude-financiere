// Récupération des éléments du DOM - Acquisition
const surfaceInput = document.getElementById('surface');
const prixM2Input = document.getElementById('prixM2');
const coutTerrainElement = document.getElementById('coutTerrain');
const fraisEnregistrementElement = document.getElementById('fraisEnregistrement');
const conservationfonciereElement = document.getElementById('conservationFonciere');
const honorairesNotairesElement = document.getElementById('honorairesNotaires');
const totalAcquisitionElement = document.getElementById('totalAcquisition');

// Récupération des éléments du DOM - Étude
const surfaceEtudeInput = document.getElementById('surfaceEtude');
const prixM2EtudeInput = document.getElementById('prixM2Etude');
const coutEtudeElement = document.getElementById('coutEtude');
const inputFraisEtudesInput = document.getElementById('inputFraisEtudes');
const fraisEtudesElement = document.getElementById('fraisEtudes');
const totalEtudeElement = document.getElementById('totalEtude');

// Récupération des éléments du DOM - Droits fonciers
const surfaceTNBInput = document.getElementById('surfaceTNB');
const prixM2TNBInput = document.getElementById('prixM2TNB');
const coutTNBElement = document.getElementById('coutTNB');
const surfaceCommuneInput = document.getElementById('surfaceCommune');
const prixM2CommuneInput = document.getElementById('prixM2Commune');
const coutCommuneElement = document.getElementById('coutCommune');
const surfaceProtectionCivilInput = document.getElementById('surfaceProtectionCivil');
const prixM2ProtectionCivilInput = document.getElementById('prixM2ProtectionCivil');
const coutProtectionCivilElement = document.getElementById('coutProtectionCivil');
const surfaceAgenceUrbaineInput = document.getElementById('surfaceAgenceUrbaine');
const prixM2AgenceUrbaineInput = document.getElementById('prixM2AgenceUrbaine');
const coutAgenceUrbaineElement = document.getElementById('coutAgenceUrbaine');
const surfaceSRMEauInput = document.getElementById('surfaceSRMEau');
const prixM2SRMEauInput = document.getElementById('prixM2SRMEau');
const coutSRMEauElement = document.getElementById('coutSRMEau');
const surfaceSRMElecInput = document.getElementById('surfaceSRMElec');
const prixM2SRMElecInput = document.getElementById('prixM2SRMElec');
const coutSRMElecElement = document.getElementById('coutSRMElec');
const inputFraisEclatementInput = document.getElementById('inputFraisEclatement');
const fraisEclatementElement = document.getElementById('fraisEclatement');
const miseAJourElement = document.getElementById('miseAJour');
const eclatementElement = document.getElementById('eclatement');
const totalDroitsElement = document.getElementById('totalDroits');

// Récupération des éléments du DOM - Commercialisation
const surfaceCommercialisationInput = document.getElementById('surfaceCommercialisation');
const prixM2CommercialisationInput = document.getElementById('prixM2Commercialisation');
const coutCommercialisationElement = document.getElementById('coutCommercialisation');
const inputFraisCommercialisationInput = document.getElementById('inputFraisCommercialisation');
const fraisCommercialisationElement = document.getElementById('fraisCommercialisation');
const totalCommercialisationSectionElement = document.getElementById('totalCommercialisationSection');

// Récupération des éléments du DOM - Travaux
const surfaceAmenagementInput = document.getElementById('surfaceAmenagement');
const prixM2AmenagementInput = document.getElementById('prixM2Amenagement');
const coutAmenagementElement = document.getElementById('coutAmenagement');
const surfaceReseauxInput = document.getElementById('surfaceReseaux');
const prixM2ReseauxInput = document.getElementById('prixM2Reseaux');
const coutReseauxElement = document.getElementById('coutReseaux');
const totalTravauxElement = document.getElementById('totalTravaux');

// Coût global
const coutGlobalElement = document.getElementById('coutGlobal');

// Récupération des éléments du DOM - Revenus
const surfaceCommercesHC2Input = document.getElementById('surfaceCommercesHC2');
const prixM2CommercesHC2Input = document.getElementById('prixM2CommercesHC2');
const coutCommercesHC2Element = document.getElementById('coutCommercesHC2');
const surfaceHabitationHE2Input = document.getElementById('surfaceHabitationHE2');
const prixM2HabitationHE2Input = document.getElementById('prixM2HabitationHE2');
const coutHabitationHE2Element = document.getElementById('coutHabitationHE2');
const surfaceEQUIInput = document.getElementById('surfaceEQUI');
const prixM2EQUIInput = document.getElementById('prixM2EQUI');
const coutEQUIElement = document.getElementById('coutEQUI');
const totalCommercialisationRevenusElement = document.getElementById('totalCommercialisationRevenus');
const totalCommercialisationRevenusGlobalElement = document.getElementById('totalCommercialisationRevenusGlobal');

// Récupération des éléments du DOM - Rentabilité
const beneficeBrutElement = document.getElementById('beneficeBrut');
const impotsElement = document.getElementById('impots');
const beneficeNetElement = document.getElementById('beneficeNet');
const tauxRentabiliteElement = document.getElementById('tauxRentabilite');

// Variables globales pour stocker les totaux
let globalTotalAcquisition = 0;
let globalTotalEtude = 0;
let globalTotalDroits = 0;
let globalTotalCommercialisation = 0;
let globalTotalTravaux = 0;
let globalTotalRevenus = 0;
let currentProjectId = null; // ID du projet actuellement chargé

const resetBtn = document.getElementById('resetBtn');
const printBtn = document.getElementById('printBtn');
const saveBtn = document.getElementById('saveBtn');
const loadBtn = document.getElementById('loadBtn');
const listBtn = document.getElementById('listBtn');

// Fonction pour formater les nombres avec séparateurs de milliers
function formatNumber(number) {
    return new Intl.NumberFormat('fr-MA', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(number);
}

// Fonction de calcul - Acquisition du terrain
function calculerAcquisition() {
    // Récupération des valeurs
    const surface = parseFloat(surfaceInput.value) || 0;
    const prixM2 = parseFloat(prixM2Input.value) || 0;

    // Calcul du coût du terrain
    const coutTerrain = surface * prixM2;

    // Calcul des frais d'enregistrement (5% du coût du terrain)
    const fraisEnregistrement = coutTerrain * 0.05;

    // Calcul de la conservation foncière (1.5% du coût du terrain)
    const conservationFonciere = coutTerrain * 0.015;

    // Calcul des honoraires de notaires (1% du coût du terrain)
    const honorairesNotaires = coutTerrain * 0.01;

    // Calcul du total
    const totalAcquisition = coutTerrain + fraisEnregistrement + conservationFonciere + honorairesNotaires;

    // Affichage des résultats
    coutTerrainElement.textContent = formatNumber(coutTerrain);
    fraisEnregistrementElement.textContent = formatNumber(fraisEnregistrement);
    conservationfonciereElement.textContent = formatNumber(conservationFonciere);
    honorairesNotairesElement.textContent = formatNumber(honorairesNotaires);
    totalAcquisitionElement.textContent = formatNumber(totalAcquisition);
    
    globalTotalAcquisition = totalAcquisition;
    return totalAcquisition;
}

// Fonction de calcul - Étude du projet
function calculerEtude() {
    // Récupération des valeurs
    const surfaceEtude = parseFloat(surfaceEtudeInput.value) || 0;
    const prixM2Etude = parseFloat(prixM2EtudeInput.value) || 0;
    const inputFraisEtudes = parseFloat(inputFraisEtudesInput.value);

    // Calcul du coût de l'étude
    const coutEtude = surfaceEtude * prixM2Etude;

    // Calcul des frais des études
    // Si un montant manuel est entré, on l'utilise, sinon on calcule 5.5% du coût global
    let fraisEtudes;
    if (inputFraisEtudes && inputFraisEtudes > 0) {
        fraisEtudes = inputFraisEtudes;
    } else {
        // Calculer 5.5% du coût global d'investissement
        const coutGlobalSansEtude = globalTotalAcquisition + coutEtude + globalTotalDroits + globalTotalCommercialisation + globalTotalTravaux;
        fraisEtudes = coutGlobalSansEtude * 0.055;
    }

    // Calcul du total
    const totalEtude = coutEtude + fraisEtudes;

    // Affichage des résultats
    coutEtudeElement.textContent = formatNumber(coutEtude);
    fraisEtudesElement.textContent = formatNumber(fraisEtudes);
    totalEtudeElement.textContent = formatNumber(totalEtude);
    
    globalTotalEtude = totalEtude;
    return totalEtude;
}

// Fonction de calcul - Droits fonciers et divers
function calculerDroits() {
    // Récupération des valeurs
    const surfaceTNB = parseFloat(surfaceTNBInput.value) || 0;
    const prixM2TNB = parseFloat(prixM2TNBInput.value) || 0;
    const surfaceCommune = parseFloat(surfaceCommuneInput.value) || 0;
    const prixM2Commune = parseFloat(prixM2CommuneInput.value) || 0;
    const surfaceProtectionCivil = parseFloat(surfaceProtectionCivilInput.value) || 0;
    const prixM2ProtectionCivil = parseFloat(prixM2ProtectionCivilInput.value) || 0;
    const surfaceAgenceUrbaine = parseFloat(surfaceAgenceUrbaineInput.value) || 0;
    const prixM2AgenceUrbaine = parseFloat(prixM2AgenceUrbaineInput.value) || 0;
    const surfaceSRMEau = parseFloat(surfaceSRMEauInput.value) || 0;
    const prixM2SRMEau = parseFloat(prixM2SRMEauInput.value) || 0;
    const surfaceSRMElec = parseFloat(surfaceSRMElecInput.value) || 0;
    const prixM2SRMElec = parseFloat(prixM2SRMElecInput.value) || 0;
    const inputFraisEclatement = parseFloat(inputFraisEclatementInput.value) || 0;

    // Calculs
    const coutTNB = surfaceTNB * prixM2TNB;
    const coutCommune = surfaceCommune * prixM2Commune;
    const coutProtectionCivil = surfaceProtectionCivil * prixM2ProtectionCivil;
    const coutAgenceUrbaine = surfaceAgenceUrbaine * prixM2AgenceUrbaine;
    const coutSRMEau = surfaceSRMEau * prixM2SRMEau;
    const coutSRMElec = surfaceSRMElec * prixM2SRMElec;
    
    // Sous-total pour les frais d'éclatement
    const sousTotalDroits = coutTNB + coutCommune + coutProtectionCivil + coutAgenceUrbaine + coutSRMEau + coutSRMElec;
    
    // Calcul frais éclatement (1% + 1.5%)
    const miseAJour = sousTotalDroits * 0.01;
    const eclatement = sousTotalDroits * 0.015;
    const fraisEclatementTotal = inputFraisEclatement;

    // Calcul du total
    const totalDroits = sousTotalDroits + fraisEclatementTotal;

    // Affichage des résultats
    coutTNBElement.textContent = formatNumber(coutTNB);
    coutCommuneElement.textContent = formatNumber(coutCommune);
    coutProtectionCivilElement.textContent = formatNumber(coutProtectionCivil);
    coutAgenceUrbaineElement.textContent = formatNumber(coutAgenceUrbaine);
    coutSRMEauElement.textContent = formatNumber(coutSRMEau);
    coutSRMElecElement.textContent = formatNumber(coutSRMElec);
    fraisEclatementElement.textContent = formatNumber(fraisEclatementTotal);
    miseAJourElement.textContent = formatNumber(miseAJour);
    eclatementElement.textContent = formatNumber(eclatement);
    totalDroitsElement.textContent = formatNumber(totalDroits);
    
    globalTotalDroits = totalDroits;
    return totalDroits;
}

// Fonction de calcul - Commercialisation
function calculerCommercialisation() {
    const surfaceCommercialisation = parseFloat(surfaceCommercialisationInput.value) || 0;
    const prixM2Commercialisation = parseFloat(prixM2CommercialisationInput.value) || 0;
    const inputFraisCommercialisation = parseFloat(inputFraisCommercialisationInput.value);
    
    const coutCommercialisation = surfaceCommercialisation * prixM2Commercialisation;
    
    // Si un montant manuel est entré, on l'utilise, sinon on calcule 5%
    let fraisCommercialisation;
    if (inputFraisCommercialisation && inputFraisCommercialisation > 0) {
        fraisCommercialisation = inputFraisCommercialisation;
    } else {
        fraisCommercialisation = coutCommercialisation * 0.05;
    }
    
    const totalCommercialisationSection = coutCommercialisation + fraisCommercialisation;
    
    coutCommercialisationElement.textContent = formatNumber(coutCommercialisation);
    fraisCommercialisationElement.textContent = formatNumber(fraisCommercialisation);
    totalCommercialisationSectionElement.textContent = formatNumber(totalCommercialisationSection);
    
    globalTotalCommercialisation = totalCommercialisationSection;
    return totalCommercialisationSection;
}

// Fonction de calcul - Travaux
function calculerTravaux() {
    const surfaceAmenagement = parseFloat(surfaceAmenagementInput.value) || 0;
    const prixM2Amenagement = parseFloat(prixM2AmenagementInput.value) || 0;
    const surfaceReseaux = parseFloat(surfaceReseauxInput.value) || 0;
    const prixM2Reseaux = parseFloat(prixM2ReseauxInput.value) || 0;
    
    const coutAmenagement = surfaceAmenagement * prixM2Amenagement;
    const coutReseaux = surfaceReseaux * prixM2Reseaux;
    const totalTravaux = coutAmenagement + coutReseaux;
    
    coutAmenagementElement.textContent = formatNumber(coutAmenagement);
    coutReseauxElement.textContent = formatNumber(coutReseaux);
    totalTravauxElement.textContent = formatNumber(totalTravaux);
    
    globalTotalTravaux = totalTravaux;
    return totalTravaux;
}

// Fonction de calcul - Revenus
function calculerRevenus() {
    const surfaceCommercesHC2 = parseFloat(surfaceCommercesHC2Input.value) || 0;
    const prixM2CommercesHC2 = parseFloat(prixM2CommercesHC2Input.value) || 0;
    const surfaceHabitationHE2 = parseFloat(surfaceHabitationHE2Input.value) || 0;
    const prixM2HabitationHE2 = parseFloat(prixM2HabitationHE2Input.value) || 0;
    const surfaceEQUI = parseFloat(surfaceEQUIInput.value) || 0;
    const prixM2EQUI = parseFloat(prixM2EQUIInput.value) || 0;
    
    const coutCommercesHC2 = surfaceCommercesHC2 * prixM2CommercesHC2;
    const coutHabitationHE2 = surfaceHabitationHE2 * prixM2HabitationHE2;
    const coutEQUI = surfaceEQUI * prixM2EQUI;
    const totalCommercialisationRevenus = coutCommercesHC2 + coutHabitationHE2 + coutEQUI;
    
    coutCommercesHC2Element.textContent = formatNumber(coutCommercesHC2);
    coutHabitationHE2Element.textContent = formatNumber(coutHabitationHE2);
    coutEQUIElement.textContent = formatNumber(coutEQUI);
    
    // Mettre à jour la variable globale AVANT l'affichage
    globalTotalRevenus = totalCommercialisationRevenus;
    
    // Afficher dans le tableau détaillé
    totalCommercialisationRevenusElement.textContent = formatNumber(totalCommercialisationRevenus);
    
    // Afficher dans la section globale
    totalCommercialisationRevenusGlobalElement.textContent = formatNumber(totalCommercialisationRevenus) + ' DHS';
    
    return totalCommercialisationRevenus;
}

// Fonction de calcul - Rentabilité
function calculerRentabilite() {
    // Utiliser les variables globales au lieu de parser le texte
    const totalAcquisition = globalTotalAcquisition;
    const totalEtude = globalTotalEtude;
    const totalDroits = globalTotalDroits;
    const totalCommercialisationSection = globalTotalCommercialisation;
    const totalTravaux = globalTotalTravaux;
    const totalRevenus = globalTotalRevenus;
    
    // Coût global
    const coutGlobal = totalAcquisition + totalEtude + totalDroits + totalCommercialisationSection + totalTravaux;
    coutGlobalElement.textContent = formatNumber(coutGlobal) + ' DHS';
    
    // Bénéfice brut = Revenus - Coût global
    const beneficeBrut = totalRevenus - coutGlobal;
    
    // Impôts (20% du bénéfice brut)
    const impots = beneficeBrut > 0 ? beneficeBrut * 0.20 : 0;
    
    // Bénéfice net
    const beneficeNet = beneficeBrut - impots;
    
    // Taux de rentabilité net (bénéfice net / coût global * 100)
    const tauxRentabilite = coutGlobal > 0 ? (beneficeNet / coutGlobal) * 100 : 0;
    
    // Affichage
    beneficeBrutElement.textContent = formatNumber(beneficeBrut);
    impotsElement.textContent = formatNumber(impots);
    beneficeNetElement.textContent = formatNumber(beneficeNet);
    tauxRentabiliteElement.textContent = tauxRentabilite.toFixed(2) + '%';
}

// Fonction globale de calcul
function calculer() {
    calculerAcquisition();
    calculerEtude();
    calculerDroits();
    calculerCommercialisation();
    calculerTravaux();
    calculerRevenus();
    calculerRentabilite();
}

// Écouteurs d'événements pour les champs de saisie - Acquisition
surfaceInput.addEventListener('input', calculer);
prixM2Input.addEventListener('input', calculer);

// Écouteurs d'événements pour les champs de saisie - Étude
surfaceEtudeInput.addEventListener('input', calculer);
prixM2EtudeInput.addEventListener('input', calculer);
inputFraisEtudesInput.addEventListener('input', calculer);

// Écouteurs d'événements pour les champs de saisie - Droits fonciers
surfaceTNBInput.addEventListener('input', calculer);
prixM2TNBInput.addEventListener('input', calculer);
surfaceCommuneInput.addEventListener('input', calculer);
prixM2CommuneInput.addEventListener('input', calculer);
surfaceProtectionCivilInput.addEventListener('input', calculer);
prixM2ProtectionCivilInput.addEventListener('input', calculer);
surfaceAgenceUrbaineInput.addEventListener('input', calculer);
prixM2AgenceUrbaineInput.addEventListener('input', calculer);
surfaceSRMEauInput.addEventListener('input', calculer);
prixM2SRMEauInput.addEventListener('input', calculer);
surfaceSRMElecInput.addEventListener('input', calculer);
prixM2SRMElecInput.addEventListener('input', calculer);
inputFraisEclatementInput.addEventListener('input', calculer);

// Écouteurs d'événements pour les champs de saisie - Commercialisation
surfaceCommercialisationInput.addEventListener('input', calculer);
prixM2CommercialisationInput.addEventListener('input', calculer);
inputFraisCommercialisationInput.addEventListener('input', calculer);

// Écouteurs d'événements pour les champs de saisie - Travaux
surfaceAmenagementInput.addEventListener('input', calculer);
prixM2AmenagementInput.addEventListener('input', calculer);
surfaceReseauxInput.addEventListener('input', calculer);
prixM2ReseauxInput.addEventListener('input', calculer);

// Écouteurs d'événements pour les champs de saisie - Revenus
surfaceCommercesHC2Input.addEventListener('input', calculer);
prixM2CommercesHC2Input.addEventListener('input', calculer);
surfaceHabitationHE2Input.addEventListener('input', calculer);
prixM2HabitationHE2Input.addEventListener('input', calculer);
surfaceEQUIInput.addEventListener('input', calculer);
prixM2EQUIInput.addEventListener('input', calculer);

// Fonction de réinitialisation
resetBtn.addEventListener('click', function() {
    // Réinitialiser les informations du projet
    document.getElementById('propriete').value = '';
    document.getElementById('tf').value = '';
    document.getElementById('lotissement').value = '';
    
    // Réinitialiser les champs de calcul - Acquisition
    surfaceInput.value = '';
    prixM2Input.value = '';
    
    // Réinitialiser les champs de calcul - Étude
    surfaceEtudeInput.value = '';
    prixM2EtudeInput.value = '';
    inputFraisEtudesInput.value = '';
    
    // Réinitialiser les champs de calcul - Droits fonciers
    surfaceTNBInput.value = '';
    prixM2TNBInput.value = '';
    surfaceCommuneInput.value = '';
    prixM2CommuneInput.value = '';
    surfaceProtectionCivilInput.value = '';
    prixM2ProtectionCivilInput.value = '';
    surfaceAgenceUrbaineInput.value = '';
    prixM2AgenceUrbaineInput.value = '';
    surfaceSRMEauInput.value = '';
    prixM2SRMEauInput.value = '';
    surfaceSRMElecInput.value = '';
    prixM2SRMElecInput.value = '';
    inputFraisEclatementInput.value = '';
    
    // Réinitialiser les champs de calcul - Commercialisation
    surfaceCommercialisationInput.value = '';
    prixM2CommercialisationInput.value = '';
    inputFraisCommercialisationInput.value = '';
    
    // Réinitialiser les champs de calcul - Travaux
    surfaceAmenagementInput.value = '';
    prixM2AmenagementInput.value = '';
    surfaceReseauxInput.value = '';
    prixM2ReseauxInput.value = '';
    
    // Réinitialiser les champs de calcul - Revenus
    surfaceCommercesHC2Input.value = '';
    prixM2CommercesHC2Input.value = '';
    surfaceHabitationHE2Input.value = '';
    prixM2HabitationHE2Input.value = '';
    surfaceEQUIInput.value = '';
    prixM2EQUIInput.value = '';
    
    // Réinitialiser l'ID du projet actuel
    currentProjectId = null;
    
    // Réinitialiser les résultats
    calculer();
});

// Fonction d'impression
printBtn.addEventListener('click', function() {
    // Modifier le titre de la page temporairement pour l'impression
    const originalTitle = document.title;
    document.title = 'S.AIT CHATTOU';
    
    // Lancer l'impression
    window.print();
    
    // Restaurer le titre original après l'impression
    setTimeout(() => {
        document.title = originalTitle;
    }, 100);
});

// Calcul initial au chargement de la page
calculer();

// ==================== GESTION DES PROJETS ====================

// Fonction pour obtenir tous les projets sauvegardés
function getAllProjects() {
    const projects = localStorage.getItem('projects');
    return projects ? JSON.parse(projects) : [];
}

// Fonction pour sauvegarder tous les projets
function saveAllProjects(projects) {
    localStorage.setItem('projects', JSON.stringify(projects));
}

// Fonction pour collecter toutes les données du formulaire
function collectFormData() {
    return {
        // Informations du projet
        propriete: document.getElementById('propriete').value,
        tf: document.getElementById('tf').value,
        lotissement: document.getElementById('lotissement').value,
        
        // Acquisition
        surface: surfaceInput.value,
        prixM2: prixM2Input.value,
        
        // Étude
        surfaceEtude: surfaceEtudeInput.value,
        prixM2Etude: prixM2EtudeInput.value,
        inputFraisEtudes: inputFraisEtudesInput.value,
        
        // Droits fonciers
        surfaceTNB: surfaceTNBInput.value,
        prixM2TNB: prixM2TNBInput.value,
        surfaceCommune: surfaceCommuneInput.value,
        prixM2Commune: prixM2CommuneInput.value,
        surfaceProtectionCivil: surfaceProtectionCivilInput.value,
        prixM2ProtectionCivil: prixM2ProtectionCivilInput.value,
        surfaceAgenceUrbaine: surfaceAgenceUrbaineInput.value,
        prixM2AgenceUrbaine: prixM2AgenceUrbaineInput.value,
        surfaceSRMEau: surfaceSRMEauInput.value,
        prixM2SRMEau: prixM2SRMEauInput.value,
        surfaceSRMElec: surfaceSRMElecInput.value,
        prixM2SRMElec: prixM2SRMElecInput.value,
        inputFraisEclatement: inputFraisEclatementInput.value,
        
        // Commercialisation
        surfaceCommercialisation: surfaceCommercialisationInput.value,
        prixM2Commercialisation: prixM2CommercialisationInput.value,
        inputFraisCommercialisation: inputFraisCommercialisationInput.value,
        
        // Travaux
        surfaceAmenagement: surfaceAmenagementInput.value,
        prixM2Amenagement: prixM2AmenagementInput.value,
        surfaceReseaux: surfaceReseauxInput.value,
        prixM2Reseaux: prixM2ReseauxInput.value,
        
        // Revenus
        surfaceCommercesHC2: surfaceCommercesHC2Input.value,
        prixM2CommercesHC2: prixM2CommercesHC2Input.value,
        surfaceHabitationHE2: surfaceHabitationHE2Input.value,
        prixM2HabitationHE2: prixM2HabitationHE2Input.value,
        surfaceEQUI: surfaceEQUIInput.value,
        prixM2EQUI: prixM2EQUIInput.value
    };
}

// Fonction pour charger les données dans le formulaire
function loadFormData(data) {
    // Informations du projet
    document.getElementById('propriete').value = data.propriete || '';
    document.getElementById('tf').value = data.tf || '';
    document.getElementById('lotissement').value = data.lotissement || '';
    
    // Acquisition
    surfaceInput.value = data.surface || '';
    prixM2Input.value = data.prixM2 || '';
    
    // Étude
    surfaceEtudeInput.value = data.surfaceEtude || '';
    prixM2EtudeInput.value = data.prixM2Etude || '';
    inputFraisEtudesInput.value = data.inputFraisEtudes || '';
    
    // Droits fonciers
    surfaceTNBInput.value = data.surfaceTNB || '';
    prixM2TNBInput.value = data.prixM2TNB || '';
    surfaceCommuneInput.value = data.surfaceCommune || '';
    prixM2CommuneInput.value = data.prixM2Commune || '';
    surfaceProtectionCivilInput.value = data.surfaceProtectionCivil || '';
    prixM2ProtectionCivilInput.value = data.prixM2ProtectionCivil || '';
    surfaceAgenceUrbaineInput.value = data.surfaceAgenceUrbaine || '';
    prixM2AgenceUrbaineInput.value = data.prixM2AgenceUrbaine || '';
    surfaceSRMEauInput.value = data.surfaceSRMEau || '';
    prixM2SRMEauInput.value = data.prixM2SRMEau || '';
    surfaceSRMElecInput.value = data.surfaceSRMElec || '';
    prixM2SRMElecInput.value = data.prixM2SRMElec || '';
    inputFraisEclatementInput.value = data.inputFraisEclatement || '';
    
    // Commercialisation
    surfaceCommercialisationInput.value = data.surfaceCommercialisation || '';
    prixM2CommercialisationInput.value = data.prixM2Commercialisation || '';
    inputFraisCommercialisationInput.value = data.inputFraisCommercialisation || '';
    
    // Travaux
    surfaceAmenagementInput.value = data.surfaceAmenagement || '';
    prixM2AmenagementInput.value = data.prixM2Amenagement || '';
    surfaceReseauxInput.value = data.surfaceReseaux || '';
    prixM2ReseauxInput.value = data.prixM2Reseaux || '';
    
    // Revenus
    surfaceCommercesHC2Input.value = data.surfaceCommercesHC2 || '';
    prixM2CommercesHC2Input.value = data.prixM2CommercesHC2 || '';
    surfaceHabitationHE2Input.value = data.surfaceHabitationHE2 || '';
    prixM2HabitationHE2Input.value = data.prixM2HabitationHE2 || '';
    surfaceEQUIInput.value = data.surfaceEQUI || '';
    prixM2EQUIInput.value = data.prixM2EQUI || '';
    
    // Recalculer
    calculer();
}

// Gestion des modals
const saveModal = document.getElementById('saveModal');
const loadModal = document.getElementById('loadModal');
const listModal = document.getElementById('listModal');
const closeSave = document.getElementById('closeSave');
const closeLoad = document.getElementById('closeLoad');
const closeList = document.getElementById('closeList');

// Ouvrir modal de sauvegarde
saveBtn.addEventListener('click', function() {
    const propriete = document.getElementById('propriete').value;
    
    // Si un projet est chargé, pré-remplir avec son nom
    if (currentProjectId) {
        const projects = getAllProjects();
        const currentProject = projects.find(p => p.id === currentProjectId);
        if (currentProject) {
            document.getElementById('projectName').value = currentProject.name;
        }
    } else {
        document.getElementById('projectName').value = propriete || 'Mon Projet';
    }
    
    saveModal.style.display = 'block';
});

// Ouvrir modal de chargement
loadBtn.addEventListener('click', function() {
    displayProjectList();
    loadModal.style.display = 'block';
});

// Ouvrir modal de liste
listBtn.addEventListener('click', function() {
    displayProjectListManage();
    listModal.style.display = 'block';
});

// Fermer les modals
closeSave.addEventListener('click', function() {
    saveModal.style.display = 'none';
});

closeLoad.addEventListener('click', function() {
    loadModal.style.display = 'none';
});

closeList.addEventListener('click', function() {
    listModal.style.display = 'none';
});

// Fermer modal en cliquant en dehors
window.addEventListener('click', function(event) {
    if (event.target === saveModal) {
        saveModal.style.display = 'none';
    }
    if (event.target === loadModal) {
        loadModal.style.display = 'none';
    }
    if (event.target === listModal) {
        listModal.style.display = 'none';
    }
});

// Confirmer la sauvegarde
document.getElementById('confirmSave').addEventListener('click', function() {
    const projectName = document.getElementById('projectName').value.trim();
    
    if (!projectName) {
        alert('Veuillez entrer un nom de projet');
        return;
    }
    
    let projects = getAllProjects();
    const formData = collectFormData();
    
    // Vérifier si on met à jour un projet existant
    if (currentProjectId) {
        // Mettre à jour le projet existant
        const projectIndex = projects.findIndex(p => p.id === currentProjectId);
        if (projectIndex !== -1) {
            projects[projectIndex] = {
                id: currentProjectId,
                name: projectName,
                date: new Date().toLocaleString('fr-FR'),
                data: formData
            };
            saveAllProjects(projects);
            saveModal.style.display = 'none';
            alert('Projet mis à jour avec succès !');
            return;
        }
    }
    
    // Vérifier si un projet avec le même nom existe déjà
    const existingProject = projects.find(p => p.name === projectName);
    if (existingProject) {
        if (confirm(`Un projet nommé "${projectName}" existe déjà. Voulez-vous l'écraser ?`)) {
            // Écraser le projet existant
            const projectIndex = projects.findIndex(p => p.name === projectName);
            projects[projectIndex] = {
                id: existingProject.id,
                name: projectName,
                date: new Date().toLocaleString('fr-FR'),
                data: formData
            };
            currentProjectId = existingProject.id;
            saveAllProjects(projects);
            saveModal.style.display = 'none';
            alert('Projet écrasé avec succès !');
        }
        return;
    }
    
    // Créer un nouveau projet
    const newProject = {
        id: Date.now(),
        name: projectName,
        date: new Date().toLocaleString('fr-FR'),
        data: formData
    };
    
    projects.push(newProject);
    currentProjectId = newProject.id;
    saveAllProjects(projects);
    
    saveModal.style.display = 'none';
    alert('Projet sauvegardé avec succès !');
});

// Annuler la sauvegarde
document.getElementById('cancelSave').addEventListener('click', function() {
    saveModal.style.display = 'none';
});

// Afficher la liste des projets pour chargement
function displayProjectList() {
    const projects = getAllProjects();
    const projectList = document.getElementById('projectList');
    
    if (projects.length === 0) {
        projectList.innerHTML = '<div class="no-projects"><p>Aucun projet sauvegardé</p></div>';
        return;
    }
    
    projectList.innerHTML = projects.map(project => `
        <div class="project-item">
            <div class="project-info">
                <h3>${project.name}</h3>
                <p>Sauvegardé le: ${project.date}</p>
            </div>
            <div class="project-actions">
                <button class="btn btn-primary btn-small" onclick="loadProject(${project.id})">Charger</button>
            </div>
        </div>
    `).join('');
}

// Afficher la liste des projets pour gestion
function displayProjectListManage() {
    const projects = getAllProjects();
    const projectListManage = document.getElementById('projectListManage');
    
    if (projects.length === 0) {
        projectListManage.innerHTML = '<div class="no-projects"><p>Aucun projet sauvegardé</p></div>';
        return;
    }
    
    projectListManage.innerHTML = projects.map(project => `
        <div class="project-item">
            <div class="project-info">
                <h3>${project.name}</h3>
                <p>Sauvegardé le: ${project.date}</p>
            </div>
            <div class="project-actions">
                <button class="btn btn-primary btn-small" onclick="loadProject(${project.id})">Charger</button>
                <button class="btn btn-danger btn-small" onclick="deleteProject(${project.id})">Supprimer</button>
            </div>
        </div>
    `).join('');
}

// Charger un projet
function loadProject(projectId) {
    const projects = getAllProjects();
    const project = projects.find(p => p.id === projectId);
    
    if (project) {
        loadFormData(project.data);
        currentProjectId = projectId; // Définir le projet actuellement chargé
        loadModal.style.display = 'none';
        listModal.style.display = 'none';
        alert('Projet chargé avec succès !');
    }
}

// Supprimer un projet
function deleteProject(projectId) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce projet ?')) {
        let projects = getAllProjects();
        projects = projects.filter(p => p.id !== projectId);
        saveAllProjects(projects);
        displayProjectListManage();
        alert('Projet supprimé avec succès !');
    }
}
