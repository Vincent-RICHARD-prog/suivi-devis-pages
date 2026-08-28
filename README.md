# Suivi devis — microsite d’information

Ce projet publie trois pages publiques destinées au paramétrage Google OAuth du démonstrateur Suivi devis :

- `/` : présentation du démonstrateur ;
- `/confidentialite` : politique de confidentialité ;
- `/conditions-utilisation` : conditions d’utilisation.

L’application elle-même reste hébergée à l’adresse `https://offer-follow-up.lovable.app/`.

## Déploiement avec Coolify

1. Verser ce projet dans un dépôt GitHub privé ou public.
2. Dans Coolify, créer une nouvelle ressource à partir de ce dépôt.
3. Choisir la construction par `Dockerfile`.
4. Déclarer le domaine `https://suividevis.gentleimmo.com`.
5. Utiliser le port interne `3000` si Coolify ne le détecte pas automatiquement.
6. Ne créer aucune variable d’environnement : le site n’en utilise pas.
7. Déployer, puis vérifier les trois URL en navigation privée.

## Vérifications locales

```bash
npm ci
npm run lint
npm run build
PORT=3000 node dist/standalone/server.js
```

Le site ne contient aucun secret, aucune connexion à une base et aucun script de suivi.
