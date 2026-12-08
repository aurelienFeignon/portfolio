import { defineConfig, devices } from '@playwright/test'

// Le service `e2e` cible le service `web` par le réseau Docker interne. La
// variable permet de viser une autre origine (build de production en P1-13, CI).
// Ce qui exige une scène MONTÉE : joué par les deux moteurs qui en montent une, sur ordinateur.
const SCENE_MOUNTED = '**/profiles/scene-mounted/**/*.spec.ts'

const baseURL = process.env['PLAYWRIGHT_BASE_URL'] ?? 'http://web:3000'

export default defineConfig({
  testDir: './tests/e2e',
  // P10-09 : même garde-fou que vitest — aucun e-mail réel depuis la suite.
  globalSetup: './tests/setup/no-production-mailjet.ts',
  // Artefacts dans des dossiers ignorés par Git (P1-08).
  outputDir: './test-results',
  fullyParallel: true,
  // Un `test.only` oublié ne doit pas faire passer une CI en vert sur trois tests.
  forbidOnly: !!process.env['CI'],
  retries: process.env['CI'] ? 1 : 0,
  reporter: process.env['CI']
    ? [['github'], ['html', { outputFolder: 'playwright-report', open: 'never' }]]
    : [['list'], ['html', { outputFolder: 'playwright-report', open: 'never' }]],
  use: {
    baseURL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  // Les cinq profils de `testing-strategy.md` §4.7. Ils sont déclarés dès
  // maintenant, même si certains n'ont encore qu'un test : un profil qui
  // n'existe pas ne sera jamais ajouté au moment où il servirait.
  //
  // Découpage des fichiers :
  //   tests/e2e/shared/**    parcours communs, joués par tous les profils qui
  //                          disposent de JavaScript
  //   tests/e2e/profiles/X/  ce qui n'a de sens que pour le profil X
  //   tests/e2e/profiles/scene-mounted/
  //                          ce qui exige une scène MONTÉE, joué sous les deux
  //                          moteurs qui en montent une : Chromium et WebKit
  //                          (P7-05 — `focusVisible` ne se juge que sous WebKit),
  //                          tous deux sur ordinateur : un téléphone n'a pas de
  //                          carte (D16), WebKit est donc joué en `desktop-webkit`
  //
  // Sans ce découpage, un test propre à un profil s'exécute dans tous les autres
  // et passe pour de mauvaises raisons — constaté au premier essai (P1-08).
  projects: [
    {
      name: 'desktop-chromium',
      // Ce profil porte aussi ce qui ne dépend d'aucun profil — une assertion
      // sur une réponse HTTP, par exemple. La jouer quatre fois donnerait quatre
      // fois le même résultat.
      testMatch: [
        '**/shared/**/*.spec.ts',
        '**/profiles/desktop-chromium/**/*.spec.ts',
        SCENE_MOUNTED,
      ],
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
    },
    {
      name: 'mobile-safari',
      // ⭐ **Le seul profil qui n'avait pas de dossier propre** — sans
      // conséquence tant qu'aucun parcours n'était spécifiquement mobile. P4-11
      // en écrit un : le responsive se mesure sur des largeurs émulées depuis
      // `desktop-chromium`, mais un **moteur** différent, avec sa barre d'outils
      // et son `devicePixelRatio`, ne se simule pas par un `setViewportSize`.
      // ⭐ D16 : sous 60rem, AUCUNE scène — ce profil prouve qu'elle n'y coûte rien
      // (`profiles/mobile-safari/no-scene.spec.ts`), il ne la monte plus.
      testMatch: ['**/shared/**/*.spec.ts', '**/profiles/mobile-safari/**/*.spec.ts'],
      use: { ...devices['iPhone 14'] },
    },
    {
      // Le moteur de Safari avec une scène montée : depuis D16, seul un ordinateur en a une.
      // Ce profil reprend ce que `mobile-safari` portait de `scene-mounted/` — sans lui, plus
      // rien ne jouerait la scène sous WebKit (P7-05 : `focusVisible`).
      name: 'desktop-webkit',
      testMatch: [SCENE_MOUNTED],
      use: { ...devices['Desktop Safari'], viewport: { width: 1440, height: 900 } },
    },
    {
      // Prouve CF-12 : le portfolio reste entièrement utilisable sans WebGL.
      // La neutralisation est faite par un script d'initialisation injecté avant
      // tout script de page (voir `tests/e2e/support/test.ts`), et non par un
      // drapeau de lancement : un drapeau peut laisser SwiftShader répondre.
      name: 'no-webgl',
      testMatch: ['**/shared/**/*.spec.ts', '**/profiles/no-webgl/**/*.spec.ts'],
      use: { ...devices['Desktop Chrome'] },
      metadata: { disableWebGL: true },
    },
    {
      // Prouve que le contenu et, plus tard, le formulaire CV existent sans JS.
      // Ne joue pas les parcours communs : l'audit axe injecte et exécute un
      // script dans la page, ce qui est par construction impossible ici.
      name: 'no-js',
      testMatch: '**/profiles/no-js/**/*.spec.ts',
      use: { ...devices['Desktop Chrome'], javaScriptEnabled: false },
    },
    {
      name: 'reduced-motion',
      testMatch: ['**/shared/**/*.spec.ts', '**/profiles/reduced-motion/**/*.spec.ts'],
      // `reducedMotion` est une option de contexte, pas une option de test : le
      // placer directement dans `use` compile en apparence mais ne s'applique
      // pas (erreur de type relevée au build de production, P1-13).
      use: { ...devices['Desktop Chrome'], contextOptions: { reducedMotion: 'reduce' } },
    },
  ],
})
