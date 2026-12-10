# SANLE ANTIVIRUS — Site web

Landing page statique de SANLE ANTIVIRUS, prête à être déployée sur Render depuis GitHub.

## Déploiement Render avec GitHub

1. Créez un dépôt GitHub vide, par exemple `sanle-antivirus-site`.
2. Dans ce dossier `website`, initialisez Git puis envoyez le contenu :

```bash
git init
git add .
git commit -m "Prepare SANLE antivirus website"
git branch -M main
git remote add origin https://github.com/VOTRE_COMPTE/sanle-antivirus-site.git
git push -u origin main
```

3. Dans Render, choisissez **New + → Static Site**.
4. Connectez votre dépôt GitHub `sanle-antivirus-site`.
5. Render détectera `render.yaml`. Laissez la commande de build vide et le dossier publié sur `.`.
6. Cliquez sur **Create Static Site**.

Les fichiers Windows et Linux sont déjà dans `downloads/` et seront servis par le site.
