// Critical/layout components (eager)
import { ProtectedAdminLayout } from "./components/ProtectedAdminLayout";
import { RencontreLayout } from "./pages/rencontre/RencontreLayout";
import { LayoutCompact as Layout } from "./components/LayoutCompact";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";

import React from "react";
import { createBrowserRouter } from "react-router";

// Retry wrapper for dynamic imports: when Vite's dev server rotates module URLs
// (HMR / restart), the cached chunk URL 404s. We retry once and, if still failing,
// force a hard reload so the browser fetches the new manifest.
function withRetry<T>(loader: () => Promise<T>): () => Promise<T> {
  return async () => {
    try {
      return await loader();
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      const isChunkError =
        message.includes("Failed to fetch dynamically imported module") ||
        message.includes("Importing a module script failed") ||
        message.includes("error loading dynamically imported module");
      if (!isChunkError) throw err;
      try {
        await new Promise((r) => setTimeout(r, 200));
        return await loader();
      } catch {
        if (typeof window !== "undefined") {
          const key = "__chunkReloadAt";
          const last = Number(sessionStorage.getItem(key) || 0);
          if (Date.now() - last > 5000) {
            sessionStorage.setItem(key, String(Date.now()));
            window.location.reload();
          }
        }
        throw err;
      }
    }
  };
}

// Hydration fallback for top-level lazy routes (shown during initial chunk fetch)
const HydrateFallback = () =>
  React.createElement(
    "div",
    {
      style: {
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#FAF7F2",
      },
    },
    React.createElement("div", {
      style: {
        width: 32,
        height: 32,
        border: "3px solid #D4523A",
        borderTopColor: "transparent",
        borderRadius: "50%",
        animation: "spin 0.8s linear infinite",
      },
    }),
  );

