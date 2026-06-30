# Open Note

Bloc-notes en ligne gratuit et open source. Simple, rapide et minimaliste pour écrire, organiser et retrouver vos notes depuis un navigateur.

## Fonctionnalités

- Création, édition et suppression de notes
- Sauvegarde automatique dans le navigateur (`localStorage`)
- Recherche par titre ou contenu
- Notes épinglées et tri par date de modification
- Édition Markdown avec barre de formatage
- Mode lecture sans distraction
- Export Markdown et texte brut
- Interface responsive (desktop et mobile)
- Aucun compte requis

## Stack technique

- [Next.js](https://nextjs.org/) 15 (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [React Markdown](https://github.com/remarkjs/react-markdown)
- [Lucide](https://lucide.dev/) (icônes)
- CSS Modules

## Démarrage local

### Prérequis

- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/djamdeen/open_note.git
cd open_note
npm install
```

### Développement

```bash
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

### Build de production

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## Déploiement sur Vercel

1. Pousser le dépôt sur GitHub
2. Importer le projet sur [vercel.com](https://vercel.com)
3. Laisser les paramètres par défaut (framework Next.js détecté automatiquement)
4. Déployer

Aucune variable d'environnement n'est requise pour la version actuelle.

## Structure du projet

```
src/
├── app/              # Pages Next.js
├── components/       # Composants UI
├── hooks/            # Logique client (notes, responsive)
├── lib/              # Utilitaires (stockage, export, formatage)
└── types/            # Types TypeScript
```

## Contribuer

Les contributions sont les bienvenues.

1. Forker le dépôt
2. Créer une branche (`git checkout -b feature/ma-fonctionnalite`)
3. Commiter vos changements (`git commit -m "Ajout de ma fonctionnalité"`)
4. Pousser la branche (`git push origin feature/ma-fonctionnalite`)
5. Ouvrir une Pull Request

Dépôt : [github.com/djamdeen/open_note](https://github.com/djamdeen/open_note)

## Contact

**Djamal Madougou** — [djamal.madougou@gmail.com](mailto:djamal.madougou@gmail.com)

## Licence

Ce projet est publié sous licence [MIT](./LICENSE).
