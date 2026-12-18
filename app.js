const SECTOR_DETAILS = {
  urgences: {
    badge: "Pôle médical",
    badgeClass: "badge-medical",
    title: "Urgences & Soins Continus",
    summary:
      "Notre service d'urgences accueille les patients adultes et pédiatriques sans interruption, avec une évaluation clinique immédiate et un plateau de réanimation prêt à intervenir.",
    missions: [
      "Triage infirmier dès l'arrivée en moins de 5 minutes",
      "Prise en charge des urgences médicales, traumatologiques et vitales",
      "Surveillance en unité de soins continus avant orientation ou sortie",
      "Lien direct avec le bloc opératoire et l'imagerie d'urgence"
    ],
    qualities: [
      "Kits d'urgence vérifiés et scellés à chaque relève d'équipe",
      "Garde permanente de médecins urgentistes et anesthésistes",
      "Coordination immédiate avec l'accueil pour les dossiers assurances",
      "Zéro rupture sur les solutés et traitements vitaux"
    ],
    meta: "Horaires : Ouvert 24h/24, 7j/7 • Accès ambulance & entrée directe dédiée"
  },
  medecine: {
    badge: "Pôle médical",
    badgeClass: "badge-medical",
    title: "Médecine Générale & Spécialités",
    summary:
      "Des consultations généralistes et spécialisées coordonnées autour d'un dossier patient partagé, pour diagnostiquer vite et assurer un suivi durable.",
    missions: [
      "Médecine générale, cardiologie, pneumologie et médecine interne",
      "Bilans de santé préventifs et suivi des maladies chroniques",
      "Consultations programmées avec respect strict des créneaux",
      "Orientation directe vers le laboratoire ou l'imagerie"
    ],
    qualities: [
      "Prise de rendez-vous rapide et rappels automatisés",
      "Comptes rendus rédigés et transmis sous 24 heures",
      "Respect rigoureux des protocoles de prescription médicale",
      "Écoute attentive et explication claire du parcours thérapeutique"
    ],
    meta: "Horaires : Lundi au Samedi, 08h00 – 19h00 • Sur rendez-vous ou créneaux du jour"
  },
  maternite: {
    badge: "Pôle médical",
    badgeClass: "badge-medical",
    title: "Maternité, Gynécologie & Pédiatrie",
    summary:
      "Un accompagnement serein et sécurisé pour les futures mamans, les nouveau-nés et les enfants, combinant confort hôtelier et sécurité obstétricale.",
    missions: [
      "Suivi de grossesse, échographies obstétricales et préparation à la naissance",
      "Salles d'accouchement physiologiques et césariennes sécurisées",
      "Suivi néonatal, dépistages et vaccinations pédiatriques",
      "Consultations gynécologiques et accompagnement postnatal"
    ],
    qualities: [
      "Équipe sage-femme et pédiatre disponible en permanence",
      "Kits naissance et maternité préparés et contrôlés en avance",
      "Chambres individuelles calmes avec accompagnement des parents",
      "Transmission complète du carnet et des résultats médicaux"
    ],
    meta: "Horaires : Consultations 08h00 – 18h30 • Salle de naissance ouverte 24h/24"
  },
  chirurgie: {
    badge: "Plateau technique",
    badgeClass: "badge-technique",
    title: "Chirurgie & Bloc Opératoire",
    summary:
      "Un plateau chirurgical moderne conçu pour les interventions ambulatoires et conventionnelles dans des conditions d'asepsie strictes.",
    missions: [
      "Chirurgie viscérale, orthopédique, gynécologique et ophtalmologique",
      "Consultations pré-anesthésiques systématiques",
      "Prise en charge en chirurgie ambulatoire avec sortie le jour même",
      "Surveillance post-opératoire en salle de réveil équipée"
    ],
    qualities: [
      "Check-list OMS appliquée avant chaque intervention",
      "Kits opératoires complets finalisés et vérifiés avant ouverture de salle",
      "Traçabilité intégrale des cycles de stérilisation",
      "Consignes post-opératoires remises par écrit au patient et à sa famille"
    ],
    meta: "Horaires : Interventions programmées 07h30 – 18h00 • Urgences chirurgicales 24h/24"
  },
  imagerie: {
    badge: "Plateau technique",
    badgeClass: "badge-technique",
    title: "Imagerie Médicale & Laboratoire",
    summary:
      "Des équipements diagnostiques de haute précision permettant d'obtenir des résultats fiables et interprétés rapidement sur place.",
    missions: [
      "Radiologie numérique basse dose et échographie Doppler",
      "Bilans biologiques complets, hématologie, biochimie et sérologie",
      "Prélèvements matinaux dès 07h30 pour un rendu rapide",
      "Transmission directe des clichés et comptes rendus aux médecins"
    ],
    qualities: [
      "Édition et mise à disposition des résultats courants sous 24h",
      "Double validation biologique et radiologique",
      "Traçabilité des échantillons par code-barres sécurisé",
      "Envoi numérique confidentiel ou remise papier au secrétariat"
    ],
    meta: "Horaires : Lundi au Samedi, 07h30 – 18h30 • Examens d'urgence 24h/24"
  },
  pharmacie: {
    badge: "Logistique & Stocks",
    badgeClass: "badge-logistique",
    title: "Pharmacie & Magasin Médical",
    summary:
      "Le cœur logistique de la clinique : approvisionnement maîtrisé, contrôle des lots et disponibilité continue des médicaments et kits de soins.",
    missions: [
      "Dispensation sécurisée des traitements hospitaliers et ambulatoires",
      "Préparation et contrôle qualité des kits médicaux et chirurgicaux",
      "Pilotage du magasin central, des consommables et des dispositifs stériles",
      "Suivi des dates de péremption et de la chaîne du froid"
    ],
    qualities: [
      "Politique zéro rupture sur les produits essentiels et vitaux",
      "Seuil de stock de sécurité surveillé quotidiennement",
      "Délai de réapprovisionnement interne maîtrisé sous 48h",
      "Exactitude des inventaires contrôlée par doubles pointages réguliers"
    ],
    meta: "Horaires : Pharmacie patients 08h00 – 19h30 • Astreinte interne 24h/24"
  },
  accueil: {
    badge: "Accueil & Caisse",
    badgeClass: "badge-logistique",
    title: "Accueil, Secrétariat & Caisse",
    summary:
      "Le premier visage de la clinique : une équipe ponctuelle, organisée et transparente pour fluidifier vos démarches administratives et financières.",
    missions: [
      "Accueil physique et téléphonique, orientation et prise de RDV médicaux",
      "Édition des résultats, factures proforma, reçus et courriers médicaux",
      "Transmission rigoureuse des consignes entre équipes soignantes et patients",
      "Encaissement normalisé et suivi transparent de la facturation"
    ],
    qualities: [
      "Prise de service ponctuelle avant 08h00 et rapports transmis à l'heure",
      "Respect strict des procédures : prescription, facturation, normalisation",
      "Justesse contrôlée des points financiers et de trésorerie",
      "Courtoisie, confidentialité et réduction active des files d'attente"
    ],
    meta: "Horaires : Lundi au Samedi, 08h00 – 19h30 • Prise de service dès 07h45"
  },
  assurances: {
    badge: "Assurances & Qualité",
    badgeClass: "badge-logistique",
    title: "Cellule Assurances & Tiers-Payant",
    summary:
      "Une cellule dédiée pour simplifier la relation avec votre mutuelle ou assurance santé et éviter toute mauvaise surprise sur votre reste à charge.",
    missions: [
      "Préparation et suivi des demandes d'accord préalable auprès des assureurs",
      "Vérification des droits et édition immédiate des factures proforma",
      "Constitution et archivage complet de la documentation de prise en charge",
      "Accompagnement personnalisé des patients en hospitalisation"
    ],
    qualities: [
      "Traitement rapide des demandes d'accord dès l'ouverture du dossier",
      "Documentation conforme évitant les refus ou retards de remboursement",
      "Devis clair remis avant tout acte chirurgical ou séjour",
      "Interlocuteur unique joignable directement par téléphone ou e-mail"
    ],
    meta: "Horaires : Lundi au Vendredi 08h00 – 18h00 • Samedi 08h30 – 13h00"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initMobileDrawer();
  initSectorFiltering();
  initSectorModal();
  initBookingForm();
});

