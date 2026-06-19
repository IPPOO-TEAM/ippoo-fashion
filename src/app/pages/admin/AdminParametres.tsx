import React from "react";
import { motion } from "../../utils/motion-shim";
import {
  Settings,
  Globe,
  Mail,
  Bell,
  Shield,
  CreditCard,
  Truck,
  Database,
  Palette,
  Key,
  Save,
  RefreshCw,
  CheckCircle,
  Trash2,
} from "lucide-react";
import { useToast } from "../../contexts/ToastContext";

interface Settings {
  // Général
  platformName: string;
  description: string;
  language: string;
  currency: string;
  timezone: string;
  maintenanceMode: boolean;
  // Email
  senderEmail: string;
  senderName: string;
  smtpServer: string;
  smtpPort: string;
  encryption: string;
  // Notifications
  notifNewOrder: boolean;
  notifNewClient: boolean;
  notifLowStock: boolean;
  notifNewReview: boolean;
  notifSystemError: boolean;
  // Sécurité
  twoFactorAuth: boolean;
  sessionDuration: string;
  maxLoginAttempts: string;
  // Apparence
  primaryColor: string;
  secondaryColor: string;
}

const defaultSettings: Settings = {
  platformName: "IPPOO FASHION",
  description: "Magazine mode et marketplace africaine",
  language: "Français",
  currency: "FCFA (XOF)",
  timezone: "Africa/Abidjan (GMT+0)",
  maintenanceMode: false,
  senderEmail: "noreply@ippoo.com",
  senderName: "IPPOO FASHION",
  smtpServer: "smtp.ippoo.com",
  smtpPort: "587",
  encryption: "TLS",
  notifNewOrder: true,
  notifNewClient: true,
  notifLowStock: true,
  notifNewReview: true,
  notifSystemError: true,
  twoFactorAuth: false,
  sessionDuration: "60",
  maxLoginAttempts: "5",
  primaryColor: "#D4523A",
  secondaryColor: "#E8A830",
};

