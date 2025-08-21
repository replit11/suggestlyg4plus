import React, { useState } from &#39;react&#39;;
import { Routes, Route, Link } from &#39;react-router-dom&#39;;
import { Helmet } from &#39;react-helmet-async&#39;;
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  Globe,
  Palette,
  FileText,
  ArrowLeft,
  Save,
  X,
  Settings } from &#39;lucide-react&#39;;
import { useSiteManager } from &#39;../hooks/useSiteManager&#39;;
import toast from &#39;react-hot-toast&#39;;
import SettingsPanel from &#39;./SettingsPanel&#39;;

const SiteManager = ($2) => {
  const { sites, addSite, updateSite, deleteSite } = useSiteManager();
  const [isAddingSite, setIsAddingSite] = useState(false);
  const [editingSite, setEditingSite] = useState(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [globalSettings, setGlobalSettings] = useState({
    language: &#39;en&#39;,
    timezone: &#39;UTC&#39;,
    theme: &#39;light&#39;,
    autoSave: true,
    emailNotifications: true,
    pushNotifications: false,
    analytics: true,
    debugMode: false,
  });
  // const navigate = useNavigate();

  const handleAddSite = (siteData) => {
    try {
      const newSite = addSite(siteData);
      setIsAddingSite(false);
      toast.success(`Site &quot;${newSite.name}&quot; created successfully!`);
    } catch (error) {
      toast.error(&#39;Failed to create site&#39;);
    }
  };

  const handleUpdateSite = (siteId, updates) => {
    try {
      updateSite(siteId, updates);
      setEditingSite(null);
      toast.success(&#39;Site updated successfully!&#39;);
    } catch (error) {
      toast.error(&#39;Failed to update site&#39;);
    }
  };

  const handleDeleteSite = (siteId, siteName) => {
    if (window.confirm(`Are you sure you want to delete &quot;${siteName}&quot;?`)) {
      try {
        deleteSite(siteId);
        toast.success(`Site &quot;${siteName}&quot; deleted successfully!`);
      } catch (error) {
        toast.error(&#39;Failed to delete site&#39;);
      }
    }
  };

  const handlePreviewSite = (site) => {
    // Navigate to the site&#39;s path for preview
    window.open(site.path, &#39;_blank&#39;);
  };

  const handleSaveSettings = async (newSettings) => {
    setGlobalSettings(newSettings);
    // Save to localStorage
    localStorage.setItem(&#39;suggestly_global_settings&#39;, JSON.stringify(newSettings));
  };

  return (
    <>
      <Helmet>
        <title>Site Manager - SUGGESTLY ELITE</title>
        <meta name=&quot;description&quot; content=&quot;Manage your hosted websites&quot; />
      </Helmet>

      <div className=&quot;min-h-screen bg-gray-50&quot;>
        {/* Header */}
        <div className=&quot;bg-white shadow-sm border-b&quot;>
          <div className=&quot;max-w-7xl mx-auto px-4 sm:px-6 lg:px-8&quot;>
            <div className=&quot;flex justify-between items-center py-6&quot;>
              <div className=&quot;flex items-center space-x-4&quot;>
                <Link
                  to=&quot;/&quot;
                  className=&quot;flex items-center space-x-2 text-gray-600 hover:text-gray-900&quot;
                >
                  <ArrowLeft size={20} />
                  <span>Back to Platform</span>
                </Link>
                <div className=&quot;h-6 w-px bg-gray-300&quot;></div>
                <h1 className=&quot;text-2xl font-bold text-gray-900&quot;>Site Manager</h1>
              </div>
              <div className=&quot;flex items-center space-x-3&quot;>
                <button
                  onClick={() => setIsSettingsOpen(true)}
                  className=&quot;flex items-center space-x-2 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors&quot;
                >
                  <Settings size={20} />
                  <span>Settings</span>
                </button>
                <button
                  onClick={() => setIsAddingSite(true)}
                  className=&quot;flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors&quot;
                >
                  <Plus size={20} />
                  <span>Add New Site</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className=&quot;max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8&quot;>
          <Routes>
            <Route
              path=&quot;/&quot;
              element={
                <SitesList
                  sites={sites}
                  onEdit={setEditingSite}
                  onDelete={handleDeleteSite}
                  onPreview={handlePreviewSite}
                />
              }
            />
            <Route
              path=&quot;/add&quot;
              element={
                <SiteForm
                  onSubmit={handleAddSite}
                  onCancel={() => setIsAddingSite(false)}
                  mode=&quot;add&quot;
                />
              }
            />
            <Route
              path=&quot;/edit/:siteId&quot;
              element={
                <SiteForm
                  onSubmit={handleUpdateSite}
                  onCancel={() => setEditingSite(null)}
                  mode=&quot;edit&quot;
                  site={editingSite}
                />
              }
            />
          </Routes>

          {/* Add Site Modal */}
          {isAddingSite && (
            <div className=&quot;fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50&quot;>
              <div className=&quot;bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto&quot;>
                <SiteForm
                  onSubmit={handleAddSite}
                  onCancel={() => setIsAddingSite(false)}
                  mode=&quot;add&quot;
                />
              </div>
            </div>
          )}

          {/* Edit Site Modal */}
          {editingSite && (
            <div className=&quot;fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50&quot;>
              <div className=&quot;bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto&quot;>
                <SiteForm
                  onSubmit={handleUpdateSite}
                  onCancel={() => setEditingSite(null)}
                  mode=&quot;edit&quot;
                  site={editingSite}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Settings Panel */}
      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={globalSettings}
        onSave={handleSaveSettings}
        title=&quot;Site Manager Settings&quot;
      />
    </>
  );
};

const SitesList = ($2) => {
  if (sites.length === 0) {
    return (
      <div className=&quot;text-center py-12&quot;>
        <Globe size={48} className=&quot;mx-auto text-gray-400 mb-4&quot; />
        <h3 className=&quot;text-lg font-medium text-gray-900 mb-2&quot;>No sites yet</h3>
        <p className=&quot;text-gray-500 mb-6&quot;>Create your first website to get started</p>
      </div>
    );
  }

  return (
    <div className=&quot;grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6&quot;>
      {sites.map((site) => (
        <SiteCard
          key={site.id}
          site={site}
          onEdit={() => onEdit(site)}
          onDelete={() => onDelete(site.id, site.name)}
          onPreview={() => onPreview(site)}
        />
      ))}
    </div>
  );
};

const SiteCard = ($2) => {
  return (
    <div className=&quot;bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow&quot;>
      <div className=&quot;p-6&quot;>
        <div className=&quot;flex items-start justify-between mb-4&quot;>
          <div>
            <h3 className=&quot;text-lg font-semibold text-gray-900 mb-1&quot;>{site.name}</h3>
            <p className=&quot;text-sm text-gray-500&quot;>{site.theme} theme</p>
          </div>
          <div className=&quot;flex items-center space-x-2&quot;>
            <button
              onClick={onPreview}
              className=&quot;p-2 text-gray-400 hover:text-blue-600 transition-colors&quot;
              title=&quot;Preview site&quot;
            >
              <Eye size={16} />
            </button>
            <button
              onClick={onEdit}
              className=&quot;p-2 text-gray-400 hover:text-green-600 transition-colors&quot;
              title=&quot;Edit site&quot;
            >
              <Edit size={16} />
            </button>
            <button
              onClick={onDelete}
              className=&quot;p-2 text-gray-400 hover:text-red-600 transition-colors&quot;
              title=&quot;Delete site&quot;
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>

        <div className=&quot;space-y-3&quot;>
          <div className=&quot;flex items-center space-x-2 text-sm text-gray-600&quot;>
            <Globe size={14} />
            <span>{site.subdomain}.suggestlyg4plus.io</span>
          </div>
          <div className=&quot;flex items-center space-x-2 text-sm text-gray-600&quot;>
            <FileText size={14} />
            <span>{site.path}</span>
          </div>
          <div className=&quot;flex items-center space-x-2 text-sm text-gray-600&quot;>
            <Palette size={14} />
            <span>Primary: {site.settings?.primaryColor}</span>
          </div>
        </div>

        <div className=&quot;mt-4 pt-4 border-t border-gray-100&quot;>
          <div className=&quot;flex items-center justify-between text-xs text-gray-500&quot;>
            <span>Created: {new Date(site.createdAt).toLocaleDateString()}</span>
            <span>Updated: {new Date(site.updatedAt).toLocaleDateString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const SiteForm = ($2) => {
  const [formData, setFormData] = useState({
    name: site?.name || &#39;&#39;,
    subdomain: site?.subdomain || &#39;&#39;,
    path: site?.path || &#39;&#39;,
    theme: site?.theme || &#39;modern&#39;,
    content: {
      title: site?.content?.title || &#39;&#39;,
      description: site?.content?.description || &#39;&#39;,
      sections: site?.content?.sections || [],
    },
    settings: {
      primaryColor: site?.settings?.primaryColor || &#39;#3b82f6&#39;,
      secondaryColor: site?.settings?.secondaryColor || &#39;#1e40af&#39;,
      fontFamily: site?.settings?.fontFamily || &#39;Inter&#39;,
      enableAnalytics: site?.settings?.enableAnalytics ?? true,
    } });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === &#39;edit&#39;) {
      onSubmit(site.id, formData);
    } else {
      onSubmit(formData);
    }
  };

  const addSection = () => {
    setFormData((prev) => ({
      ...prev,
      content: {
        ...prev.content,
        sections: [
          ...prev.content.sections,
          {
            type: &#39;hero&#39;,
            title: &#39;&#39;,
            subtitle: &#39;&#39;,
            content: &#39;&#39;,
          },
        ],
      } }));
  };

  const updateSection = (index, updates) => {
    setFormData((prev) => ({
      ...prev,
      content: {
        ...prev.content,
        sections: prev.content.sections.map((section, i) =>
          i === index ? { ...section, ...updates } : section
        ),
      } }));
  };

  const removeSection = (index) => {
    setFormData((prev) => ({
      ...prev,
      content: {
        ...prev.content,
        sections: prev.content.sections.filter((_, i) => i !==index),
      } }));
  };

  return (
    <form onSubmit={handleSubmit} className=&quot;space-y-6&quot;>
      <div className=&quot;flex items-center justify-between&quot;>
        <h2 className=&quot;text-xl font-semibold text-gray-900&quot;>
          {mode === &#39;add&#39; ? &#39;Add New Site&#39; : &#39;Edit Site&#39;}
        </h2>
        <button type=&quot;button&quot; onClick={onCancel} className=&quot;p-2 text-gray-400 hover:text-gray-600&quot;>
          <X size={20} />
        </button>
      </div>

      {/* Basic Information */}
      <div className=&quot;grid grid-cols-1 md:grid-cols-2 gap-4&quot;>
        <div>
          <label className=&quot;block text-sm font-medium text-gray-700 mb-2&quot;>Site Name</label>
          <input
            type=&quot;text&quot;
            value={formData.name}
            onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
            className=&quot;w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500&quot;
            required
          />
        </div>
        <div>
          <label className=&quot;block text-sm font-medium text-gray-700 mb-2&quot;>Subdomain</label>
          <input
            type=&quot;text&quot;
            value={formData.subdomain}
            onChange={(e) => setFormData((prev) => ({ ...prev, subdomain: e.target.value }))}
            className=&quot;w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500&quot;
            placeholder=&quot;my-site&quot;
            required
          />
        </div>
        <div>
          <label className=&quot;block text-sm font-medium text-gray-700 mb-2&quot;>Path</label>
          <input
            type=&quot;text&quot;
            value={formData.path}
            onChange={(e) => setFormData((prev) => ({ ...prev, path: e.target.value }))}
            className=&quot;w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500&quot;
            placeholder=&quot;/my-site&quot;
            required
          />
        </div>
        <div>
          <label className=&quot;block text-sm font-medium text-gray-700 mb-2&quot;>Theme</label>
          <select
            value={formData.theme}
            onChange={(e) => setFormData((prev) => ({ ...prev, theme: e.target.value }))}
            className=&quot;w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500&quot;
          >
            <option value=&quot;modern&quot;>Modern</option>
            <option value=&quot;minimal&quot;>Minimal</option>
            <option value=&quot;classic&quot;>Classic</option>
            <option value=&quot;dark&quot;>Dark</option>
          </select>
        </div>
      </div>

      {/* Content */}
      <div>
        <label className=&quot;block text-sm font-medium text-gray-700 mb-2&quot;>Site Title</label>
        <input
          type=&quot;text&quot;
          value={formData.content.title}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              content: { ...prev.content, title: e.target.value } }))
          }
          className=&quot;w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500&quot;
          required
        />
      </div>

      <div>
        <label className=&quot;block text-sm font-medium text-gray-700 mb-2&quot;>Description</label>
        <textarea
          value={formData.content.description}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              content: { ...prev.content, description: e.target.value } }))
          }
          rows={3}
          className=&quot;w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500&quot;
        />
      </div>

      {/* Sections */}
      <div>
        <div className=&quot;flex items-center justify-between mb-4&quot;>
          <label className=&quot;block text-sm font-medium text-gray-700&quot;>Page Sections</label>
          <button
            type=&quot;button&quot;
            onClick={addSection}
            className=&quot;flex items-center space-x-2 text-sm text-blue-600 hover:text-blue-700&quot;
          >
            <Plus size={16} />
            <span>Add Section</span>
          </button>
        </div>

        <div className=&quot;space-y-4&quot;>
          {formData.content.sections.map((section, index) => (
            <div key={index} className=&quot;border border-gray-200 rounded-lg p-4&quot;>
              <div className=&quot;flex items-center justify-between mb-3&quot;>
                <h4 className=&quot;font-medium text-gray-900&quot;>Section {index + 1}</h4>
                <button
                  type=&quot;button&quot;
                  onClick={() => removeSection(index)}
                  className=&quot;text-red-600 hover:text-red-700&quot;
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div className=&quot;grid grid-cols-1 md:grid-cols-2 gap-4&quot;>
                <div>
                  <label className=&quot;block text-sm font-medium text-gray-700 mb-1&quot;>Type</label>
                  <select
                    value={section.type}
                    onChange={(e) => updateSection(index, { type: e.target.value })}
                    className=&quot;w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500&quot;
                  >
                    <option value=&quot;hero&quot;>Hero</option>
                    <option value=&quot;about&quot;>About</option>
                    <option value=&quot;projects&quot;>Projects</option>
                    <option value=&quot;posts&quot;>Posts</option>
                    <option value=&quot;contact&quot;>Contact</option>
                  </select>
                </div>
                <div>
                  <label className=&quot;block text-sm font-medium text-gray-700 mb-1&quot;>Title</label>
                  <input
                    type=&quot;text&quot;
                    value={section.title}
                    onChange={(e) => updateSection(index, { title: e.target.value })}
                    className=&quot;w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500&quot;
                  />
                </div>
                <div>
                  <label className=&quot;block text-sm font-medium text-gray-700 mb-1&quot;>Subtitle</label>
                  <input
                    type=&quot;text&quot;
                    value={section.subtitle}
                    onChange={(e) => updateSection(index, { subtitle: e.target.value })}
                    className=&quot;w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500&quot;
                  />
                </div>
                <div>
                  <label className=&quot;block text-sm font-medium text-gray-700 mb-1&quot;>Content</label>
                  <textarea
                    value={section.content}
                    onChange={(e) => updateSection(index, { content: e.target.value })}
                    rows={2}
                    className=&quot;w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500&quot;
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Settings */}
      <div>
        <h3 className=&quot;text-lg font-medium text-gray-900 mb-4&quot;>Site Settings</h3>
        <div className=&quot;grid grid-cols-1 md:grid-cols-2 gap-4&quot;>
          <div>
            <label className=&quot;block text-sm font-medium text-gray-700 mb-2&quot;>Primary Color</label>
            <input
              type=&quot;color&quot;
              value={formData.settings.primaryColor}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  settings: { ...prev.settings, primaryColor: e.target.value } }))
              }
              className=&quot;w-full h-10 border border-gray-300 rounded-md&quot;
            />
          </div>
          <div>
            <label className=&quot;block text-sm font-medium text-gray-700 mb-2&quot;>Secondary Color</label>
            <input
              type=&quot;color&quot;
              value={formData.settings.secondaryColor}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  settings: {
                    ...prev.settings,
                    secondaryColor: e.target.value,
                  } }))
              }
              className=&quot;w-full h-10 border border-gray-300 rounded-md&quot;
            />
          </div>
          <div>
            <label className=&quot;block text-sm font-medium text-gray-700 mb-2&quot;>Font Family</label>
            <select
              value={formData.settings.fontFamily}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  settings: { ...prev.settings, fontFamily: e.target.value } }))
              }
              className=&quot;w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500&quot;
            >
              <option value=&quot;Inter&quot;>Inter</option>
              <option value=&quot;Roboto&quot;>Roboto</option>
              <option value=&quot;Open Sans&quot;>Open Sans</option>
              <option value=&quot;Playfair Display&quot;>Playfair Display</option>
            </select>
          </div>
          <div className=&quot;flex items-center&quot;>
            <input
              type=&quot;checkbox&quot;
              id=&quot;enableAnalytics&quot;
              checked={formData.settings.enableAnalytics}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  settings: {
                    ...prev.settings,
                    enableAnalytics: e.target.checked,
                  } }))
              }
              className=&quot;h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded&quot;
            />
            <label htmlFor=&quot;enableAnalytics&quot; className=&quot;ml-2 block text-sm text-gray-900&quot;>
              Enable Analytics
            </label>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className=&quot;flex items-center justify-end space-x-4 pt-6 border-t border-gray-200&quot;>
        <button
          type=&quot;button&quot;
          onClick={onCancel}
          className=&quot;px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors&quot;
        >
          Cancel
        </button>
        <button
          type=&quot;submit&quot;
          className=&quot;flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors&quot;
        >
          <Save size={16} />
          <span>{mode === &#39;add&#39; ? &#39;Create Site&#39; : &#39;Update Site&#39;}</span>
        </button>
      </div>
    </form>
  );
};

export default SiteManager;