function initMobileDrawer() {
  const toggle = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileDrawer");
  if (!toggle || !drawer) return;

  toggle.addEventListener("click", () => {
    const isExpanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isExpanded));
    drawer.hidden = isExpanded;
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      drawer.hidden = true;
    });
  });
}

function initSectorFiltering() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("sectorSearch");
  const cards = Array.from(document.querySelectorAll(".sector-card"));
  const emptyState = document.getElementById("sectorsEmpty");

  let activeCategory = "all";
  let searchQuery = "";

  const applyFilter = () => {
    let visibleCount = 0;
    const normalizedQuery = searchQuery.trim().toLowerCase();

    cards.forEach((card) => {
      const category = card.dataset.category || "";
      const text = card.textContent.toLowerCase();
      const matchesCategory = activeCategory === "all" || category === activeCategory;
      const matchesSearch = !normalizedQuery || text.includes(normalizedQuery);
      const shouldShow = matchesCategory && matchesSearch;

      card.hidden = !shouldShow;
      if (shouldShow) visibleCount += 1;
    });

    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((other) => {
        other.classList.remove("active");
        other.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      activeCategory = btn.dataset.filter || "all";
      applyFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      searchQuery = event.target.value;
      applyFilter();
    });
  }
}

function initSectorModal() {
  const modal = document.getElementById("sectorModal");
  const closeBtn = document.getElementById("modalClose");
  const dismissBtn = document.getElementById("modalDismissBtn");
  const bookBtn = document.getElementById("modalBookBtn");
  const badgeEl = document.getElementById("modalBadge");
  const titleEl = document.getElementById("modalTitle");
  const summaryEl = document.getElementById("modalSummary");
  const missionsEl = document.getElementById("modalMissions");
  const qualitiesEl = document.getElementById("modalQualities");
  const metaEl = document.getElementById("modalMeta");
  const sectorSelect = document.getElementById("sectorSelect");

  if (!modal) return;

  let currentSectorTitle = "";

  const openModal = (sectorId) => {
    const details = SECTOR_DETAILS[sectorId];
    if (!details) return;

    currentSectorTitle = details.title;
    badgeEl.textContent = details.badge;
    badgeEl.className = `sector-badge ${details.badgeClass}`;
    titleEl.textContent = details.title;
    summaryEl.textContent = details.summary;
    metaEl.textContent = details.meta;

    missionsEl.innerHTML = details.missions.map((item) => `<li>${item}</li>`).join("");
    qualitiesEl.innerHTML = details.qualities.map((item) => `<li>${item}</li>`).join("");

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-open-sector]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.dataset.openSector);
    });
  });

  closeBtn?.addEventListener("click", closeModal);
  dismissBtn?.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });

  bookBtn?.addEventListener("click", () => {
    closeModal();
    if (sectorSelect && currentSectorTitle) {
      sectorSelect.value = currentSectorTitle;
    }
    const targetSection = document.getElementById("rendez-vous");
    targetSection?.scrollIntoView({ behavior: "smooth" });
  });
}