// Lazy-loaded page components
const AdminLoginLazy = withRetry(() => import("./pages/admin/AdminLogin").then(m => ({ Component: m.AdminLogin })));
const AdminDashboardLazy = withRetry(() => import("./pages/admin/AdminDashboard").then(m => ({ Component: m.AdminDashboard })));
const AdminProduitsLazy = withRetry(() => import("./pages/admin/AdminProduits").then(m => ({ Component: m.AdminProduits })));
const AdminCommandesLazy = withRetry(() => import("./pages/admin/AdminCommandes").then(m => ({ Component: m.AdminCommandes })));
const AdminBoutiquesLazy = withRetry(() => import("./pages/admin/AdminBoutiques").then(m => ({ Component: m.AdminBoutiques })));
const AdminUtilisateursLazy = withRetry(() => import("./pages/admin/AdminUtilisateurs").then(m => ({ Component: m.AdminUtilisateurs })));
const AdminContenuLazy = withRetry(() => import("./pages/admin/AdminContenu").then(m => ({ Component: m.AdminContenu })));
const AdminImportLazy = withRetry(() => import("./pages/admin/AdminImport").then(m => ({ Component: m.AdminImport })));
const AdminAuditLazy = withRetry(() => import("./pages/admin/AdminAudit").then(m => ({ Component: m.AdminAudit })));
const AdminAnalyticsLazy = withRetry(() => import("./pages/admin/AdminAnalytics").then(m => ({ Component: m.AdminAnalytics })));
const AdminParametresLazy = withRetry(() => import("./pages/admin/AdminParametres").then(m => ({ Component: m.AdminParametres })));
const AdminPageBuilderLazy = withRetry(() => import("./pages/admin/AdminPageBuilder").then(m => ({ Component: m.AdminPageBuilder })));
const AdminMediaLibraryLazy = withRetry(() => import("./pages/admin/AdminMediaLibrary").then(m => ({ Component: m.AdminMediaLibrary })));
const AdminPubliciteLazy = withRetry(() => import("./pages/admin/AdminPublicite").then(m => ({ Component: m.AdminPublicite })));
const MarketplaceLazy = withRetry(() => import("./pages/Marketplace").then(m => ({ Component: m.Marketplace })));
const RelookingLazy = withRetry(() => import("./pages/Relooking").then(m => ({ Component: m.Relooking })));
const MusiquesLazy = withRetry(() => import("./pages/Musiques").then(m => ({ Component: m.Musiques })));
const LunettesLazy = withRetry(() => import("./pages/Lunettes").then(m => ({ Component: m.Lunettes })));
const LunettesCategoryLazy = withRetry(() => import("./pages/LunettesCategory").then(m => ({ Component: m.LunettesCategory })));
const LunettesProductDetailLazy = withRetry(() => import("./pages/LunettesProductDetail").then(m => ({ Component: m.LunettesProductDetail })));
const GenerationsLazy = withRetry(() => import("./pages/Generations").then(m => ({ Component: m.Generations })));
const FemmesFortesLazy = withRetry(() => import("./pages/FemmesFortes").then(m => ({ Component: m.FemmesFortes })));
const MagazinesLazy = withRetry(() => import("./pages/Magazines").then(m => ({ Component: m.Magazines })));
const NouveauNeLazy = withRetry(() => import("./pages/NouveauNe").then(m => ({ Component: m.NouveauNe })));
const FemmesEnceintesLazy = withRetry(() => import("./pages/FemmesEnceintes").then(m => ({ Component: m.FemmesEnceintes })));
const DecorationLazy = withRetry(() => import("./pages/Decoration").then(m => ({ Component: m.Decoration })));
const CahierTendancesLazy = withRetry(() => import("./pages/CahierTendances").then(m => ({ Component: m.CahierTendances })));
const FormationStylismeLazy = withRetry(() => import("./pages/FormationStylisme").then(m => ({ Component: m.FormationStylisme })));
const MercerieLazy = withRetry(() => import("./pages/Mercerie").then(m => ({ Component: m.Mercerie })));
const SexeLazy = withRetry(() => import("./pages/Sexe").then(m => ({ Component: m.Sexe })));
const ClubIPPOOLazy = withRetry(() => import("./pages/ClubIPPOO").then(m => ({ Component: m.ClubIPPOO })));
const SportLazy = withRetry(() => import("./pages/Sport").then(m => ({ Component: m.Sport })));
const EspaceVendeurLazy = withRetry(() => import("./pages/EspaceVendeur").then(m => ({ Component: m.EspaceVendeur })));
const VendeurDashboardLazy = withRetry(() => import("./pages/VendeurDashboard").then(m => ({ Component: m.VendeurDashboard })));
const EditeurDashboardLazy = withRetry(() => import("./pages/EditeurDashboard").then(m => ({ Component: m.EditeurDashboard })));
const MouvementsLazy = withRetry(() => import("./pages/Mouvements").then(m => ({ Component: m.Mouvements })));
const ModeTherapieLazy = withRetry(() => import("./pages/ModeTherapie").then(m => ({ Component: m.ModeTherapie })));
const TransmissionLazy = withRetry(() => import("./pages/Transmission").then(m => ({ Component: m.Transmission })));
const RepresentationLazy = withRetry(() => import("./pages/Representation").then(m => ({ Component: m.Representation })));
const ConseilPersonnaliseLazy = withRetry(() => import("./pages/ConseilPersonnalise").then(m => ({ Component: m.ConseilPersonnalise })));
const EvolutionStyleLazy = withRetry(() => import("./pages/EvolutionStyle").then(m => ({ Component: m.EvolutionStyle })));
const SanteEsthetiqueLazy = withRetry(() => import("./pages/SanteEsthetique").then(m => ({ Component: m.SanteEsthetique })));
const EvenementielLazy = withRetry(() => import("./pages/Evenementiel").then(m => ({ Component: m.Evenementiel })));
const TraditionsDotLazy = withRetry(() => import("./pages/TraditionsDot").then(m => ({ Component: m.TraditionsDot })));
const RepriseSecondeVieLazy = withRetry(() => import("./pages/RepriseSecondeVie").then(m => ({ Component: m.RepriseSecondeVie })));
const EntretienVetementsLazy = withRetry(() => import("./pages/EntretienVetements").then(m => ({ Component: m.EntretienVetements })));
const DimensionCulturelleLazy = withRetry(() => import("./pages/DimensionCulturelle").then(m => ({ Component: m.DimensionCulturelle })));
const RencontreLazy = withRetry(() => import("./pages/Rencontre").then(m => ({ Component: m.Rencontre })));
const RencontreHomeLazy = withRetry(() => import("./pages/rencontre/RencontreHome").then(m => ({ Component: m.RencontreHome })));
const RencontreExplorerLazy = withRetry(() => import("./pages/rencontre/RencontreExplorer").then(m => ({ Component: m.RencontreExplorer })));
const RencontreMatchingLazy = withRetry(() => import("./pages/rencontre/RencontreMatching").then(m => ({ Component: m.RencontreMatching })));
const RencontreMessagerieLazy = withRetry(() => import("./pages/rencontre/RencontreMessagerie").then(m => ({ Component: m.RencontreMessagerie })));
const RencontreChatLazy = withRetry(() => import("./pages/rencontre/RencontreChat").then(m => ({ Component: m.RencontreChat })));
const RencontreProfilLazy = withRetry(() => import("./pages/rencontre/RencontreProfil").then(m => ({ Component: m.RencontreProfil })));
const RencontreMonProfilLazy = withRetry(() => import("./pages/rencontre/RencontreMonProfil").then(m => ({ Component: m.RencontreMonProfil })));
const RencontrePremiumLazy = withRetry(() => import("./pages/rencontre/RencontrePremium").then(m => ({ Component: m.RencontrePremium })));
const RencontreEvenementsLazy = withRetry(() => import("./pages/rencontre/RencontreEvenements").then(m => ({ Component: m.RencontreEvenements })));
const RencontreStoriesLazy = withRetry(() => import("./pages/rencontre/RencontreStories").then(m => ({ Component: m.RencontreStories })));
const RencontreDashboardLazy = withRetry(() => import("./pages/rencontre/RencontreDashboard").then(m => ({ Component: m.RencontreDashboard })));
const RencontreNotificationsLazy = withRetry(() => import("./pages/rencontre/RencontreNotifications").then(m => ({ Component: m.RencontreNotifications })));
const RencontreAboutLazy = withRetry(() => import("./pages/rencontre/RencontreAbout").then(m => ({ Component: m.RencontreAbout })));
const RencontreInscriptionLazy = withRetry(() => import("./pages/rencontre/RencontreInscription").then(m => ({ Component: m.RencontreInscription })));
const RencontreConnexionLazy = withRetry(() => import("./pages/rencontre/RencontreConnexion").then(m => ({ Component: m.RencontreConnexion })));
const RencontreRechercheLazy = withRetry(() => import("./pages/rencontre/RencontreRecherche").then(m => ({ Component: m.RencontreRecherche })));
const RencontreQuestionnairesLazy = withRetry(() => import("./pages/rencontre/RencontreQuestionnaires").then(m => ({ Component: m.RencontreQuestionnaires })));
const RencontreEchangesGuidesLazy = withRetry(() => import("./pages/rencontre/RencontreEchangesGuides").then(m => ({ Component: m.RencontreEchangesGuides })));
const RencontreAccompagnementLazy = withRetry(() => import("./pages/rencontre/RencontreAccompagnement").then(m => ({ Component: m.RencontreAccompagnement })));
const RencontreCommunautesLazy = withRetry(() => import("./pages/rencontre/RencontreCommunautes").then(m => ({ Component: m.RencontreCommunautes })));
const RencontreEditorialLazy = withRetry(() => import("./pages/rencontre/RencontreEditorial").then(m => ({ Component: m.RencontreEditorial })));
const RencontreFavorisLazy = withRetry(() => import("./pages/rencontre/RencontreFavoris").then(m => ({ Component: m.RencontreFavoris })));
const RencontreParametresLazy = withRetry(() => import("./pages/rencontre/RencontreParametres").then(m => ({ Component: m.RencontreParametres })));
const RencontreSecuriteLazy = withRetry(() => import("./pages/rencontre/RencontreSecurite").then(m => ({ Component: m.RencontreSecurite })));
const RencontreAideLazy = withRetry(() => import("./pages/rencontre/RencontreAide").then(m => ({ Component: m.RencontreAide })));
const RencontreVerificationLazy = withRetry(() => import("./pages/rencontre/RencontreVerification").then(m => ({ Component: m.RencontreVerification })));
const DaraDaraFoLazy = withRetry(() => import("./pages/DaraDaraFo").then(m => ({ Component: m.DaraDaraFo })));
const PromotionsLazy = withRetry(() => import("./pages/Promotions").then(m => ({ Component: m.Promotions })));
const JeuxLazy = withRetry(() => import("./pages/Jeux").then(m => ({ Component: m.Jeux })));
const CartesCadeauxLazy = withRetry(() => import("./pages/CartesCadeaux").then(m => ({ Component: m.CartesCadeaux })));
const JourDeMarcheLazy = withRetry(() => import("./pages/JourDeMarche").then(m => ({ Component: m.JourDeMarche })));
const PaiementLazy = withRetry(() => import("./pages/Paiement").then(m => ({ Component: m.Paiement })));
const RecompensesLazy = withRetry(() => import("./pages/Recompenses").then(m => ({ Component: m.Recompenses })));
const createBrowserRouterLazy = withRetry(() => import("react-router").then(m => ({ Component: m.createBrowserRouter })));
const ModeLazy = withRetry(() => import("./pages/Mode").then(m => ({ Component: m.Mode })));
const BeauteLazy = withRetry(() => import("./pages/Beaute").then(m => ({ Component: m.Beaute })));
const CouleursLazy = withRetry(() => import("./pages/Couleurs").then(m => ({ Component: m.Couleurs })));
const MariagesLazy = withRetry(() => import("./pages/Mariages").then(m => ({ Component: m.Mariages })));
const FemmesMamansLazy = withRetry(() => import("./pages/FemmesMamans").then(m => ({ Component: m.FemmesMamans })));
const ZenLazy = withRetry(() => import("./pages/Zen").then(m => ({ Component: m.Zen })));
const MarquesLazy = withRetry(() => import("./pages/Marques").then(m => ({ Component: m.Marques })));
const BlogLazy = withRetry(() => import("./pages/Blog").then(m => ({ Component: m.Blog })));
// Rubriques lifestyle communautaires
const DitesVotreVeriteLazy = withRetry(() => import("./pages/DitesVotreVerite").then(m => ({ Component: m.DitesVotreVerite })));
const HistoiresReellesLazy = withRetry(() => import("./pages/HistoiresReelles").then(m => ({ Component: m.HistoiresReelles })));
const LireEcouterLazy = withRetry(() => import("./pages/LireEcouter").then(m => ({ Component: m.LireEcouter })));
const PublicitesSpotsLazy = withRetry(() => import("./pages/PublicitesSpots").then(m => ({ Component: m.PublicitesSpots })));
const AccompagnementEmotionnelLazy = withRetry(() => import("./pages/AccompagnementEmotionnel").then(m => ({ Component: m.AccompagnementEmotionnel })));
const UniversMariageLazy = withRetry(() => import("./pages/UniversMariage").then(m => ({ Component: m.UniversMariage })));
const VieFutureExemplesLazy = withRetry(() => import("./pages/VieFutureExemples").then(m => ({ Component: m.VieFutureExemples })));
const RelationsAmourLazy = withRetry(() => import("./pages/RelationsAmour").then(m => ({ Component: m.RelationsAmour })));
const AssuranceProtectionLazy = withRetry(() => import("./pages/AssuranceProtection").then(m => ({ Component: m.AssuranceProtection })));
const CoteJubilatoireLazy = withRetry(() => import("./pages/CoteJubilatoire").then(m => ({ Component: m.CoteJubilatoire })));
const PodcastLazy = withRetry(() => import("./pages/Podcast").then(m => ({ Component: m.Podcast })));
const TissusLazy = withRetry(() => import("./pages/Tissus").then(m => ({ Component: m.Tissus })));
const MotifsLazy = withRetry(() => import("./pages/Motifs").then(m => ({ Component: m.Motifs })));
const ImprimesLazy = withRetry(() => import("./pages/Imprimes").then(m => ({ Component: m.Imprimes })));
const BoutiquesLazy = withRetry(() => import("./pages/Boutiques").then(m => ({ Component: m.Boutiques })));
const BoutiqueDetailLazy = withRetry(() => import("./pages/BoutiqueDetail").then(m => ({ Component: m.BoutiqueDetail })));
const LoginLazy = withRetry(() => import("./pages/Login").then(m => ({ Component: m.Login })));
const CatalogueLazy = withRetry(() => import("./pages/Catalogue").then(m => ({ Component: m.Catalogue })));
const CatalogueCategoryLazy = withRetry(() => import("./pages/CatalogueCategory").then(m => ({ Component: m.CatalogueCategory })));
const CosmetiqueLazy = withRetry(() => import("./pages/Cosmetique").then(m => ({ Component: m.Cosmetique })));
const MaquillageLazy = withRetry(() => import("./pages/Maquillage").then(m => ({ Component: m.Maquillage })));
const AccessoiresLazy = withRetry(() => import("./pages/Accessoires").then(m => ({ Component: m.Accessoires })));
const TendancesLazy = withRetry(() => import("./pages/Tendances").then(m => ({ Component: m.Tendances })));
const LifestyleLazy = withRetry(() => import("./pages/Lifestyle").then(m => ({ Component: m.Lifestyle })));
const ModeDurableLazy = withRetry(() => import("./pages/ModeDurable").then(m => ({ Component: m.ModeDurable })));
const LuxeLazy = withRetry(() => import("./pages/Luxe").then(m => ({ Component: m.Luxe })));
const ProductDetailLazy = withRetry(() => import("./pages/ProductDetail").then(m => ({ Component: m.ProductDetail })));
const StyleLazy = withRetry(() => import("./pages/Style").then(m => ({ Component: m.Style })));
const VetementsLazy = withRetry(() => import("./pages/Vetements").then(m => ({ Component: m.Vetements })));
const FormeLazy = withRetry(() => import("./pages/Forme").then(m => ({ Component: m.Forme })));
const CulturesLazy = withRetry(() => import("./pages/Cultures").then(m => ({ Component: m.Cultures })));
const EvenementsLazy = withRetry(() => import("./pages/Evenements").then(m => ({ Component: m.Evenements })));
const NouveautesLazy = withRetry(() => import("./pages/Nouveautes").then(m => ({ Component: m.Nouveautes })));
const CheckoutLazy = withRetry(() => import("./pages/Checkout").then(m => ({ Component: m.Checkout })));
const PartenairesLazy = withRetry(() => import("./pages/Partenaires").then(m => ({ Component: m.Partenaires })));
const HoroscopeLazy = withRetry(() => import("./pages/Horoscope").then(m => ({ Component: m.Horoscope })));
const HoroscopeSignLazy = withRetry(() => import("./pages/HoroscopeSign").then(m => ({ Component: m.HoroscopeSign })));
const FriperieLazy = withRetry(() => import("./pages/Friperie").then(m => ({ Component: m.Friperie })));
const FriperieHautDeGammeLazy = withRetry(() => import("./pages/FriperieHautDeGamme").then(m => ({ Component: m.FriperieHautDeGamme })));
const FriperieProductDetailLazy = withRetry(() => import("./pages/FriperieProductDetail").then(m => ({ Component: m.FriperieProductDetail })));
const SeductionLazy = withRetry(() => import("./pages/Seduction").then(m => ({ Component: m.Seduction })));
const SeductionVetementLazy = withRetry(() => import("./pages/SeductionVetement").then(m => ({ Component: m.SeductionVetement })));
const SeductionCouleurLazy = withRetry(() => import("./pages/SeductionCouleur").then(m => ({ Component: m.SeductionCouleur })));
const SeductionBeauteLazy = withRetry(() => import("./pages/SeductionBeaute").then(m => ({ Component: m.SeductionBeaute })));
const SeductionAttitudeLazy = withRetry(() => import("./pages/SeductionAttitude").then(m => ({ Component: m.SeductionAttitude })));
const SeductionParfumLazy = withRetry(() => import("./pages/SeductionParfum").then(m => ({ Component: m.SeductionParfum })));
const SeductionFacettesLazy = withRetry(() => import("./pages/SeductionFacettes").then(m => ({ Component: m.SeductionFacettes })));
const TextileLazy = withRetry(() => import("./pages/Textile").then(m => ({ Component: m.Textile })));
const BijouxLazy = withRetry(() => import("./pages/Bijoux").then(m => ({ Component: m.Bijoux })));
const CoiffureLazy = withRetry(() => import("./pages/Coiffure").then(m => ({ Component: m.Coiffure })));
const ChaussuresLazy = withRetry(() => import("./pages/Chaussures").then(m => ({ Component: m.Chaussures })));
const CoffretsChapeauxLazy = withRetry(() => import("./pages/CoffretsChapeaux").then(m => ({ Component: m.CoffretsChapeaux })));
const CatalogueVirtuelLazy = withRetry(() => import("./pages/CatalogueVirtuel").then(m => ({ Component: m.CatalogueVirtuel })));
const ModeJeuneLazy = withRetry(() => import("./pages/ModeJeune").then(m => ({ Component: m.ModeJeune })));
const MarketplaceCategoryLazy = withRetry(() => import("./pages/MarketplaceCategory").then(m => ({ Component: m.MarketplaceCategory })));
const MarketplaceProductDetailLazy = withRetry(() => import("./pages/MarketplaceProductDetail").then(m => ({ Component: m.MarketplaceProductDetail })));
const FriperieCategoryLazy = withRetry(() => import("./pages/FriperieCategory").then(m => ({ Component: m.FriperieCategory })));
const ShopCategoryLazy = withRetry(() => import("./pages/ShopCategory").then(m => ({ Component: m.ShopCategory })));
const ShopProductDetailLazy = withRetry(() => import("./pages/ShopProductDetail").then(m => ({ Component: m.ShopProductDetail })));