export function AdminParametres() {
  const toast = useToast();
  const [activeTab, setActiveTab] = React.useState("general");
  const [saved, setSaved] = React.useState(false);

  // Charger les paramètres depuis localStorage au démarrage
  const loadSettings = (): Settings => {
    try {
      const stored = localStorage.getItem("admin_settings");
      if (stored) {
        return { ...defaultSettings, ...JSON.parse(stored) };
      }
    } catch (error) {
      console.error("Erreur lors du chargement des paramètres:", error);
    }
    return defaultSettings;
  };

  const [settings, setSettings] = React.useState<Settings>(loadSettings);

  // Mettre à jour un paramètre
  const updateSetting = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  // Sauvegarder dans localStorage
  const handleSave = () => {
    try {
      localStorage.setItem("admin_settings", JSON.stringify(settings));
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
      toast.success("Paramètres enregistrés avec succès");
    } catch (error) {
      console.error("Erreur lors de la sauvegarde:", error);
      toast.error("Erreur lors de la sauvegarde des paramètres");
    }
  };

  const tabs = [
    { id: "general", label: "G&eacute;n&eacute;ral", icon: Settings },
    { id: "email", label: "Email", icon: Mail },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "securite", label: "S&eacute;curit&eacute;", icon: Shield },
    { id: "paiement", label: "Paiement", icon: CreditCard },
    { id: "livraison", label: "Livraison", icon: Truck },
    { id: "donnees", label: "Donn&eacute;es", icon: Database },
    { id: "apparence", label: "Apparence", icon: Palette },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* En-tête */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Param&egrave;tres du syst&egrave;me
          </h1>
          <p className="text-gray-600 mt-1">
            Configurez les param&egrave;tres de votre plateforme
          </p>
        </div>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-4 py-2 bg-[#D4523A] text-white rounded-lg hover:bg-[#B8401F] transition-colors"
        >
          {saved ? (
            <>
              <CheckCircle className="w-4 h-4" />
              Enregistr&eacute;
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              Enregistrer
            </>
          )}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Menu latéral */}
        <div className="lg:w-64 bg-white rounded-xl border border-gray-200 p-4">
          <nav className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left ${
                    isActive
                      ? "bg-[#D4523A] text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm font-medium" dangerouslySetInnerHTML={{ __html: tab.label }} />
                </button>
              );
            })}
          </nav>
        </div>

        {/* Contenu */}
        <div className="flex-1 bg-white rounded-xl border border-gray-200 p-6">
          {activeTab === "general" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900">
                Param&egrave;tres g&eacute;n&eacute;raux
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom de la plateforme
                  </label>
                  <input
                    type="text"
                    value={settings.platformName}
                    onChange={(e) => updateSetting("platformName", e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={settings.description}
                    onChange={(e) => updateSetting("description", e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Langue par d&eacute;faut
                    </label>
                    <select
                      value={settings.language}
                      onChange={(e) => updateSetting("language", e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                    >
                      <option>Fran&ccedil;ais</option>
                      <option>Anglais</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Devise
                    </label>
                    <select
                      value={settings.currency}
                      onChange={(e) => updateSetting("currency", e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                    >
                      <option>FCFA (XOF)</option>
                      <option>Euro (EUR)</option>
                      <option>Dollar (USD)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Fuseau horaire
                  </label>
                  <select
                    value={settings.timezone}
                    onChange={(e) => updateSetting("timezone", e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                  >
                    <option>Africa/Abidjan (GMT+0)</option>
                    <option>Africa/Lagos (GMT+1)</option>
                    <option>Africa/Nairobi (GMT+3)</option>
                  </select>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Mode maintenance</p>
                    <p className="text-sm text-gray-600">
                      D&eacute;sactiver temporairement le site
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.maintenanceMode}
                      onChange={(e) => updateSetting("maintenanceMode", e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#D4523A]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#D4523A]"></div>
                  </label>
                </div>
              </div>
            </div>
          )}

          {activeTab === "email" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900">
                Configuration email
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email d'exp&eacute;diteur
                  </label>
                  <input
                    type="email"
                    value={settings.senderEmail}
                    onChange={(e) => updateSetting("senderEmail", e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom d'exp&eacute;diteur
                  </label>
                  <input
                    type="text"
                    value={settings.senderName}
                    onChange={(e) => updateSetting("senderName", e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Serveur SMTP
                  </label>
                  <input
                    type="text"
                    value={settings.smtpServer}
                    onChange={(e) => updateSetting("smtpServer", e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Port
                    </label>
                    <input
                      type="text"
                      value={settings.smtpPort}
                      onChange={(e) => updateSetting("smtpPort", e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Chiffrement
                    </label>
                    <select
                      value={settings.encryption}
                      onChange={(e) => updateSetting("encryption", e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                    >
                      <option>TLS</option>
                      <option>SSL</option>
                      <option>Aucun</option>
                    </select>
                  </div>
                </div>

                <button
                  onClick={() => toast.info("Test de configuration email envoyé")}
                  className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  Tester la configuration
                </button>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900">
                Notifications
              </h2>

              <div className="space-y-4">
                {[
                  { label: "Nouvelle commande", desc: "Notification lors d'une nouvelle commande", key: "notifNewOrder" as keyof Settings },
                  { label: "Nouveau client", desc: "Notification lors d'une inscription", key: "notifNewClient" as keyof Settings },
                  { label: "Stock bas", desc: "Alerte quand le stock est faible", key: "notifLowStock" as keyof Settings },
                  { label: "Nouvel avis", desc: "Notification pour les nouveaux avis clients", key: "notifNewReview" as keyof Settings },
                  { label: "Erreur syst&egrave;me", desc: "Alertes techniques et erreurs", key: "notifSystemError" as keyof Settings },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                  >
                    <div>
                      <p className="font-medium text-gray-900" dangerouslySetInnerHTML={{ __html: item.label }} />
                      <p className="text-sm text-gray-600" dangerouslySetInnerHTML={{ __html: item.desc }} />
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings[item.key] as boolean}
                        onChange={(e) => updateSetting(item.key, e.target.checked as any)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#D4523A]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#D4523A]"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "securite" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900">
                S&eacute;curit&eacute;
              </h2>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Authentification &agrave; deux facteurs</p>
                    <p className="text-sm text-gray-600">
                      Activer la double authentification
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.twoFactorAuth}
                      onChange={(e) => updateSetting("twoFactorAuth", e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#D4523A]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#D4523A]"></div>
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Dur&eacute;e de session (minutes)
                  </label>
                  <input
                    type="number"
                    value={settings.sessionDuration}
                    onChange={(e) => updateSetting("sessionDuration", e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tentatives de connexion max
                  </label>
                  <input
                    type="number"
                    value={settings.maxLoginAttempts}
                    onChange={(e) => updateSetting("maxLoginAttempts", e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                  />
                </div>

                <button
                  onClick={() => toast.success("Clés API régénérées avec succès")}
                  className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Key className="w-4 h-4" />
                  R&eacute;g&eacute;n&eacute;rer cl&eacute;s API
                </button>
              </div>
            </div>
          )}

          {activeTab === "donnees" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900">
                Gestion des donn&eacute;es
              </h2>

              <div className="space-y-4">
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h3 className="font-semibold text-blue-900 mb-2">
                    Sauvegarde automatique
                  </h3>
                  <p className="text-sm text-blue-800 mb-4">
                    Derni&egrave;re sauvegarde: 22 Mai 2026, 03:00
                  </p>
                  <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    <Database className="w-4 h-4" />
                    Lancer une sauvegarde manuelle
                  </button>
                </div>

                <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                  <h3 className="font-semibold text-orange-900 mb-2">
                    Restauration
                  </h3>
                  <p className="text-sm text-orange-800 mb-4">
                    Restaurer depuis une sauvegarde pr&eacute;c&eacute;dente
                  </p>
                  <button className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors">
                    <RefreshCw className="w-4 h-4" />
                    Restaurer une sauvegarde
                  </button>
                </div>

                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <h3 className="font-semibold text-red-900 mb-2">
                    R&eacute;initialisation
                  </h3>
                  <p className="text-sm text-red-800 mb-4">
                    Supprimer toutes les donn&eacute;es (irr&eacute;versible)
                  </p>
                  <button className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                    <Trash2 className="w-4 h-4" />
                    R&eacute;initialiser les donn&eacute;es
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "apparence" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900">
                Apparence
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Couleur principale
                  </label>
                  <div className="flex items-center gap-4">
                    <input
                      type="color"
                      value={settings.primaryColor}
                      onChange={(e) => updateSetting("primaryColor", e.target.value)}
                      className="w-16 h-10 rounded border border-gray-300"
                    />
                    <input
                      type="text"
                      value={settings.primaryColor}
                      onChange={(e) => updateSetting("primaryColor", e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Couleur secondaire
                  </label>
                  <div className="flex items-center gap-4">
                    <input
                      type="color"
                      value={settings.secondaryColor}
                      onChange={(e) => updateSetting("secondaryColor", e.target.value)}
                      className="w-16 h-10 rounded border border-gray-300"
                    />
                    <input
                      type="text"
                      value={settings.secondaryColor}
                      onChange={(e) => updateSetting("secondaryColor", e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4523A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Logo
                  </label>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-[#D4523A] flex items-center justify-center text-white font-bold">
                      IP
                    </div>
                    <button
                      onClick={() => toast.info("Fonctionnalité de téléchargement de logo à venir")}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      T&eacute;l&eacute;charger un nouveau logo
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
