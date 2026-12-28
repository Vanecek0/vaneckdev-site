# vaneckdev.net

Website for VaneckDev Android apps. Symfony renders the pages, `static-site:generate` turns them into
HTML and GitHub Actions deploys the result to GitHub Pages on every push to `main`.

## Development

```bash
cp .env.dist .env
composer install
npm install
symfony serve -d
npm run dev
```

`npm run build && composer export` writes the finished site to `build/`. Run `vendor/bin/phpunit` before pushing.

## Where things are

| What | Where |
|---|---|
| Support email | `SUPPORT_EMAIL` in `.env`, on GitHub the `SUPPORT_EMAIL` Actions secret |
| Apps, languages, legal details | `config/packages/site.yaml` |
| Texts | `translations/messages.{cs,sk,en}.yaml` |
| Privacy policies and terms | `templates/legal/{cs,sk,en}/` |
| Colors, type sizes, spacing | `assets/styles/` |

The Puff Tracker smoke is based on [Smoke from a chimney](https://freesvg.org/smoke-from-a-chimney) (CC0).

## Add an app

1. Add it to `apps` in `config/packages/site.yaml`. It gets a small card on the homepage.
2. Add its ID to both lists in `src/Controller/AppController.php`.
3. Create `templates/pages/<id>.html.twig`, the legal texts and the translations under `<id>`.
4. Put its icon and screenshots in `assets/images/<id>/`.