const ProfileLazy = withRetry(() => import("./pages/Profile").then(m => ({ Component: m.Profile })));
const MesCommandesLazy = withRetry(() => import("./pages/MesCommandes").then(m => ({ Component: m.MesCommandes })));
const MesAdressesLazy = withRetry(() => import("./pages/MesAdresses").then(m => ({ Component: m.MesAdresses })));
const MesFavorisLazy = withRetry(() => import("./pages/MesFavoris").then(m => ({ Component: m.MesFavoris })));
const SecuriteLazy = withRetry(() => import("./pages/Securite").then(m => ({ Component: m.Securite })));
const ParametresLazy = withRetry(() => import("./pages/Parametres").then(m => ({ Component: m.Parametres })));
const ParametresNotificationsLazy = withRetry(() => import("./pages/ParametresNotifications").then(m => ({ Component: m.ParametresNotifications })));
const ParametresLangueLazy = withRetry(() => import("./pages/ParametresLangue").then(m => ({ Component: m.ParametresLangue })));
const ParametresApparenceLazy = withRetry(() => import("./pages/ParametresApparence").then(m => ({ Component: m.ParametresApparence })));
const ParametresPaiementLazy = withRetry(() => import("./pages/ParametresPaiement").then(m => ({ Component: m.ParametresPaiement })));
const ParametresAideLazy = withRetry(() => import("./pages/ParametresAide").then(m => ({ Component: m.ParametresAide })));
const ParametresAProposLazy = withRetry(() => import("./pages/ParametresAPropos").then(m => ({ Component: m.ParametresAPropos })));

