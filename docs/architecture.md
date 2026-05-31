# Architecture MVP - The Goose Solutions

## Objectif

Livrer un MVP qui vend un service d’intégration IA avant de construire un SaaS complet. L’application actuelle est une vitrine fonctionnelle statique qui démontre le produit cible: site marketing, portail client et portail admin interne.

## Frontend

- Next.js App Router
- React
- TypeScript
- CSS global maison
- Routes marketing publiques
- Routes `/app/*` pour le portail client
- Route `/admin` pour le portail interne

## Backend cible

Pour la prochaine phase:

- Supabase ou Firebase pour auth et base de données
- PostgreSQL comme source principale
- Stripe pour abonnements
- OpenAI API pour génération/résumé/suggestions
- GoHighLevel possible comme CRM principal
- Make/Zapier pour connexions rapides
- Google Calendar, Gmail/Outlook, SMS provider, formulaires web

## Data model cible

- `users`: membres clients et admins
- `companies`: entreprises clientes
- `leads`: prospects capturés
- `conversations`: fils de conversations
- `messages`: messages entrants/sortants
- `appointments`: rendez-vous
- `automations`: workflows configurés
- `reviews`: avis et demandes d’avis
- `reports`: rapports hebdo/mensuels
- `integrations`: connexions outils
- `subscriptions`: forfaits et paiements
- `support_requests`: demandes support client

## Limites MVP

- Données statiques de démonstration.
- Pas encore d’auth réelle.
- Pas encore de base de données.
- Pas encore d’envoi SMS/courriel.
- L’objectif est de vendre, démontrer, cadrer le produit et accélérer les premières installations client.

## Prochaine phase technique

1. Ajouter auth Supabase.
2. Remplacer les données statiques par PostgreSQL.
3. Ajouter Server Actions pour leads, démos et support.
4. Connecter Stripe.
5. Ajouter webhooks Make/GoHighLevel.
6. Ajouter assistants OpenAI pour réponses suggérées, résumés et rapports.
