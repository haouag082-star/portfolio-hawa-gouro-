/**
 * Données principales du portfolio de Hawa Gouro (FR / EN).
 * Contenu strictement public et vérifié.
 */
window.PORTFOLIO_CONTENT = {
  meta: {
    siteUrl: "", // URL publique après déploiement (ex. "https://hawagouro.netlify.app")
    email: "Hawagouro7@gmail.com",
    linkedin: "https://www.linkedin.com/in/hawa-gouro-management-partenariat-gestion-projet-administration-partenariat",
    location: {
      fr: "Abidjan, Côte d'Ivoire",
      en: "Abidjan, Côte d'Ivoire"
    },
    formEndpoint: "", // URL Formspree ou Netlify Forms ; vide = repli mailto:
    cvFile: "" // Ex. "Assets/docs/cv.pdf" ; vide = bouton masqué
  },

  profile: {
    image: "Assets/profile/hawa-portrait.jpg", // Remplacer par .webp après conversion
    width: 960,
    height: 1280,
    alt: {
      fr: "Portrait de Hawa Gouro",
      en: "Portrait of Hawa Gouro"
    }
  },

  i18n: {
    fr: {
      seo: {
        title: "Hawa Gouro — Management et gestion de programmes",
        description: "Portfolio professionnel de Hawa Gouro, basée à Abidjan : management, gestion de programmes, coordination de projets, suivi opérationnel et budgétaire, partenariats."
      },
      skipLink: "Aller au contenu principal",
      nav: {
        brand: "Hawa Gouro",
        menuOpen: "Ouvrir le menu",
        menuClose: "Fermer le menu",
        langLabel: "Changer de langue",
        contactBtn: "Me contacter",
        links: [
          { id: "apropos", label: "À propos" },
          { id: "competences", label: "Compétences" },
          { id: "experiences", label: "Expériences" },
          { id: "realisations", label: "Réalisations", requiresGallery: true },
          { id: "projets", label: "Projets & formations" },
          { id: "certifications", label: "Certifications" }
        ]
      },
      hero: {
        title: "Hawa Gouro",
        subtitle: "Management et gestion de programmes",
        tagline: "Coordination de projets, suivi opérationnel et budgétaire, partenariats : je fais avancer les programmes avec méthode et rigueur.",
        primaryCta: "Voir mes réalisations",
        secondaryCta: "Me contacter"
      },
      about: {
        label: "À propos",
        title: "Structurer, coordonner, faire aboutir",
        paragraph: "Professionnelle en management et coordination de projets, j'interviens dans l'appui aux programmes, le suivi opérationnel, la gestion administrative et le développement de partenariats. J'organise des activités, prépare les documents de projet, assure le suivi budgétaire et coordonne les parties prenantes. Je m'intéresse aux programmes de développement et à l'action humanitaire.",
        educationHeading: "Formation",
        education: "Licence fondamentale en Gestion, spécialité Management — Institut Supérieur Privé d'Administration des Entreprises de Tunis (IAE Tunis), 2016–2019",
        languagesHeading: "Langues",
        languages: ["Français", "Anglais"],
        giantWord: "HAWA GOURO"
      },
      skills: {
        label: "Compétences",
        title: "Domaines d'intervention",
        detailsOpen: "Détails",
        detailsClose: "Fermer",
        toolsLabel: "Outils",
        tools: "Microsoft Word, Excel, PowerPoint ; Google Workspace (Drive, Docs, Gmail)",
        items: [
          {
            num: "01",
            title: "Management et gestion de programmes",
            bullets: [
              "Coordination et suivi de la mise en œuvre de projets et programmes",
              "Planification de réunions stratégiques"
            ]
          },
          {
            num: "02",
            title: "Coordination de projets et d'équipes",
            bullets: [
              "Coordination des parties prenantes",
              "Supervision d'une équipe opérationnelle de trois collaborateurs"
            ]
          },
          {
            num: "03",
            title: "Gestion administrative et financière",
            bullets: [
              "Suivi administratif et budgétaire",
              "Contrôle des dépenses",
              "Rapports administratifs et financiers",
              "Gestion documentaire et archivage"
            ]
          },
          {
            num: "04",
            title: "Partenariats",
            bullets: [
              "Développement et suivi des relations avec partenaires institutionnels et parties prenantes",
              "Suivi des collaborations"
            ]
          },
          {
            num: "05",
            title: "Suivi-évaluation",
            bullets: [
              "Suivi des activités et des résultats",
              "Analyse des indicateurs de performance",
              "Contribution à l'élaboration de contrats de performance",
              "Rapports d'activités",
              "Outils de suivi"
            ]
          },
          {
            num: "06",
            title: "Communication et organisation d'événements",
            bullets: [
              "Symposiums, conférences, ateliers et activités de renforcement des capacités",
              "Préparation des termes de référence et documents de projet",
              "Supports de communication",
              "Maîtrise de cérémonie"
            ]
          }
        ]
      },
      experiences: {
        label: "Expériences professionnelles",
        title: "Parcours et responsabilités",
        items: [
          {
            organization: "REFAMP/Niger — Réseau des femmes africaines ministres et parlementaires au Niger",
            roles: [
              {
                title: "Secrétaire permanente / Chargée de programme",
                period: "févr. 2026 – sept. 2026",
                type: "",
                bullets: [
                  "Assurer la coordination et le suivi de la mise en œuvre des projets et programmes",
                  "Planifier et coordonner les réunions stratégiques, les symposiums, conférences et activités de renforcement des capacités",
                  "Développer et entretenir les relations avec les partenaires institutionnels et les parties prenantes",
                  "Superviser et coordonner une équipe opérationnelle de trois collaborateurs",
                  "Élaborer les termes de référence (TDR), les documents de projet et les rapports d'activités",
                  "Assurer le suivi administratif et budgétaire des projets",
                  "Contribuer à la coordination des activités liées à l'autonomisation des femmes et au développement"
                ]
              },
              {
                title: "Assistante administrative",
                period: "déc. 2025 – févr. 2026",
                type: "",
                bullets: [
                  "Assurer l'appui administratif et organisationnel des activités du REFAMP/Niger",
                  "Participer à l'organisation des réunions et des activités du programme",
                  "Préparer, classer et assurer le suivi des documents administratifs",
                  "Appuyer les programmes liés à l'autonomisation des femmes et des jeunes"
                ]
              }
            ]
          },
          {
            organization: "MIABE Hackathon",
            roles: [
              {
                title: "Responsable partenariats",
                period: "oct. 2025 – déc. 2025",
                type: "temps partiel, à distance",
                bullets: [
                  "Identifier et prospecter des partenaires institutionnels et privés",
                  "Développer et entretenir les relations avec les partenaires",
                  "Coordonner les échanges et le suivi des collaborations",
                  "Contribuer à l'élaboration de stratégies de partenariat et de mobilisation de ressources",
                  "Participer à la coordination des activités liées au hackathon"
                ]
              }
            ]
          },
          {
            organization: "FITILA BY SIGMA",
            roles: [
              {
                title: "Responsable croissance",
                period: "mai 2025 – déc. 2025",
                type: "",
                bullets: [
                  "Participer à la négociation et au suivi des collaborations",
                  "Coordonner la mise en œuvre des projets avec les différentes parties prenantes",
                  "Assurer le suivi des relations avec les partenaires et les clients",
                  "Préparer des présentations, documents de projet et supports de communication",
                  "Participer à la planification et au suivi des activités"
                ]
              }
            ]
          },
          {
            organization: "FISAN (Fonds d'investissement pour la sécurité alimentaire et nutritionnelle)",
            roles: [
              {
                title: "Assistante gestionnaire",
                period: "oct. 2022 – mai 2024",
                type: "",
                bullets: [
                  "Participer à l'analyse et à l'évaluation des sous-projets soumis au FISAN",
                  "Contribuer à la réalisation d'enquêtes de terrain pour évaluer les projets",
                  "Analyser les indicateurs de performance et assurer le suivi des résultats des projets",
                  "Participer à l'élaboration des contrats de performance",
                  "Assurer les échanges avec les promoteurs et les différents partenaires",
                  "Collaborer avec les parties prenantes dans le cadre du suivi des projets"
                ]
              }
            ]
          },
          {
            organization: "Bank of Africa",
            roles: [
              {
                title: "Stagiaire – Assistante responsable caisse",
                period: "nov. 2021 – mai 2022",
                type: "",
                bullets: [
                  "Assurer le contrôle des opérations liées aux pièces comptables",
                  "Participer à la réception et à l'émission des titres de paiement",
                  "Réaliser les rapprochements bancaires",
                  "Vérifier la conformité des opérations avec les procédures internes",
                  "Contribuer au suivi et à la fiabilité des opérations de trésorerie"
                ]
              }
            ]
          },
          {
            organization: "Maison de l'Entreprise du Niger",
            roles: [
              {
                title: "Assistante Gestion des Entrepreneurs",
                period: "août 2020 – oct. 2020",
                type: "stage",
                bullets: [
                  "Participer à la constitution et à l'étude des dossiers des entrepreneurs",
                  "Analyser et rédiger des dossiers techniques et administratifs",
                  "Accompagner et orienter les entrepreneurs dans leurs démarches",
                  "Contribuer au traitement et au suivi des demandes des entrepreneurs"
                ]
              }
            ]
          }
        ]
      },
      realizations: {
        label: "Réalisations",
        title: "Réalisations en images",
        allFilter: "Toutes",
        closeLightbox: "Fermer l'aperçu",
        prevItem: "Élément précédent",
        nextItem: "Élément suivant",
        documentBadge: "Document anonymisé"
      },
      projects: {
        label: "Projets & formations",
        title: "Travaux D-CLIC",
        subtitle: "Travaux réalisés dans le cadre de la formation D-CLIC (Organisation internationale de la Francophonie). Projets de formation, distincts de mes expériences professionnelles.",
        viewProject: "Voir le projet",
        openDetails: "Détails du projet",
        closeDetails: "Fermer",
        fields: {
          context: "Contexte",
          role: "Rôle",
          tools: "Outils",
          deliverable: "Livrable"
        }
      },
      certifications: {
        label: "Certifications",
        title: "Formations et badges certifiants",
        subtitle: "Attestations et badges de compétences obtenus en action humanitaire, leadership et marketing numérique.",
        issuerLabel: "Organisme",
        programLabel: "Programme",
        sessionLabel: "Session",
        dateLabel: "Date",
        downloadLabel: "Télécharger",
        inspectLabel: "Agrandir le badge",
        closeModal: "Fermer la fenêtre"
      },
      contact: {
        label: "Contact",
        heading: "Un programme à coordonner, un partenariat à construire ?",
        emailLabel: "E-mail",
        linkedinLabel: "LinkedIn",
        linkedinText: "Voir le profil LinkedIn",
        locationLabel: "Localisation",
        cvButton: "Télécharger mon CV",
        form: {
          nameLabel: "Nom complet",
          namePlaceholder: "Votre nom",
          emailLabel: "Adresse e-mail",
          emailPlaceholder: "vous@exemple.org",
          messageLabel: "Message",
          messagePlaceholder: "Précisez l'objet de votre message ou de votre programme...",
          submit: "Envoyer le message",
          sending: "Envoi en cours...",
          success: "Votre message a bien été envoyé.",
          mailtoSuccess: "Votre messagerie va s'ouvrir pour finaliser l'envoi à Hawagouro7@gmail.com.",
          errorRequired: "Merci de remplir votre nom, une adresse e-mail valide et un message.",
          errorNetwork: "L'envoi a échoué. Vous pouvez écrire directement à Hawagouro7@gmail.com."
        }
      },
      footer: {
        slogan: "Management et gestion de programmes.",
        copyright: "© 2026 Hawa Gouro. Tous droits réservés."
      }
    },

    en: {
      seo: {
        title: "Hawa Gouro — Programme Management & Operations",
        description: "Professional portfolio of Hawa Gouro, based in Abidjan: programme management, project coordination, operational and budget monitoring, and institutional partnerships."
      },
      skipLink: "Skip to main content",
      nav: {
        brand: "Hawa Gouro",
        menuOpen: "Open menu",
        menuClose: "Close menu",
        langLabel: "Switch language",
        contactBtn: "Contact me",
        links: [
          { id: "apropos", label: "About" },
          { id: "competences", label: "Skills" },
          { id: "experiences", label: "Experience" },
          { id: "realisations", label: "Highlights", requiresGallery: true },
          { id: "projets", label: "Projects & training" },
          { id: "certifications", label: "Certifications" }
        ]
      },
      hero: {
        title: "Hawa Gouro",
        subtitle: "Programme management and coordination",
        tagline: "Project coordination, operational and budget monitoring, partnerships: moving programmes forward with method and rigour.",
        primaryCta: "View highlights",
        secondaryCta: "Contact me"
      },
      about: {
        label: "About",
        title: "Structuring, coordinating, delivering",
        paragraph: "A management and project coordination professional, I work in programme support, operational monitoring, administrative management and partnership development. I organise activities, prepare project documents, monitor budgets and coordinate stakeholders. My focus is on development programmes and humanitarian action.",
        educationHeading: "Education",
        education: "Bachelor's degree (Licence fondamentale) in Business Management, Management specialisation — IAE Tunis, 2016–2019",
        languagesHeading: "Languages",
        languages: ["French", "English"],
        giantWord: "HAWA GOURO"
      },
      skills: {
        label: "Skills",
        title: "Areas of practice",
        detailsOpen: "Details",
        detailsClose: "Close",
        toolsLabel: "Tools",
        tools: "Microsoft Word, Excel, PowerPoint; Google Workspace (Drive, Docs, Gmail)",
        items: [
          {
            num: "01",
            title: "Programme management",
            bullets: [
              "Coordinating and monitoring project and programme implementation",
              "Planning strategic meetings"
            ]
          },
          {
            num: "02",
            title: "Project and team coordination",
            bullets: [
              "Coordinating stakeholders",
              "Supervising an operational team of three staff"
            ]
          },
          {
            num: "03",
            title: "Administrative and financial management",
            bullets: [
              "Administrative and budget monitoring",
              "Expenditure control",
              "Administrative and financial reporting",
              "Document management and archiving"
            ]
          },
          {
            num: "04",
            title: "Partnerships",
            bullets: [
              "Developing and maintaining relationships with institutional partners and stakeholders",
              "Following up on collaborations"
            ]
          },
          {
            num: "05",
            title: "Monitoring and evaluation",
            bullets: [
              "Monitoring activities and outcomes",
              "Analysing performance indicators",
              "Contributing to the drafting of performance contracts",
              "Activity reporting",
              "Monitoring tools"
            ]
          },
          {
            num: "06",
            title: "Communication and event organisation",
            bullets: [
              "Symposiums, conferences, workshops and capacity-building activities",
              "Preparing terms of reference and project documents",
              "Communication materials",
              "Master of ceremonies"
            ]
          }
        ]
      },
      experiences: {
        label: "Professional experience",
        title: "Track record & responsibilities",
        items: [
          {
            organization: "REFAMP/Niger — Network of African Women Ministers and Parliamentarians in Niger",
            roles: [
              {
                title: "Permanent Secretary / Programme Officer",
                period: "Feb. 2026 – Sept. 2026",
                type: "",
                bullets: [
                  "Coordinate and monitor the implementation of projects and programmes",
                  "Plan and coordinate strategic meetings, symposiums, conferences and capacity-building activities",
                  "Develop and maintain relationships with institutional partners and stakeholders",
                  "Supervise and coordinate an operational team of three staff",
                  "Draft terms of reference (ToR), project documents and activity reports",
                  "Ensure administrative and budget monitoring of projects",
                  "Contribute to coordinating activities related to women's empowerment and development"
                ]
              },
              {
                title: "Administrative Assistant",
                period: "Dec. 2025 – Feb. 2026",
                type: "",
                bullets: [
                  "Provide administrative and organisational support for REFAMP/Niger activities",
                  "Participate in organising programme meetings and activities",
                  "Prepare, file and monitor administrative documents",
                  "Support programmes related to women's and youth empowerment"
                ]
              }
            ]
          },
          {
            organization: "MIABE Hackathon",
            roles: [
              {
                title: "Partnerships Lead",
                period: "Oct. 2025 – Dec. 2025",
                type: "part-time, remote",
                bullets: [
                  "Identify and prospect institutional and private partners",
                  "Develop and maintain partner relationships",
                  "Coordinate exchanges and follow up on collaborations",
                  "Contribute to developing partnership and resource mobilisation strategies",
                  "Participate in coordinating hackathon activities"
                ]
              }
            ]
          },
          {
            organization: "FITILA BY SIGMA",
            roles: [
              {
                title: "Growth Lead",
                period: "May 2025 – Dec. 2025",
                type: "",
                bullets: [
                  "Participate in negotiating and monitoring collaborations",
                  "Coordinate project implementation with stakeholders",
                  "Maintain follow-up on partner and client relationships",
                  "Prepare presentations, project documents and communication materials",
                  "Participate in planning and monitoring activities"
                ]
              }
            ]
          },
          {
            organization: "FISAN (Investment Fund for Food and Nutritional Security)",
            roles: [
              {
                title: "Management Assistant",
                period: "Oct. 2022 – May 2024",
                type: "",
                bullets: [
                  "Participate in analysing and evaluating sub-projects submitted to FISAN",
                  "Contribute to conducting field surveys to evaluate projects",
                  "Analyse performance indicators and monitor project outcomes",
                  "Participate in drafting performance contracts",
                  "Manage exchanges with project promoters and partners",
                  "Collaborate with stakeholders in project monitoring"
                ]
              }
            ]
          },
          {
            organization: "Bank of Africa",
            roles: [
              {
                title: "Intern – Assistant Cash Operations Officer",
                period: "Nov. 2021 – May 2022",
                type: "",
                bullets: [
                  "Verify operations related to accounting vouchers",
                  "Participate in receiving and issuing payment instruments",
                  "Perform bank reconciliations",
                  "Check compliance of operations with internal procedures",
                  "Contribute to monitoring and reliability of treasury operations"
                ]
              }
            ]
          },
          {
            organization: "Maison de l'Entreprise du Niger",
            roles: [
              {
                title: "Entrepreneur Management Assistant",
                period: "Aug. 2020 – Oct. 2020",
                type: "internship",
                bullets: [
                  "Participate in compiling and reviewing entrepreneurs' files",
                  "Analyse and draft technical and administrative files",
                  "Support and guide entrepreneurs in their procedures",
                  "Contribute to processing and following up on entrepreneurs' requests"
                ]
              }
            ]
          }
        ]
      },
      realizations: {
        label: "Highlights",
        title: "Highlights in pictures",
        allFilter: "All",
        closeLightbox: "Close preview",
        prevItem: "Previous item",
        nextItem: "Next item",
        documentBadge: "Redacted document"
      },
      projects: {
        label: "Projects & training",
        title: "D-CLIC Training Projects",
        subtitle: "Work carried out as part of the D-CLIC training programme (Organisation internationale de la Francophonie). Training projects, distinct from my professional experience.",
        viewProject: "View project",
        openDetails: "Project details",
        closeDetails: "Close",
        fields: {
          context: "Context",
          role: "Role",
          tools: "Tools",
          deliverable: "Deliverable"
        }
      },
      certifications: {
        label: "Certifications",
        title: "Certifications & digital badges",
        subtitle: "Verified certificates and competency badges earned in humanitarian action, leadership and digital marketing.",
        issuerLabel: "Issuer",
        programLabel: "Programme",
        sessionLabel: "Session",
        dateLabel: "Date",
        downloadLabel: "Download",
        inspectLabel: "Inspect badge",
        closeModal: "Close modal"
      },
      contact: {
        label: "Contact",
        heading: "A programme to coordinate, a partnership to build?",
        emailLabel: "Email",
        linkedinLabel: "LinkedIn",
        linkedinText: "View LinkedIn profile",
        locationLabel: "Location",
        cvButton: "Download my CV",
        form: {
          nameLabel: "Full name",
          namePlaceholder: "Your name",
          emailLabel: "Email address",
          emailPlaceholder: "you@example.org",
          messageLabel: "Message",
          messagePlaceholder: "Share details about your programme or inquiry...",
          submit: "Send message",
          sending: "Sending...",
          success: "Your message has been sent.",
          mailtoSuccess: "Your email client will open to complete sending to Hawagouro7@gmail.com.",
          errorRequired: "Please enter your name, a valid email address and a message.",
          errorNetwork: "Sending failed. You can write directly to Hawagouro7@gmail.com."
        }
      },
      footer: {
        slogan: "Programme management and coordination.",
        copyright: "© 2026 Hawa Gouro. All rights reserved."
      }
    }
  },

  certifications: {
    showDates: true,
    groups: [
      {
        id: "disasterready-humanitarian",
        displayMode: "text",
        title_fr: "A. Action humanitaire",
        title_en: "A. Humanitarian action",
        subtitle_fr: "DisasterReady / Cornerstone OnDemand Foundation",
        subtitle_en: "DisasterReady / Cornerstone OnDemand Foundation",
        items: [
          {
            visible: true,
            title: "Fondements de l'action humanitaire",
            issuer: "DisasterReady / Cornerstone OnDemand Foundation",
            program: "",
            session: "",
            date: "avril 2026",
            image: "",
            file: "",
            public: false
          }
        ]
      },
      {
        id: "disasterready-leadership",
        displayMode: "text",
        title_fr: "B. Leadership",
        title_en: "B. Leadership",
        subtitle_fr: "DisasterReady / Cornerstone OnDemand Foundation",
        subtitle_en: "DisasterReady / Cornerstone OnDemand Foundation",
        items: [
          {
            visible: true,
            title: "Fondamentaux du leadership",
            issuer: "DisasterReady / Cornerstone OnDemand Foundation",
            program: "",
            session: "",
            date: "avril 2026",
            image: "",
            file: "",
            public: false
          }
        ]
      },
      {
        id: "dclic-marketing-numerique",
        displayMode: "grid",
        title_fr: "C. D-CLIC, Marketing numérique",
        title_en: "C. D-CLIC, Digital Marketing",
        subtitle_fr: "Organisation internationale de la Francophonie (« Formez-vous au numérique avec l'OIF ») — session mai 2026",
        subtitle_en: "Organisation internationale de la Francophonie (« Formez-vous au numérique avec l'OIF ») — May 2026 session",
        items: [
          {
            visible: true,
            title: "01 Définir le marketing numérique",
            issuer: "Organisation internationale de la Francophonie (OIF)",
            program: "D-CLIC, Marketing numérique",
            session: "Session mai 2026",
            date: "22 mai 2026",
            image: "Assets/certifs/dclic-mn-01-definir-le-marketing-numerique.png",
            file: "",
            public: false
          },
          {
            visible: true,
            title: "02 Identifier les métiers du marketing",
            issuer: "Organisation internationale de la Francophonie (OIF)",
            program: "D-CLIC, Marketing numérique",
            session: "Session mai 2026",
            date: "22 mai 2026",
            image: "Assets/certifs/dclic-mn-02-identifier-les-metiers-du-marketing.png",
            file: "",
            public: false
          },
          {
            visible: true,
            title: "03 Concevoir une campagne marketing",
            issuer: "Organisation internationale de la Francophonie (OIF)",
            program: "D-CLIC, Marketing numérique",
            session: "Session mai 2026",
            date: "30 mai 2026",
            image: "Assets/certifs/dclic-mn-03-concevoir-une-campagne-marketing.png",
            file: "",
            public: false
          },
          {
            visible: true,
            title: "04 Convertir des prospects en clients/utilisateurs",
            issuer: "Organisation internationale de la Francophonie (OIF)",
            program: "D-CLIC, Marketing numérique",
            session: "Session mai 2026",
            date: "30 mai 2026",
            image: "Assets/certifs/dclic-mn-04-convertir-des-prospects-en-clients-utilisateurs.png",
            file: "",
            public: false
          },
          {
            visible: true,
            title: "05 Établir un budget et un planning pour sa campagne marketing",
            issuer: "Organisation internationale de la Francophonie (OIF)",
            program: "D-CLIC, Marketing numérique",
            session: "Session mai 2026",
            date: "1 juin 2026",
            image: "Assets/certifs/dclic-mn-05-etablir-un-budget-et-un-planning.png",
            file: "",
            public: false
          },
          {
            visible: true,
            title: "06 Travailler en équipe pour mener une campagne marketing",
            issuer: "Organisation internationale de la Francophonie (OIF)",
            program: "D-CLIC, Marketing numérique",
            session: "Session mai 2026",
            date: "2 juin 2026",
            image: "Assets/certifs/dclic-mn-06-travailler-en-equipe-pour-mener-une-campagne.png",
            file: "",
            public: false
          },
          {
            visible: true,
            title: "07 Préparer son plan d'action / choisir les indicateurs de suivi",
            issuer: "Organisation internationale de la Francophonie (OIF)",
            program: "D-CLIC, Marketing numérique",
            session: "Session mai 2026",
            date: "4 juin 2026",
            image: "Assets/certifs/dclic-mn-07-preparer-son-plan-d-action-indicateurs.png",
            file: "",
            public: false
          },
          {
            visible: true,
            title: "08 Connaître les canaux et les méthodes utilisés pour la diffusion de contenus",
            issuer: "Organisation internationale de la Francophonie (OIF)",
            program: "D-CLIC, Marketing numérique",
            session: "Session mai 2026",
            date: "9 juin 2026",
            image: "Assets/certifs/dclic-mn-08-connaitre-les-canaux-et-methodes-diffusion.png",
            file: "",
            public: false
          },
          {
            visible: true,
            title: "09 Choisir les bons outils de production de contenus",
            issuer: "Organisation internationale de la Francophonie (OIF)",
            program: "D-CLIC, Marketing numérique",
            session: "Session mai 2026",
            date: "10 juin 2026",
            image: "Assets/certifs/dclic-mn-09-choisir-les-bons-outils-production-contenus.png",
            file: "",
            public: false
          },
          {
            visible: true,
            title: "10 Savoir produire un contenu de marketing numérique",
            issuer: "Organisation internationale de la Francophonie (OIF)",
            program: "D-CLIC, Marketing numérique",
            session: "Session mai 2026",
            date: "22 juin 2026",
            image: "Assets/certifs/dclic-mn-10-produire-un-contenu-marketing-numerique.png",
            file: "",
            public: false
          },
          {
            visible: true,
            title: "11 Analyser des indicateurs",
            issuer: "Organisation internationale de la Francophonie (OIF)",
            program: "D-CLIC, Marketing numérique",
            session: "Session mai 2026",
            date: "23 juin 2026",
            image: "Assets/certifs/dclic-mn-11-analyser-des-indicateurs.png",
            file: "",
            public: false
          },
          {
            visible: true,
            title: "12 Savoir faire de la veille",
            issuer: "Organisation internationale de la Francophonie (OIF)",
            program: "D-CLIC, Marketing numérique",
            session: "Session mai 2026",
            date: "23 juin 2026",
            image: "Assets/certifs/dclic-mn-12-savoir-faire-de-la-veille.png",
            file: "",
            public: false
          }
        ]
      },
      {
        id: "dclic-gestion-projet-360",
        displayMode: "grid",
        title_fr: "D. D-CLIC, Gestion de projet marketing 360°",
        title_en: "D. D-CLIC, 360° Marketing Project Management",
        subtitle_fr: "Organisation internationale de la Francophonie — session septembre 2026",
        subtitle_en: "Organisation internationale de la Francophonie — September 2026 session",
        items: [
          {
            visible: true,
            title: "Auditer la marque et définir sa stratégie",
            issuer: "Organisation internationale de la Francophonie (OIF)",
            program: "D-CLIC, Gestion de projet marketing 360°",
            session: "Session septembre 2026",
            date: "29 sept. 2026",
            image: "Assets/certifs/dclic-360-01-auditer-la-marque-et-definir-sa-strategie.png",
            file: "",
            public: false
          },
          {
            visible: true,
            title: "Orchestrer une campagne 360° et événementielle",
            issuer: "Organisation internationale de la Francophonie (OIF)",
            program: "D-CLIC, Gestion de projet marketing 360°",
            session: "Session septembre 2026",
            date: "23 oct. 2026",
            image: "Assets/certifs/dclic-360-02-orchestrer-une-campagne-360-et-evenementielle.png",
            file: "",
            public: false
          },
          {
            visible: true,
            title: "Piloter la performance et le reporting",
            issuer: "Organisation internationale de la Francophonie (OIF)",
            program: "D-CLIC, Gestion de projet marketing 360°",
            session: "Session septembre 2026",
            date: "2 nov. 2026",
            image: "Assets/certifs/dclic-360-03-piloter-la-performance-et-le-reporting.png",
            file: "",
            public: false
          }
        ]
      }
    ]
  }
};