export const router = createBrowserRouter([
  {
    path: "/login",
    lazy: LoginLazy,
    HydrateFallback,
  },
  {
    path: "/rencontre",
    Component: RencontreLayout,
    HydrateFallback,
    children: [
      { index: true, lazy: RencontreHomeLazy },
      { path: "explorer", lazy: RencontreExplorerLazy },
      { path: "matching", lazy: RencontreMatchingLazy },
      { path: "messagerie", lazy: RencontreMessagerieLazy },
      { path: "chat/:id", lazy: RencontreChatLazy },
      { path: "profil/:id", lazy: RencontreProfilLazy },
      { path: "mon-profil", lazy: RencontreMonProfilLazy },
      { path: "premium", lazy: RencontrePremiumLazy },
      { path: "evenements", lazy: RencontreEvenementsLazy },
      { path: "stories", lazy: RencontreStoriesLazy },
      { path: "dashboard", lazy: RencontreDashboardLazy },
      { path: "notifications", lazy: RencontreNotificationsLazy },
      { path: "a-propos", lazy: RencontreAboutLazy },
      { path: "inscription", lazy: RencontreInscriptionLazy },
      { path: "connexion", lazy: RencontreConnexionLazy },
      { path: "recherche", lazy: RencontreRechercheLazy },
      { path: "questionnaires", lazy: RencontreQuestionnairesLazy },
      { path: "echanges-guides", lazy: RencontreEchangesGuidesLazy },
      { path: "accompagnement", lazy: RencontreAccompagnementLazy },
      { path: "communautes", lazy: RencontreCommunautesLazy },
      { path: "editorial", lazy: RencontreEditorialLazy },
      { path: "favoris", lazy: RencontreFavorisLazy },
      { path: "parametres", lazy: RencontreParametresLazy },
      { path: "securite", lazy: RencontreSecuriteLazy },
      { path: "aide", lazy: RencontreAideLazy },
      { path: "verification", lazy: RencontreVerificationLazy },
    ],
  },
  {
    path: "/",
    Component: Layout,
    HydrateFallback,
    children: [
      { index: true, Component: Home },
      { path: "mode", lazy: ModeLazy },
      { path: "beaute", lazy: BeauteLazy },
      { path: "couleurs", lazy: CouleursLazy },
      { path: "mariages", lazy: MariagesLazy },
      { path: "femmes-mamans", lazy: FemmesMamansLazy },
      { path: "zen", lazy: ZenLazy },
      { path: "marques", lazy: MarquesLazy },
      { path: "blog", lazy: BlogLazy },
      { path: "dites-votre-verite", lazy: DitesVotreVeriteLazy },
      { path: "histoires-inspirees", lazy: HistoiresReellesLazy },
      { path: "lire-ecouter", lazy: LireEcouterLazy },
      { path: "publicites-spots", lazy: PublicitesSpotsLazy },
      { path: "accompagnement-emotionnel", lazy: AccompagnementEmotionnelLazy },
      { path: "univers-mariage", lazy: UniversMariageLazy },
      { path: "vie-future-exemples", lazy: VieFutureExemplesLazy },
      { path: "relations-amour", lazy: RelationsAmourLazy },
      { path: "assurance-protection", lazy: AssuranceProtectionLazy },
      { path: "cote-jubilatoire", lazy: CoteJubilatoireLazy },
      { path: "podcast", lazy: PodcastLazy },
      { path: "tissus", lazy: TissusLazy },
      { path: "motifs", lazy: MotifsLazy },
      { path: "imprimes", lazy: ImprimesLazy },
      { path: "boutiques", lazy: BoutiquesLazy },
      { path: "boutiques/:id", lazy: BoutiqueDetailLazy },
      { path: "catalogue", lazy: CatalogueLazy },
      { path: "catalogue/:slug", lazy: CatalogueCategoryLazy },
      { path: "cosmetique", lazy: CosmetiqueLazy },
      { path: "maquillage", lazy: MaquillageLazy },
      { path: "accessoires", lazy: AccessoiresLazy },
      { path: "tendances", lazy: TendancesLazy },
      { path: "lifestyle", lazy: LifestyleLazy },
      { path: "mode-durable", lazy: ModeDurableLazy },
      { path: "luxe", lazy: LuxeLazy },
      { path: "produit/:id", lazy: ProductDetailLazy },
      { path: "checkout", lazy: CheckoutLazy },
      { path: "style", lazy: StyleLazy },
      { path: "vetements", lazy: VetementsLazy },
      { path: "forme", lazy: FormeLazy },
      { path: "cultures", lazy: CulturesLazy },
      { path: "evenements", lazy: EvenementsLazy },
      { path: "nouveautes", lazy: NouveautesLazy },
      { path: "partenaires", lazy: PartenairesLazy },
      { path: "horoscope", lazy: HoroscopeLazy },
      { path: "horoscope/:sign", lazy: HoroscopeSignLazy },
      { path: "friperie", lazy: FriperieLazy },
      { path: "friperie/haut-de-gamme", lazy: FriperieHautDeGammeLazy },
      { path: "friperie/categorie/:categoryId", lazy: FriperieCategoryLazy },
      { path: "friperie/:id", lazy: FriperieProductDetailLazy },
      { path: "seduction", lazy: SeductionLazy },
      { path: "seduction/vetement", lazy: SeductionVetementLazy },
      { path: "seduction/couleur", lazy: SeductionCouleurLazy },
      { path: "seduction/beaute", lazy: SeductionBeauteLazy },
      { path: "seduction/attitude", lazy: SeductionAttitudeLazy },
      { path: "seduction/parfum", lazy: SeductionParfumLazy },
      { path: "seduction/facettes", lazy: SeductionFacettesLazy },
      { path: "textile", lazy: TextileLazy },
      { path: "bijoux", lazy: BijouxLazy },
      { path: "coiffure", lazy: CoiffureLazy },
      { path: "chaussures", lazy: ChaussuresLazy },
      { path: "coffrets-chapeaux", lazy: CoffretsChapeauxLazy },
      { path: "catalogue-virtuel", lazy: CatalogueVirtuelLazy },
      { path: "mode-jeune", lazy: ModeJeuneLazy },
      { path: "marketplace", lazy: MarketplaceLazy },
      { path: "marketplace/produit/:id", lazy: MarketplaceProductDetailLazy },
      { path: "marketplace/:category", lazy: MarketplaceCategoryLazy },
      { path: "relooking", lazy: RelookingLazy },
      { path: "musiques", lazy: MusiquesLazy },
      { path: "lunettes", lazy: LunettesLazy },
      { path: "lunettes/produit/:id", lazy: LunettesProductDetailLazy },
      { path: "lunettes/:category", lazy: LunettesCategoryLazy },
      { path: "shop/:shopSlug/produit/:id", lazy: ShopProductDetailLazy },
      { path: "shop/:shopSlug/:category", lazy: ShopCategoryLazy },
      { path: "generations", lazy: GenerationsLazy },
      { path: "femmes-fortes", lazy: FemmesFortesLazy },
      { path: "magazines", lazy: MagazinesLazy },
      { path: "nouveau-ne", lazy: NouveauNeLazy },
      { path: "femmes-enceintes", lazy: FemmesEnceintesLazy },
      { path: "decoration", lazy: DecorationLazy },
      { path: "cahier-tendances", lazy: CahierTendancesLazy },
      { path: "formation-stylisme", lazy: FormationStylismeLazy },
      { path: "mercerie", lazy: MercerieLazy },
      { path: "sexe", lazy: SexeLazy },
      { path: "club-ippoo", lazy: ClubIPPOOLazy },
      { path: "sport", lazy: SportLazy },
      { path: "mouvements", lazy: MouvementsLazy },
      { path: "mode-therapie", lazy: ModeTherapieLazy },
      { path: "transmission", lazy: TransmissionLazy },
      { path: "representation", lazy: RepresentationLazy },
      { path: "espace-vendeur", lazy: EspaceVendeurLazy },
      { path: "vendeur/dashboard", lazy: VendeurDashboardLazy },
      { path: "editeur/dashboard", lazy: EditeurDashboardLazy },
      { path: "conseil-personnalise", lazy: ConseilPersonnaliseLazy },
      { path: "evolution-style", lazy: EvolutionStyleLazy },
      { path: "sante-esthetique", lazy: SanteEsthetiqueLazy },
      { path: "evenementiel", lazy: EvenementielLazy },
      { path: "traditions-dot", lazy: TraditionsDotLazy },
      { path: "reprise-seconde-vie", lazy: RepriseSecondeVieLazy },
      { path: "entretien", lazy: EntretienVetementsLazy },
      { path: "dimension-culturelle", lazy: DimensionCulturelleLazy },
      { path: "daradarafo", lazy: DaraDaraFoLazy },
      { path: "promotions", lazy: PromotionsLazy },
      { path: "jeux", lazy: JeuxLazy },
      { path: "cartes-cadeaux", lazy: CartesCadeauxLazy },
      { path: "jour-de-marche", lazy: JourDeMarcheLazy },
      { path: "paiement", lazy: PaiementLazy },
      { path: "recompenses", lazy: RecompensesLazy },
      { path: "profile", lazy: ProfileLazy },
      { path: "mes-commandes", lazy: MesCommandesLazy },
      { path: "mes-adresses", lazy: MesAdressesLazy },
      { path: "mes-favoris", lazy: MesFavorisLazy },
      { path: "securite", lazy: SecuriteLazy },
      { path: "parametres", lazy: ParametresLazy },
      { path: "parametres/notifications", lazy: ParametresNotificationsLazy },
      { path: "parametres/langue", lazy: ParametresLangueLazy },
      { path: "parametres/apparence", lazy: ParametresApparenceLazy },
      { path: "parametres/paiement", lazy: ParametresPaiementLazy },
      { path: "parametres/aide", lazy: ParametresAideLazy },
      { path: "parametres/a-propos", lazy: ParametresAProposLazy },
      { path: "*", Component: NotFound },
    ],
  },
  {
    path: "/admin/login",
    lazy: AdminLoginLazy,
    HydrateFallback,
  },
  {
    path: "/admin",
    Component: ProtectedAdminLayout,
    HydrateFallback,
    children: [
      { index: true, lazy: AdminDashboardLazy },
      { path: "produits", lazy: AdminProduitsLazy },
      { path: "commandes", lazy: AdminCommandesLazy },
      { path: "boutiques", lazy: AdminBoutiquesLazy },
      { path: "utilisateurs", lazy: AdminUtilisateursLazy },
      { path: "contenu", lazy: AdminContenuLazy },
      { path: "import", lazy: AdminImportLazy },
      { path: "audit", lazy: AdminAuditLazy },
      { path: "analytics", lazy: AdminAnalyticsLazy },
      { path: "parametres", lazy: AdminParametresLazy },
      { path: "page-builder", lazy: AdminPageBuilderLazy },
      { path: "page-builder/:pageId", lazy: AdminPageBuilderLazy },
      { path: "medias", lazy: AdminMediaLibraryLazy },
      { path: "publicite", lazy: AdminPubliciteLazy },
    ],
  },
]);