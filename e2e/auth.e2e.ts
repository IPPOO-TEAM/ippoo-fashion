import { test, expect } from "@playwright/test";

/**
 * Tests E2E du système d'authentification IPPOO FASHION
 *
 * Ces tests valident les flux complets utilisateur :
 * - Inscription
 * - Connexion
 * - Déconnexion
 * - Protection des routes
 * - Permissions par rôle
 */

test.describe("Authentification", () => {
  test.beforeEach(async ({ page, context }) => {
    // Clear localStorage avant chaque test
    await context.clearCookies();
    await page.goto("/");
    await page.evaluate(() => {
      localStorage.clear();
    });
  });

  test("peut s'inscrire avec un nouveau compte", async ({ page }) => {
    // Naviguer vers la page de connexion
    await page.goto("/login?mode=register");

    // Attendre que le formulaire soit visible
    await expect(page.locator("h2")).toContainText("Créer votre compte");

    // Remplir le formulaire d'inscription
    const email = `test-${Date.now()}@ippoo.com`;
    await page.fill('input[type="text"]', "Test User E2E");
    await page.fill('input[type="email"]', email);
    await page.fill('input[type="password"]', "TestPass123");

    // Accepter les conditions
    await page.check('input[type="checkbox"]#terms');

    // Soumettre
    await page.click('button:has-text("Créer mon compte")');

    // Vérifier redirection vers accueil
    await expect(page).toHaveURL("/");

    // Vérifier que l'utilisateur est connecté (ex: présence d'un menu profil)
    // await expect(page.locator('[data-testid="user-menu"]')).toBeVisible();
  });

  test("peut se connecter avec un compte existant", async ({ page }) => {
    // Utiliser le compte admin par défaut
    await page.goto("/login");

    await expect(page.locator("h2")).toContainText("Bon retour parmi nous");

    await page.fill('input[type="email"]', "admin@ippoo.com");
    await page.fill('input[type="password"]', "admin123");

    await page.click('button:has-text("Se connecter")');

    // Attendre redirection
    await expect(page).toHaveURL("/");
  });

  test("affiche une erreur avec un mauvais mot de passe", async ({ page }) => {
    await page.goto("/login");

    await page.fill('input[type="email"]', "admin@ippoo.com");
    await page.fill('input[type="password"]', "wrongpassword");

    await page.click('button:has-text("Se connecter")');

    // Vérifier qu'une erreur est affichée
    await expect(page.locator('text=Mot de passe incorrect')).toBeVisible();
  });

  test("peut se déconnecter", async ({ page }) => {
    // Connexion
    await page.goto("/login");
    await page.fill('input[type="email"]', "admin@ippoo.com");
    await page.fill('input[type="password"]', "admin123");
    await page.click('button:has-text("Se connecter")');
    await page.waitForURL("/");

    // Naviguer vers le profil
    await page.goto("/profile");

    // Cliquer sur déconnexion
    await page.click('button:has-text("Déconnexion")');

    // Vérifier redirection vers accueil
    await expect(page).toHaveURL("/");
  });
});

test.describe("Protection des routes", () => {
  test("redirige vers /login si on accède à /profile sans auth", async ({ page }) => {
    await page.goto("/profile");

    // Devrait être redirigé vers login
    await expect(page).toHaveURL("/login");
  });

  test("redirige vers /admin/login si on accède à /admin sans auth", async ({ page }) => {
    await page.goto("/admin");

    // Devrait être redirigé vers admin login
    await expect(page).toHaveURL("/admin/login");
  });

  test("admin peut accéder au back-office", async ({ page }) => {
    // Connexion admin
    await page.goto("/admin/login");
    await page.fill('input[type="email"]', "admin@ippoo.com");
    await page.fill('input[type="password"]', "admin123");
    await page.click('button[type="submit"]');

    // Attendre redirection vers dashboard admin
    await page.waitForURL("/admin");

    // Vérifier qu'on est sur le dashboard admin
    await expect(page.locator('h1:has-text("Dashboard")')).toBeVisible();
  });

  test("vendeur peut accéder au dashboard vendeur", async ({ page }) => {
    // Connexion vendeur
    await page.goto("/login");
    await page.fill('input[type="email"]', "vendeur@ippoo.com");
    await page.fill('input[type="password"]', "vendeur123");
    await page.click('button:has-text("Se connecter")');
    await page.waitForURL("/");

    // Accéder au dashboard vendeur
    await page.goto("/vendeur/dashboard");

    // Vérifier accès autorisé
    await expect(page.locator('text=Vue d\'ensemble')).toBeVisible();
  });

  test("client ne peut PAS accéder au dashboard vendeur", async ({ page }) => {
    // Créer et connecter un compte client
    const email = `client-${Date.now()}@ippoo.com`;
    await page.goto("/login?mode=register");

    await page.fill('input[type="text"]', "Client Test");
    await page.fill('input[type="email"]', email);
    await page.fill('input[type="password"]', "ClientPass123");
    await page.check('input[type="checkbox"]#terms');
    await page.click('button:has-text("Créer mon compte")');
    await page.waitForURL("/");

    // Tenter d'accéder au dashboard vendeur
    await page.goto("/vendeur/dashboard");

    // Devrait afficher "Accès refusé"
    await expect(page.locator('h1:has-text("Accès refusé")')).toBeVisible();
  });
});

test.describe("Routes Rencontre", () => {
  test("page d'accueil Rencontre est publique", async ({ page }) => {
    await page.goto("/rencontre");

    // Ne devrait PAS être redirigé
    await expect(page).toHaveURL("/rencontre");
    await expect(page.locator('text=IPPOO')).toBeVisible();
  });

  test("dashboard Rencontre nécessite authentification", async ({ page }) => {
    await page.goto("/rencontre/dashboard");

    // Devrait être redirigé vers connexion
    await expect(page).toHaveURL("/rencontre/connexion");
  });

  test("utilisateur connecté peut accéder au matching", async ({ page }) => {
    // Connexion
    await page.goto("/login");
    await page.fill('input[type="email"]', "admin@ippoo.com");
    await page.fill('input[type="password"]', "admin123");
    await page.click('button:has-text("Se connecter")');
    await page.waitForURL("/");

    // Accéder au matching
    await page.goto("/rencontre/matching");

    // Devrait afficher la page de matching (pas de redirection)
    await expect(page).toHaveURL("/rencontre/matching");
  });
});
