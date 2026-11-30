# Projet : portfolio freelance de Fy

Portfolio personnel de Fy, développeur full-stack freelance basé à Antananarivo (UTC+3). Site sobre, sombre et calme (« Nuit »). Ton du contenu : première personne (« je »), sobre, direct. Ce n'est pas un site d'agence.

Règle d'or : si un élément n'aide pas le client à comprendre qui est Fy ou à le contacter, on ne l'ajoute pas.

## Stack (ne pas dévier sans demander)

- Next.js 16 (App Router), TypeScript strict, Node 26
- Tailwind CSS v4 : tokens uniquement dans `src/app/globals.css` (`@theme`), pas de `tailwind.config.js`
- next-intl, locales `fr` (défaut) et `en`. La langue est lue via `next/root-params` dans `src/i18n/request.ts`. Ne jamais utiliser `setRequestLocale` (déprécié).
- Motion (`motion/react`) pour les animations
- Police Outfit via `next/font` (300, 400, 500)
- Site 100 % statique en V1 : pas de base de données, pas d'API

## Conventions

- Server Components par défaut. `"use client"` uniquement si nécessaire, le plus bas possible dans l'arbre.
- Un composant par fichier, export nommé, PascalCase.
- Aucun texte en dur dans les composants : tout passe par `messages/fr.json` et `messages/en.json` (mettre les deux à jour ensemble).
- Données non traduites dans `src/data/`, typées. Jamais de `any`.
- Aucune couleur en dur : uniquement les tokens (`bg-surface`, `text-faint`…). La palette Tailwind par défaut est désactivée.
- Animations : uniquement `transform` et `opacity`. Courbe par défaut : `ease-smooth`. Respecter le mouvement réduit.
- Accessibilité : HTML sémantique, focus visible, contraste AA.
- Ne jamais inventer de chiffres, témoignages ou résultats clients : utiliser `[À COMPLÉTER]`.

## Commandes

- `npm run dev`, `npm run build`
- Avant de terminer une tâche, lancer : `npm run format`, `npm run lint`, `npm run typecheck`, `npm run build`. Tout doit passer, lint à zéro avertissement.
- Vérifier que les pages `/[locale]` restent statiques (●) dans la sortie du build.

## Git

- Ne jamais commiter ni pousser : Fy s'en charge.
- Ne jamais travailler sur `main`.

## Documentation

- Architecture : `docs/ARCHITECTURE.md`. Décisions : `docs/adr/`. À lire avant tout changement structurel, et à mettre à jour si une décision change.
- Si une API récente (Next 16, Tailwind v4, Motion, next-intl) est incertaine, le signaler plutôt que d'inventer.

## Fin de tâche

Terminer par un résumé court : fichiers modifiés, choix techniques et pourquoi, et ce que Fy doit vérifier dans le navigateur.