function initBookingForm() {
  const form = document.getElementById("bookingForm");
  const successBox = document.getElementById("bookingSuccess");
  const successSummary = document.getElementById("successSummary");
  const errorBox = document.getElementById("formError");
  const resetBtn = document.getElementById("resetBookingBtn");
  const dateInput = document.getElementById("preferredDate");

  if (!form || !successBox) return;

  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.min = today;
    dateInput.value = today;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const sector = (formData.get("sector") || "").toString().trim();
    const name = (formData.get("name") || "").toString().trim();
    const phone = (formData.get("phone") || "").toString().trim();
    const date = (formData.get("date") || "").toString().trim();
    const slot = (formData.get("slot") || "").toString().trim();
    const insurance = (formData.get("insurance") || "").toString().trim();

    if (!sector || !name || !phone || !date) {
      errorBox.textContent = "Merci de renseigner le secteur, votre nom, votre téléphone et la date souhaitée.";
      errorBox.hidden = false;
      return;
    }

    errorBox.hidden = true;
    const insuranceNote = insurance ? ` (Couverture : ${insurance})` : "";
    successSummary.textContent = `Merci ${name}. Votre demande pour le secteur « ${sector} » le ${date} (${slot})${insuranceNote} a bien été transmise à notre secrétariat. Un agent vous contactera au ${phone} pour confirmation.`;
    form.hidden = true;
    successBox.hidden = false;
  });

  resetBtn?.addEventListener("click", () => {
    form.reset();
    if (dateInput) {
      dateInput.value = new Date().toISOString().split("T")[0];
    }
    successBox.hidden = true;
    form.hidden = false;
  });
}
