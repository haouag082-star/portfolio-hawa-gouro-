/**
 * Galerie des réalisations professionnelles.
 * RÈGLES D'AFFICHAGE STRICTES :
 * - Une entrée ne s'affiche QUE si :
 *   1) visible === true
 *   2) src est non vide
 *   3) people_identifiable === false OU consent === true
 *   4) Si type === "document", public === true est aussi exigé
 * - Les catégories sans élément affichable sont masquées automatiquement.
 * - Si aucune entrée n'est affichable, toute la section Réalisations et son lien de navigation sont masqués.
 */
window.PORTFOLIO_GALLERY = {
  categories: [
    { key: "speaking",  label_fr: "Prises de parole et interventions",          label_en: "Speaking & interventions" },
    { key: "events",    label_fr: "Événements et rencontres institutionnelles", label_en: "Institutional events & meetings" },
    { key: "field",     label_fr: "Missions et activités de terrain",           label_en: "Field missions & activities" },
    { key: "meetings",  label_fr: "Réunions, travaux et concertations",         label_en: "Meetings & working sessions" },
    { key: "refamp",    label_fr: "Activités du REFAMP",                        label_en: "REFAMP activities" },
    { key: "defense",   label_fr: "Soutenance",                                 label_en: "Thesis defence" },
    { key: "documents", label_fr: "Documents et extraits de rapports",          label_en: "Documents & report excerpts" }
  ],

  items: [
    // --- Photos individuelles / vérifiées activées ---
    {
      visible: true,
      src: "Assets/gallery/symposium-pupitre.jpg",
      category: "speaking",
      caption_fr: "Intervention lors du symposium sous-régional, Niamey, août 2026",
      caption_en: "Speaking at the sub-regional symposium, Niamey, August 2026",
      alt_fr: "Hawa Gouro prenant la parole au pupitre lors du symposium sous-régional à Niamey",
      alt_en: "Hawa Gouro speaking at the podium during the sub-regional symposium in Niamey",
      event: "Symposium sous-régional",
      date: "août 2026",
      type: "photo",
      people_identifiable: false,
      consent: false,
      public: false,
      width: 591,
      height: 785
    },
    {
      visible: true,
      src: "Assets/gallery/refamp-prise-de-parole.jpg",
      category: "speaking",
      caption_fr: "",
      caption_en: "",
      alt_fr: "Intervention au pupitre devant un support du REFAMP/Niger",
      alt_en: "Speaking at the podium in front of a REFAMP/Niger banner",
      event: "",
      date: "",
      type: "photo",
      people_identifiable: false,
      consent: false,
      public: false,
      width: 591,
      height: 390
    },
    {
      visible: true,
      src: "Assets/gallery/badge-comite-organisation.jpg",
      category: "refamp",
      caption_fr: "Badge du comité d'organisation, assemblée générale extraordinaire du REFAMP/Niger",
      caption_en: "Organising committee badge, REFAMP/Niger extraordinary general assembly",
      alt_fr: "Badge du comité d'organisation de l'assemblée générale extraordinaire du REFAMP/Niger (QR code flouté)",
      alt_en: "Organising committee badge for the REFAMP/Niger extraordinary general assembly (QR code blurred)",
      event: "Assemblée générale extraordinaire du REFAMP/Niger",
      date: "",
      type: "photo",
      people_identifiable: false,
      consent: false,
      public: false,
      width: 591,
      height: 860
    },
    {
      visible: true,
      src: "Assets/gallery/soutenance-1.jpg",
      category: "defense",
      caption_fr: "",
      caption_en: "",
      alt_fr: "Présentation au pupitre lors de la soutenance",
      alt_en: "Presentation at the podium during thesis defence",
      event: "",
      date: "",
      type: "photo",
      people_identifiable: false,
      consent: false,
      public: false,
      width: 960,
      height: 1280
    },

    // --- Photos de groupe en attente de confirmation des autorisations (consent: true requis) ---
    {
      visible: false,
      src: "Assets/gallery/symposium-groupe.jpg",
      category: "events",
      caption_fr: "Symposium sous-régional, Niamey, 5–6 août 2026",
      caption_en: "Sub-regional symposium, Niamey, 5–6 August 2026",
      alt_fr: "Photo de groupe lors du symposium sous-régional à Niamey",
      alt_en: "Group photo at the sub-regional symposium in Niamey",
      event: "Symposium sous-régional",
      date: "5–6 août 2026",
      type: "photo",
      people_identifiable: true,
      consent: false,
      public: false,
      width: 591,
      height: 1280,
      note: "en attente de confirmation des autorisations des personnes reconnaissables"
    },
    {
      visible: false,
      src: "Assets/gallery/symposium-groupe-femmes.jpg",
      category: "events",
      caption_fr: "",
      caption_en: "",
      alt_fr: "",
      alt_en: "",
      event: "",
      date: "",
      type: "photo",
      people_identifiable: true,
      consent: false,
      public: false,
      width: 591,
      height: 1280,
      note: "en attente de confirmation des autorisations et de légende"
    },
    {
      visible: false,
      src: "Assets/gallery/fisan-equipe.jpg",
      category: "field",
      caption_fr: "",
      caption_en: "",
      alt_fr: "",
      alt_en: "",
      event: "",
      date: "",
      type: "photo",
      people_identifiable: true,
      consent: false,
      public: false,
      width: 591,
      height: 1280,
      note: "en attente de confirmation des autorisations et de légende"
    },

    // --- Emplacements préparés sans fichier pour le moment ---
    {
      visible: false,
      src: "",
      category: "refamp",
      caption_fr: "Stand du REFAMP/Niger, Niamey, février 2026",
      caption_en: "REFAMP/Niger stand, Niamey, February 2026",
      alt_fr: "",
      alt_en: "",
      event: "",
      date: "février 2026",
      type: "photo",
      people_identifiable: true,
      consent: false,
      public: false,
      width: 0,
      height: 0
    },
    {
      visible: false,
      src: "",
      category: "defense",
      caption_fr: "",
      caption_en: "",
      alt_fr: "",
      alt_en: "",
      event: "",
      date: "",
      type: "photo",
      people_identifiable: false,
      consent: false,
      public: false,
      width: 0,
      height: 0
    },
    { visible: false, src: "", category: "meetings",  caption_fr: "", caption_en: "", alt_fr: "", alt_en: "", event: "", date: "", type: "photo",    people_identifiable: false, consent: false, public: false },
    { visible: false, src: "", category: "meetings",  caption_fr: "", caption_en: "", alt_fr: "", alt_en: "", event: "", date: "", type: "photo",    people_identifiable: false, consent: false, public: false },
    { visible: false, src: "", category: "field",     caption_fr: "", caption_en: "", alt_fr: "", alt_en: "", event: "", date: "", type: "photo",    people_identifiable: false, consent: false, public: false },
    { visible: false, src: "", category: "refamp",    caption_fr: "", caption_en: "", alt_fr: "", alt_en: "", event: "", date: "", type: "photo",    people_identifiable: false, consent: false, public: false },
    { visible: false, src: "", category: "documents", caption_fr: "", caption_en: "", alt_fr: "", alt_en: "", event: "", date: "", type: "document", people_identifiable: false, consent: false, public: false, note: "anonymiser noms et données personnelles avant dépôt" },
    { visible: false, src: "", category: "documents", caption_fr: "", caption_en: "", alt_fr: "", alt_en: "", event: "", date: "", type: "document", people_identifiable: false, consent: false, public: false, note: "anonymiser noms et données personnelles avant dépôt" }
  ]
};
