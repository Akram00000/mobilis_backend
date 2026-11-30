import { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import PageHeader from "../../components/common/PageHeader";
import {
  Cog6ToothIcon,
  UserIcon,
  KeyIcon,
  BellIcon,
  LanguageIcon,
  FingerPrintIcon,
  ClockIcon,
  ShieldCheckIcon,
  ServerIcon,
  CodeBracketIcon,
} from "@heroicons/react/24/outline";

const SettingsPage = () => {
  const { currentUser } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState("profile");

  // Breadcrumbs for the header
  const breadcrumbs = [{ name: "Paramètres", href: "/settings" }];

  const tabs = [
    { id: "profile", name: "Profil", icon: UserIcon },
    { id: "password", name: "Mot de passe", icon: KeyIcon },
    { id: "notifications", name: "Notifications", icon: BellIcon },
    { id: "appearance", name: "Apparence", icon: Cog6ToothIcon },
    { id: "language", name: "Langue", icon: LanguageIcon },
    { id: "security", name: "Sécurité", icon: ShieldCheckIcon },
    { id: "advanced", name: "Avancé", icon: ServerIcon },
  ];

  // Profile settings form state
  const [profileForm, setProfileForm] = useState({
    name: currentUser?.name || "",
    email: currentUser?.email || "",
    phone: "",
    region: "",
    jobTitle: "",
  });

  // Password settings form state
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Notification settings state
  const [notificationSettings, setNotificationSettings] = useState({
    email: true,
    push: true,
    sms: false,
    alerts: true,
    reports: true,
    system: true,
  });

  // Appearance settings state
  const [appearanceSettings, setAppearanceSettings] = useState({
    theme: "light",
    sidebar: "expanded",
    density: "comfortable",
  });

  // Language settings
  const [language, setLanguage] = useState("fr");

  // Handle profile form changes
  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileForm({ ...profileForm, [name]: value });
  };

  // Handle password form changes
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordForm({ ...passwordForm, [name]: value });
  };

  // Handle notification setting toggle
  const handleNotificationToggle = (setting) => {
    setNotificationSettings({
      ...notificationSettings,
      [setting]: !notificationSettings[setting],
    });
  };

  // Handle appearance settings change
  const handleAppearanceChange = (setting, value) => {
    setAppearanceSettings({
      ...appearanceSettings,
      [setting]: value,
    });
  };

  // Handle form submissions
  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would save the settings to the server
    alert("Paramètres sauvegardés avec succès!");
  };

  return (
    <div>
      <PageHeader
        title="Paramètres"
        subtitle="Configuration du compte et préférences"
        breadcrumbs={breadcrumbs}
      />

      <div className="mt-6 bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6" aria-label="Tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  py-4 px-1 border-b-2 font-medium text-sm flex items-center
                  ${
                    activeTab === tab.id
                      ? "border-green-500 text-green-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }
                `}
              >
                <tab.icon className="h-5 w-5 mr-2" />
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        <div className="px-6 py-6">
          {/* Profile Settings Tab */}
          {activeTab === "profile" && (
            <form onSubmit={handleSubmit}>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium leading-6 text-gray-900">
                    Informations du Profil
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Mettez à jour vos informations personnelles.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                  <div className="sm:col-span-3">
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Nom complet
                    </label>
                    <div className="mt-1">
                      <input
                        type="text"
                        name="name"
                        id="name"
                        autoComplete="name"
                        value={profileForm.name}
                        onChange={handleProfileChange}
                        className="shadow-sm focus:ring-green-500 focus:border-green-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-3">
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Adresse e-mail
                    </label>
                    <div className="mt-1">
                      <input
                        type="email"
                        name="email"
                        id="email"
                        autoComplete="email"
                        value={profileForm.email}
                        onChange={handleProfileChange}
                        className="shadow-sm focus:ring-green-500 focus:border-green-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-3">
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Téléphone
                    </label>
                    <div className="mt-1">
                      <input
                        type="tel"
                        name="phone"
                        id="phone"
                        autoComplete="tel"
                        value={profileForm.phone}
                        onChange={handleProfileChange}
                        className="shadow-sm focus:ring-green-500 focus:border-green-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-3">
                    <label
                      htmlFor="jobTitle"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Poste
                    </label>
                    <div className="mt-1">
                      <input
                        type="text"
                        name="jobTitle"
                        id="jobTitle"
                        value={profileForm.jobTitle}
                        onChange={handleProfileChange}
                        className="shadow-sm focus:ring-green-500 focus:border-green-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-3">
                    <label
                      htmlFor="region"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Région
                    </label>
                    <div className="mt-1">
                      <select
                        id="region"
                        name="region"
                        autoComplete="region"
                        value={profileForm.region}
                        onChange={handleProfileChange}
                        className="shadow-sm focus:ring-green-500 focus:border-green-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      >
                        <option value="">Sélectionner une région</option>
                        <option value="Alger">Alger</option>
                        <option value="Oran">Oran</option>
                        <option value="Constantine">Constantine</option>
                        <option value="Annaba">Annaba</option>
                        <option value="Blida">Blida</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                  >
                    Enregistrer
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* Password Settings Tab */}
          {activeTab === "password" && (
            <form onSubmit={handleSubmit}>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium leading-6 text-gray-900">
                    Changer le mot de passe
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Mettez à jour votre mot de passe pour sécuriser votre
                    compte.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="currentPassword"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Mot de passe actuel
                    </label>
                    <div className="mt-1">
                      <input
                        type="password"
                        name="currentPassword"
                        id="currentPassword"
                        value={passwordForm.currentPassword}
                        onChange={handlePasswordChange}
                        className="shadow-sm focus:ring-green-500 focus:border-green-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="newPassword"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Nouveau mot de passe
                    </label>
                    <div className="mt-1">
                      <input
                        type="password"
                        name="newPassword"
                        id="newPassword"
                        value={passwordForm.newPassword}
                        onChange={handlePasswordChange}
                        className="shadow-sm focus:ring-green-500 focus:border-green-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="confirmPassword"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Confirmer le mot de passe
                    </label>
                    <div className="mt-1">
                      <input
                        type="password"
                        name="confirmPassword"
                        id="confirmPassword"
                        value={passwordForm.confirmPassword}
                        onChange={handlePasswordChange}
                        className="shadow-sm focus:ring-green-500 focus:border-green-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                  >
                    Changer le mot de passe
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* Notifications Tab */}
          {activeTab === "notifications" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium leading-6 text-gray-900">
                  Préférences de notification
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Gérez la façon dont vous recevez les notifications.
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-medium text-gray-900">
                    Par canaux
                  </h4>
                  <div className="mt-2 space-y-4">
                    <div className="flex items-start">
                      <div className="flex items-center h-5">
                        <input
                          id="email-notifications"
                          name="email-notifications"
                          type="checkbox"
                          checked={notificationSettings.email}
                          onChange={() => handleNotificationToggle("email")}
                          className="focus:ring-green-500 h-4 w-4 text-green-600 border-gray-300 rounded"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <label
                          htmlFor="email-notifications"
                          className="font-medium text-gray-700"
                        >
                          Email
                        </label>
                        <p className="text-gray-500">
                          Recevoir des notifications par email.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="flex items-center h-5">
                        <input
                          id="push-notifications"
                          name="push-notifications"
                          type="checkbox"
                          checked={notificationSettings.push}
                          onChange={() => handleNotificationToggle("push")}
                          className="focus:ring-green-500 h-4 w-4 text-green-600 border-gray-300 rounded"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <label
                          htmlFor="push-notifications"
                          className="font-medium text-gray-700"
                        >
                          Push
                        </label>
                        <p className="text-gray-500">
                          Recevoir des notifications push sur votre appareil.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="flex items-center h-5">
                        <input
                          id="sms-notifications"
                          name="sms-notifications"
                          type="checkbox"
                          checked={notificationSettings.sms}
                          onChange={() => handleNotificationToggle("sms")}
                          className="focus:ring-green-500 h-4 w-4 text-green-600 border-gray-300 rounded"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <label
                          htmlFor="sms-notifications"
                          className="font-medium text-gray-700"
                        >
                          SMS
                        </label>
                        <p className="text-gray-500">
                          Recevoir des notifications par SMS.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gray-900">
                    Par type
                  </h4>
                  <div className="mt-2 space-y-4">
                    <div className="flex items-start">
                      <div className="flex items-center h-5">
                        <input
                          id="alerts-notifications"
                          name="alerts-notifications"
                          type="checkbox"
                          checked={notificationSettings.alerts}
                          onChange={() => handleNotificationToggle("alerts")}
                          className="focus:ring-green-500 h-4 w-4 text-green-600 border-gray-300 rounded"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <label
                          htmlFor="alerts-notifications"
                          className="font-medium text-gray-700"
                        >
                          Alertes
                        </label>
                        <p className="text-gray-500">
                          Notifications pour les alertes et événements
                          importants.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="flex items-center h-5">
                        <input
                          id="reports-notifications"
                          name="reports-notifications"
                          type="checkbox"
                          checked={notificationSettings.reports}
                          onChange={() => handleNotificationToggle("reports")}
                          className="focus:ring-green-500 h-4 w-4 text-green-600 border-gray-300 rounded"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <label
                          htmlFor="reports-notifications"
                          className="font-medium text-gray-700"
                        >
                          Rapports
                        </label>
                        <p className="text-gray-500">
                          Notifications pour les rapports hebdomadaires et
                          mensuels.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="flex items-center h-5">
                        <input
                          id="system-notifications"
                          name="system-notifications"
                          type="checkbox"
                          checked={notificationSettings.system}
                          onChange={() => handleNotificationToggle("system")}
                          className="focus:ring-green-500 h-4 w-4 text-green-600 border-gray-300 rounded"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <label
                          htmlFor="system-notifications"
                          className="font-medium text-gray-700"
                        >
                          Système
                        </label>
                        <p className="text-gray-500">
                          Notifications pour les mises à jour du système et la
                          maintenance.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                >
                  Enregistrer les préférences
                </button>
              </div>
            </div>
          )}

          {/* Appearance Tab */}
          {activeTab === "appearance" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium leading-6 text-gray-900">
                  Apparence
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Personnalisez l'apparence de l'interface.
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-medium text-gray-900">Thème</h4>
                  <div className="mt-2 space-y-4">
                    <div className="flex items-center">
                      <input
                        id="theme-light"
                        name="theme"
                        type="radio"
                        checked={appearanceSettings.theme === "light"}
                        onChange={() =>
                          handleAppearanceChange("theme", "light")
                        }
                        className="focus:ring-green-500 h-4 w-4 text-green-600 border-gray-300"
                      />
                      <label
                        htmlFor="theme-light"
                        className="ml-3 block text-sm font-medium text-gray-700"
                      >
                        Clair
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        id="theme-dark"
                        name="theme"
                        type="radio"
                        checked={appearanceSettings.theme === "dark"}
                        onChange={() => handleAppearanceChange("theme", "dark")}
                        className="focus:ring-green-500 h-4 w-4 text-green-600 border-gray-300"
                      />
                      <label
                        htmlFor="theme-dark"
                        className="ml-3 block text-sm font-medium text-gray-700"
                      >
                        Sombre
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        id="theme-system"
                        name="theme"
                        type="radio"
                        checked={appearanceSettings.theme === "system"}
                        onChange={() =>
                          handleAppearanceChange("theme", "system")
                        }
                        className="focus:ring-green-500 h-4 w-4 text-green-600 border-gray-300"
                      />
                      <label
                        htmlFor="theme-system"
                        className="ml-3 block text-sm font-medium text-gray-700"
                      >
                        Système
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gray-900">
                    Barre latérale
                  </h4>
                  <div className="mt-2 space-y-4">
                    <div className="flex items-center">
                      <input
                        id="sidebar-expanded"
                        name="sidebar"
                        type="radio"
                        checked={appearanceSettings.sidebar === "expanded"}
                        onChange={() =>
                          handleAppearanceChange("sidebar", "expanded")
                        }
                        className="focus:ring-green-500 h-4 w-4 text-green-600 border-gray-300"
                      />
                      <label
                        htmlFor="sidebar-expanded"
                        className="ml-3 block text-sm font-medium text-gray-700"
                      >
                        Étendue
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        id="sidebar-collapsed"
                        name="sidebar"
                        type="radio"
                        checked={appearanceSettings.sidebar === "collapsed"}
                        onChange={() =>
                          handleAppearanceChange("sidebar", "collapsed")
                        }
                        className="focus:ring-green-500 h-4 w-4 text-green-600 border-gray-300"
                      />
                      <label
                        htmlFor="sidebar-collapsed"
                        className="ml-3 block text-sm font-medium text-gray-700"
                      >
                        Réduite
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gray-900">Densité</h4>
                  <div className="mt-2 space-y-4">
                    <div className="flex items-center">
                      <input
                        id="density-comfortable"
                        name="density"
                        type="radio"
                        checked={appearanceSettings.density === "comfortable"}
                        onChange={() =>
                          handleAppearanceChange("density", "comfortable")
                        }
                        className="focus:ring-green-500 h-4 w-4 text-green-600 border-gray-300"
                      />
                      <label
                        htmlFor="density-comfortable"
                        className="ml-3 block text-sm font-medium text-gray-700"
                      >
                        Confortable
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        id="density-compact"
                        name="density"
                        type="radio"
                        checked={appearanceSettings.density === "compact"}
                        onChange={() =>
                          handleAppearanceChange("density", "compact")
                        }
                        className="focus:ring-green-500 h-4 w-4 text-green-600 border-gray-300"
                      />
                      <label
                        htmlFor="density-compact"
                        className="ml-3 block text-sm font-medium text-gray-700"
                      >
                        Compact
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                >
                  Enregistrer les préférences
                </button>
              </div>
            </div>
          )}

          {/* Language Tab */}
          {activeTab === "language" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium leading-6 text-gray-900">
                  Langue
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Sélectionnez votre langue préférée pour l'interface.
                </p>
              </div>

              <div className="mt-4 max-w-md">
                <fieldset>
                  <legend className="sr-only">Langue</legend>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <input
                        id="lang-fr"
                        name="language"
                        type="radio"
                        checked={language === "fr"}
                        onChange={() => setLanguage("fr")}
                        className="focus:ring-green-500 h-4 w-4 text-green-600 border-gray-300"
                      />
                      <label
                        htmlFor="lang-fr"
                        className="ml-3 block text-sm font-medium text-gray-700"
                      >
                        Français
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        id="lang-en"
                        name="language"
                        type="radio"
                        checked={language === "en"}
                        onChange={() => setLanguage("en")}
                        className="focus:ring-green-500 h-4 w-4 text-green-600 border-gray-300"
                      />
                      <label
                        htmlFor="lang-en"
                        className="ml-3 block text-sm font-medium text-gray-700"
                      >
                        English
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        id="lang-ar"
                        name="language"
                        type="radio"
                        checked={language === "ar"}
                        onChange={() => setLanguage("ar")}
                        className="focus:ring-green-500 h-4 w-4 text-green-600 border-gray-300"
                      />
                      <label
                        htmlFor="lang-ar"
                        className="ml-3 block text-sm font-medium text-gray-700"
                      >
                        العربية
                      </label>
                    </div>
                  </div>
                </fieldset>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                >
                  Enregistrer la langue
                </button>
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === "security" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium leading-6 text-gray-900">
                  Sécurité
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Configurez les paramètres de sécurité de votre compte.
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-medium text-gray-900">
                    Authentification à deux facteurs
                  </h4>
                  <div className="mt-2 space-y-4">
                    <div className="flex items-start">
                      <div className="flex items-center h-5">
                        <input
                          id="enable-2fa"
                          name="enable-2fa"
                          type="checkbox"
                          className="focus:ring-green-500 h-4 w-4 text-green-600 border-gray-300 rounded"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <label
                          htmlFor="enable-2fa"
                          className="font-medium text-gray-700"
                        >
                          Activer l'authentification à deux facteurs
                        </label>
                        <p className="text-gray-500">
                          Augmentez la sécurité de votre compte en exigeant un
                          code en plus de votre mot de passe.
                        </p>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="mt-4 inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                  >
                    <FingerPrintIcon className="-ml-1 mr-2 h-5 w-5 text-gray-500" />
                    Configurer 2FA
                  </button>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gray-900">
                    Historique des connexions
                  </h4>
                  <div className="mt-2 space-y-4">
                    <p className="text-gray-500">
                      Consultez l'historique des connexions à votre compte.
                    </p>
                    <button
                      type="button"
                      className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                    >
                      <ClockIcon className="-ml-1 mr-2 h-5 w-5 text-gray-500" />
                      Voir l'historique
                    </button>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gray-900">
                    Sessions actives
                  </h4>
                  <div className="mt-2 space-y-4">
                    <p className="text-gray-500">
                      Gérez les sessions actives de votre compte.
                    </p>
                    <button
                      type="button"
                      className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                    >
                      <ShieldCheckIcon className="-ml-1 mr-2 h-5 w-5 text-gray-500" />
                      Voir les sessions
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                >
                  Enregistrer les paramètres de sécurité
                </button>
              </div>
            </div>
          )}

          {/* Advanced Tab */}
          {activeTab === "advanced" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium leading-6 text-gray-900">
                  Paramètres avancés
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Configurez les paramètres avancés de votre compte.
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  {/* <h4 className="text-sm font-medium text-gray-900">
                    Mode développeur
                  </h4>
                  <div className="mt-2 space-y-4">
                    <div className="flex items-start">
                      <div className="flex items-center h-5">
                        <input
                          id="enable-dev-mode"
                          name="enable-dev-mode"
                          type="checkbox"
                          className="focus:ring-green-500 h-4 w-4 text-green-600 border-gray-300 rounded"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <label
                          htmlFor="enable-dev-mode"
                          className="font-medium text-gray-700"
                        >
                          Activer le mode développeur
                        </label>
                        <p className="text-gray-500">
                          Accédez aux fonctionnalités avancées et aux outils de
                          développement.
                        </p>
                      </div>
                    </div>
                  </div> */}
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gray-900">API</h4>
                  <div className="mt-2 space-y-4">
                    <p className="text-gray-500">
                      Gérez vos clés API et accédez aux informations de l'API.
                    </p>
                    <button
                      type="button"
                      className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                    >
                      <ServerIcon className="-ml-1 mr-2 h-5 w-5 text-gray-500" />
                      Gérer les clés API
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                >
                  Enregistrer les paramètres avancés
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
