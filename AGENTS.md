# Contexte & Règles du Projet — Portfolio Officiel de Deniz YALCINKAYA

Ce fichier sert de **mémoire partagée entre tes deux PC** via GitHub. Dès que tu ouvres ce dépôt dans Antigravity sur un autre ordinateur, l'agent lit automatiquement ces instructions et reprend exactement là où le projet en est.

---

## 1. Identité & Cadre Académique / Entreprise
- **Propriétaire** : **YALCINKAYA Deniz**, 20 ans.
- **Formation** : **BUT 3 GEII — Parcours Automatisme et Informatique Industrielle (AII)** à l'**IUT de Toulon** (Campus de La Garde, 2024–2027).
- **Alternance** : **Naval Group — Site de Toulon (Base navale de Toulon)**, Département **2EA** (*Production Électricité, Électronique et Automatisme*), Service **Électronique Système de Plateforme** (MCO Bâtiments de surface & Sous-marins : FDI, FLF Aconit, CMT Andromède, SNA Rubis).
- **Encadrement** : Tuteur entreprise **M. Christophe MEISSONIER** · Tutrice universitaire **Mme Sylvia LE BEUX**.
- **Contact** : `deniz233@outlook.fr` · CV PDF inclus dans `public/docs/CV_YALCINKAYA_Deniz.pdf`.

---

## 2. Garde-fou Sûreté & Confidentialité Naval Group (`PUBLIC`) — STRICT
- **INTERDICTION ABSOLUE** d'ajouter ou publier les organigrammes internes de Naval Group (diapositives 11–12 de la soutenance), les noms/initiales des responsables de services/départements autres que *M. Christophe MEISSONIER*, ou toute mention juridique interne de pied de slide.
- Seules les **25 preuves techniques allow-listées** extraites dans `public/images/preuves/` et les informations publiques sont autorisées.

---

## 3. Stack, Design System & Commandes Windows
- **Stack** : Vite 6 + React 19 + TypeScript 5 + Tailwind CSS v3.4 + Framer Motion + Three.js + Lucide Icons.
- **Routage** : SPA par hash (`src/hooks/usePortfolioRoute.ts`) : `#/accueil`, `#/projets`, `#/projets/<id>`, `#/competences`, `#/competences/<acCode>`, `#/projets-perso`, `#/contact`. `vite.config.ts` utilise `base: './'`.
- **Direction Artistique (référence `torquestudio.es`)** :
  - Fond `#070504`, mesh magma/cuivre/ambre (`--m1` à `--m5`, `--gold: #e2c08a`), grain SVG fractal, plaques `.svc-plaque`, cartes `.glass`, bordures `.plaque-ring`, cartes extensibles `.crow.sl`, navigation flottante `.nav.pill`.
  - **Hero 3D (`src/components/hero/Hero3DScene.tsx`)** : **Module carte électronique PCB 3D « DY · GEII »** (puce QFP gravée, pistes cuivre animées, dissipateur 6 ailettes, condensateurs, GPIO 2×6, quartz, LEDs d'état) avec 4 finitions PBR au clic (`01 · PCB Cuivre & Or`, `02 · Acier Naval Brossé`, `03 · Carbone Industriel`, `04 · Verre Ambré`) + fallback Canvas 2D.
  - **Logo IUT GEII** : `public/images/logogeii.png` (PNG détouré sans fond blanc).
- **Windows PowerShell** : utiliser `npm.cmd` et `npx.cmd` (`npm.ps1` est bloqué par la politique d'exécution PowerShell), ou lancer le site en double-cliquant sur `Ouvrir_Portfolio.bat`.

---

## 4. Règles Métier & Précisions Techniques Validées (Ne pas mélanger !)

1. **Séparation stricte `SAÉ 4.01` vs `Projets Perso`** :
   - **`SAÉ 4.01 — Supervision Énergétique Shelly EM & LabView`** (`sae-shelly-em` dans `Projets & Alternance`) :
     - Objectif réel : mesurer la puissance sur **2 appareils quelconques (`Puissance 1` et `Puissance 2`, ex. `12.17 W` / `12.11 W`, tension `242.82 V`)** grâce aux 2 pinces du Shelly EM, avec double visualisation : **interface web HTTP Shelly EM (`192.168.7.225`)** et **LabView pour un usage en automatisme**.
     - Utilise son propre schéma 5 blocs (`src/components/schematics/Sae401ShellySchematic.tsx`) et les 2 captures `sae401-shelly-em-ui.png` / `sae401-labview-vi-http.png`.
     - **Ne jamais associer la SAÉ 4.01** aux panneaux solaires, au boîtier de protection solaire, au tableau électrique maison ou à l'afficheur ESP32.
   - **`Projets Perso`** (`perso-afficheur-esp32` & `perso-photovoltaique-3kw`) :
     - **Chaîne solaire 3 kW** : 6 panneaux photovoltaïques au sol → courant continu (**DC**) vers un **micro-onduleur à 6 voies** → sortie **AC** jusqu'au **boîtier de protection solaire IP65** (différentiel, disjoncteur C20, parafoudre) → tableau / gros disjoncteur principal.
     - **Chaîne mesure & affichage** : **2 pinces ampèremétriques** (*Pince 1* sur la phase d'arrivée du boîtier de protection solaire, *Pince 2* sur la phase d'arrivée du gros disjoncteur principal) → le **Shelly EM** reçoit les données des 2 pinces et les renvoie par **requêtes HTTP sur le réseau local de la maison** → le **boîtier ESP32 imprimé en 3D est branché sur le secteur dans le salon** et se connecte en **Wi-Fi** pour récupérer ces mesures et afficher `RÉSEAU (W)`, `SOLAIRE (W)`, `CONSO J (kWh)` sur **écran I2C** + **3 LEDs indicatrices**.
     - 4 photos terrain réelles dans `public/images/perso/` : `pv-installation-3kw.jpg`, `coffret-protection-solaire.jpg`, `shelly-em-disjoncteur.jpg`, `esp32-afficheur-solaire.jpg`.

---

## 5. Routine de travail multi-PC (GitHub)
- **En arrivant sur un PC** : exécuter `git pull` avant toute modification.
- **Avant de quitter un PC** : vérifier `npm.cmd run build`, puis exécuter `git add .`, `git commit -m "..."`, `git push`.
- Ne jamais modifier `CONTACT_LINKS` sans vérifier que l'e-mail principal reste `deniz233@outlook.fr` (sauf demande explicite).
