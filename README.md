# Portfolio Officiel — YALCINKAYA Deniz (BUT 3 GEII · Parcours AII)

Portfolio professionnel et universitaire (IUT de Toulon · Alternance Naval Group Toulon), réalisé avec Vite, React, TypeScript, Tailwind CSS, Framer Motion et Three.js.

## Lancer le site sur ce PC

### Option rapide (Windows)
Double-cliquez sur **`Ouvrir_Portfolio.bat`** (lance le serveur local sur `http://127.0.0.1:4173` et ouvre votre navigateur).

### Option terminal PowerShell
*(Utiliser `npm.cmd` / `npx.cmd` sous Windows si `npm.ps1` est bloqué)*

```powershell
# Installer les dépendances (première fois uniquement sur un nouveau PC)
npm.cmd install

# Lancer le serveur de développement (hot reload)
npm.cmd run dev

# Compiler le build de production (dossier dist/)
npm.cmd run build

# Prévisualiser le build de production
npm.cmd run preview -- --port 4173 --host 127.0.0.1
```

---

## Travailler sur vos 2 PC (PC fixe + PC portable)

### 1. Première installation sur le 2e PC portable
Assurez-vous d'avoir installé **Node.js LTS** et **Git** (puis connectez votre compte GitHub avec `gh auth login` ou Git Credential Manager), puis exécutez :

```powershell
git clone <URL_DE_VOTRE_DEPOT_PRIVE_GITHUB>
cd portfolio-deniz-yalcinkaya
npm.cmd install
```

Ouvrez ensuite le dossier `portfolio-deniz-yalcinkaya` dans **Antigravity** sur le PC portable : le fichier **`AGENTS.md`** à la racine du projet est lu automatiquement pour retrouver tout le contexte du site, les règles métier et les contraintes de sûreté Naval Group.

### 2. Routine quotidienne entre les 2 PC

**Quand vous arrivez sur un PC (avant de modifier) :**
```powershell
git pull
```

**Quand vous avez fini vos modifications sur un PC :**
```powershell
npm.cmd run build
git add .
git commit -m "Description de la modification"
git push
```
