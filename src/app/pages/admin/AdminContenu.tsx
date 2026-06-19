import React from "react";
import { motion } from "../../utils/motion-shim";
import {
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  Copy,
  Calendar,
  Tag,
  Image as ImageIcon,
  FileText,
  Video,
  Link as LinkIcon,
  Save,
  X,
} from "lucide-react";
import { useToast } from "../../contexts/ToastContext";

type ContentType = "article" | "page" | "blog" | "newsletter";
type ContentStatus = "Brouillon" | "Publié" | "Planifié" | "Archivé";

interface Content {
  id: number;
  title: string;
  type: ContentType;
  category: string;
  status: ContentStatus;
  author: string;
  date: string;
  views: number;
  body?: string;
  tags?: string[];
  image?: string;
}

const initialContents: Content[] = [
  {
    id: 1,
    title: "Les tendances mode africaine Printemps 2026",
    type: "article",
    category: "Mode",
    status: "Publié",
    author: "Aminata Diallo",
    date: "20 Mai 2026",
    views: 3450,
    body: "Découvrez les dernières tendances de la mode africaine pour ce printemps 2026...",
    tags: ["mode", "tendances", "printemps"],
    image: "https://images.unsplash.com/photo-1745572587171-85fbb581bdb4?w=200",
  },
  {
    id: 2,
    title: "Guide complet des soins de la peau noire",
    type: "blog",
    category: "Beauté",
    status: "Publié",
    author: "Fatou Ba",
    date: "18 Mai 2026",
    views: 2890,
    body: "Un guide détaillé pour prendre soin de votre peau...",
    tags: ["beauté", "soins", "peau"],
    image: "https://images.unsplash.com/photo-1621958180509-74e9a29b3758?w=200",
  },
  {
    id: 3,
    title: "Boutiques partenaires : Nos nouvelles collaborations",
    type: "page",
    category: "Boutiques",
    status: "Brouillon",
    author: "Koffi Mensah",
    date: "22 Mai 2026",
    views: 0,
    body: "Présentation de nos nouveaux partenaires...",
    tags: ["boutiques", "partenaires"],
  },
  {
    id: 4,
    title: "Newsletter Mai : Les incontournables du mois",
    type: "newsletter",
    category: "Newsletter",
    status: "Planifié",
    author: "Awa Sow",
    date: "25 Mai 2026",
    views: 0,
    body: "Retrouvez notre sélection du mois...",
    tags: ["newsletter", "mai"],
  },
  {
    id: 5,
    title: "Comment porter le wax avec élégance",
    type: "article",
    category: "Style",
    status: "Publié",
    author: "Aminata Diallo",
    date: "15 Mai 2026",
    views: 4120,
    body: "Le wax est un tissu emblématique de la mode africaine...",
    tags: ["wax", "style", "mode"],
    image: "https://images.unsplash.com/photo-1663044023244-fd0f2ec01a21?w=200",
  },
  {
    id: 6,
    title: "Les bijoux artisanaux : interview des créateurs",
    type: "blog",
    category: "Luxe",
    status: "Publié",
    author: "Fatou Ba",
    date: "12 Mai 2026",
    views: 1890,
    body: "Rencontre avec les artisans créateurs de bijoux...",
    tags: ["bijoux", "artisanat", "interview"],
  },
  {
    id: 7,
    title: "À propos d'IPPOO Fashion",
    type: "page",
    category: "Corporate",
    status: "Publié",
    author: "Admin",
    date: "01 Jan 2026",
    views: 8950,
    body: "IPPOO Fashion est une plateforme innovante...",
    tags: ["ippoo", "à propos"],
  },
  {
    id: 8,
    title: "Top 10 des robes de soirée pour les fêtes",
    type: "article",
    category: "Mode",
    status: "Archivé",
    author: "Aminata Diallo",
    date: "10 Déc 2025",
    views: 5670,
    body: "Notre sélection des plus belles robes...",
    tags: ["robes", "soirée", "fêtes"],
  },
];

const typeConfig = {
  article: { label: "Article", color: "bg-[#DBEAFE] text-[#1E40AF]", icon: FileText },
  page: { label: "Page", color: "bg-[#E0E7FF] text-[#3730A3]", icon: FileText },
  blog: { label: "Blog", color: "bg-[#FEF3C7] text-[#92400E]", icon: FileText },
  newsletter: { label: "Newsletter", color: "bg-[#FCE7F3] text-[#9F1239]", icon: FileText },
};

const statusConfig = {
  "Brouillon": { color: "bg-[#F3F4F6] text-[#6B7280]" },
  "Publié": { color: "bg-[#D1FAE5] text-[#065F46]" },
  "Planifié": { color: "bg-[#DBEAFE] text-[#1E40AF]" },
  "Archivé": { color: "bg-[#FEE2E2] text-[#991B1B]" },
};

export function AdminContenu() {
  const toast = useToast();
  const [contents, setContents] = React.useState<Content[]>(initialContents);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedType, setSelectedType] = React.useState<string>("Tous");
  const [selectedStatus, setSelectedStatus] = React.useState<string>("Tous");
  const [showEditor, setShowEditor] = React.useState(false);
  const [editingContent, setEditingContent] = React.useState<Content | null>(null);

  // Editor state
  const [title, setTitle] = React.useState("");
  const [contentBody, setContentBody] = React.useState("");
  const [category, setCategory] = React.useState("Mode");
  const [contentType, setContentType] = React.useState<ContentType>("article");
  const [tags, setTags] = React.useState<string[]>([]);
  const [newTag, setNewTag] = React.useState("");

  const filteredContents = contents.filter((c) => {
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === "Tous" || c.type === selectedType;
    const matchesStatus = selectedStatus === "Tous" || c.status === selectedStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const stats = [
    {
      label: "Total",
      value: contents.length,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      label: "Publiés",
      value: contents.filter((c) => c.status === "Publié").length,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      label: "Brouillons",
      value: contents.filter((c) => c.status === "Brouillon").length,
      color: "text-gray-600",
      bgColor: "bg-gray-50",
    },
    {
      label: "Vues totales",
      value: contents.reduce((sum, c) => sum + c.views, 0).toLocaleString("fr-FR"),
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
  ];

  const handleNewContent = () => {
    setEditingContent(null);
    setTitle("");
    setContentBody("");
    setCategory("Mode");
    setContentType("article");
    setTags([]);
    setShowEditor(true);
  };

  const handleEditContent = (content: Content) => {
    setEditingContent(content);
    setTitle(content.title);
    setContentBody(content.body || "");
    setCategory(content.category);
    setContentType(content.type);
    setTags(content.tags || []);
    setShowEditor(true);
  };

  const handleDuplicateContent = (content: Content) => {
    const newContent: Content = {
      ...content,
      id: Math.max(...contents.map(c => c.id)) + 1,
      title: `${content.title} (Copie)`,
      date: new Date().toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      status: "Brouillon",
      views: 0,
    };
    setContents([newContent, ...contents]);
    toast.success(`Contenu "${content.title}" dupliqué avec succès !`);
  };

  const handleDeleteContent = (id: number) => {
    const content = contents.find(c => c.id === id);
    if (content && confirm(`Êtes-vous sûr de vouloir supprimer "${content.title}" ?`)) {
      setContents(contents.filter(c => c.id !== id));
      toast.success("Contenu supprimé avec succès !");
    }
  };

  const handleAddTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag("");
    }
  };

  const handleRemoveTag = (tag: string) => {
    setTags(tags.filter(t => t !== tag));
  };

  const handleSave = (isDraft: boolean = false) => {
    if (!title.trim()) {
      toast.warning("Veuillez entrer un titre");
      return;
    }

    const now = new Date();
    const dateStr = now.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    if (editingContent) {
      // Modification
      setContents(contents.map(c =>
        c.id === editingContent.id
          ? {
              ...c,
              title,
              body: contentBody,
              category,
              type: contentType,
              tags,
              status: isDraft ? "Brouillon" : c.status,
            }
          : c
      ));
      toast.success("Contenu mis à jour avec succès !");
    } else {
      // Création
      const newContent: Content = {
        id: Math.max(...contents.map(c => c.id)) + 1,
        title,
        body: contentBody,
        category,
        type: contentType,
        tags,
        status: isDraft ? "Brouillon" : "Publié",
        author: "Admin IPPOO",
        date: dateStr,
        views: 0,
      };
      setContents([newContent, ...contents]);
      toast.success("Contenu créé avec succès !");
    }

    setShowEditor(false);
  };

  return (
    <div className="max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1A1A] m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            Gestion de Contenu (CMS)
          </h1>
          <p className="text-[#6B6355] text-sm m-0">{contents.length} contenus au total</p>
        </div>
        <button
          onClick={handleNewContent}
          className="flex items-center gap-2 bg-[#D4523A] text-white px-5 py-3 rounded-lg font-semibold text-sm hover:bg-[#C03F28] transition-all"
        >
          <Plus size={18} />
          Nouveau contenu
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-4 rounded-lg border border-black/8"
          >
            <p className="text-xs text-[#6B6355] m-0">{stat.label}</p>
            <p className={`text-2xl font-bold m-0 mt-1 ${stat.color}`}>{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg border border-black/8 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6355]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher un contenu..."
              className="w-full pl-11 pr-4 py-2.5 border border-black/15 rounded-lg outline-none focus:border-[#D4523A] transition-colors text-sm"
            />
          </div>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-4 py-2.5 border border-black/15 rounded-lg outline-none text-sm min-w-[150px]"
          >
            <option>Tous les types</option>
            <option value="article">Article</option>
            <option value="blog">Blog</option>
            <option value="page">Page</option>
            <option value="newsletter">Newsletter</option>
          </select>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-2.5 border border-black/15 rounded-lg outline-none text-sm min-w-[150px]"
          >
            <option>Tous les statuts</option>
            <option value="Brouillon">Brouillon</option>
            <option value="Publié">Publié</option>
            <option value="Planifié">Planifié</option>
            <option value="Archivé">Archivé</option>
          </select>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredContents.map((content, index) => {
          const typeInfo = typeConfig[content.type];
          const statusInfo = statusConfig[content.status];
          const TypeIcon = typeInfo.icon;

          return (
            <motion.div
              key={content.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-lg border border-black/8 overflow-hidden hover:shadow-lg transition-all group"
            >
              {content.image && (
                <div className="h-48 overflow-hidden">
                  <img
                    src={content.image}
                    alt={content.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              )}
              <div className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-semibold ${typeInfo.color}`}>
                    <TypeIcon size={12} />
                    {typeInfo.label}
                  </span>
                  <span className="text-xs text-[#6B6355]">{content.category}</span>
                </div>
                <h3 className="text-base font-bold text-[#1A1A1A] mb-2 line-clamp-2">
                  {content.title}
                </h3>
                <div className="flex items-center gap-4 text-xs text-[#6B6355] mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} />
                    {content.date}
                  </span>
                  {content.status === "Publié" && (
                    <>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Eye size={12} />
                        {content.views.toLocaleString("fr-FR")} vues
                      </span>
                    </>
                  )}
                </div>
                {content.tags && content.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {content.tags.slice(0, 3).map((tag, i) => (
                      <span key={i} className="text-xs px-2 py-0.5 bg-gray-100 text-gray-700 rounded">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${statusInfo.color}`}>
                    {content.status}
                  </span>
                  <div className="flex gap-1">
                    <button
                      onClick={() => toast.info(`Aperçu: ${content.title}`)}
                      className="p-2 hover:bg-black/5 rounded-lg transition-colors"
                      title="Voir"
                    >
                      <Eye size={14} className="text-[#6B6355]" />
                    </button>
                    <button
                      onClick={() => handleEditContent(content)}
                      className="p-2 hover:bg-black/5 rounded-lg transition-colors"
                      title="Éditer"
                    >
                      <Edit size={14} className="text-[#0066FF]" />
                    </button>
                    <button
                      onClick={() => handleDuplicateContent(content)}
                      className="p-2 hover:bg-black/5 rounded-lg transition-colors"
                      title="Dupliquer"
                    >
                      <Copy size={14} className="text-[#E8A830]" />
                    </button>
                    <button
                      onClick={() => handleDeleteContent(content.id)}
                      className="p-2 hover:bg-black/5 rounded-lg transition-colors"
                      title="Supprimer"
                    >
                      <Trash2 size={14} className="text-[#EF4444]" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Message si aucun résultat */}
      {filteredContents.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg border border-black/8">
          <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">Aucun contenu ne correspond aux filtres sélectionnés</p>
        </div>
      )}

      {/* Editor Modal */}
      {showEditor && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-start justify-center p-4 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl w-full max-w-4xl my-8 shadow-2xl"
          >
            {/* Editor Header */}
            <div className="px-6 py-4 border-b border-black/8 flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#1A1A1A] m-0">
                {editingContent ? "Éditer le contenu" : "Nouveau contenu"}
              </h2>
              <button
                onClick={() => setShowEditor(false)}
                className="p-2 hover:bg-black/5 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Editor Body */}
            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              {/* Title */}
              <div>
                <label className="block text-sm font-semibold text-[#1A1A1A] mb-2">Titre</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Entrez le titre du contenu..."
                  className="w-full px-4 py-2.5 border border-black/15 rounded-lg outline-none focus:border-[#D4523A] transition-colors text-sm"
                />
              </div>

              {/* Type & Category */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#1A1A1A] mb-2">Type</label>
                  <select
                    value={contentType}
                    onChange={(e) => setContentType(e.target.value as ContentType)}
                    className="w-full px-4 py-2.5 border border-black/15 rounded-lg outline-none focus:border-[#D4523A] transition-colors text-sm"
                  >
                    <option value="article">Article</option>
                    <option value="blog">Blog</option>
                    <option value="page">Page</option>
                    <option value="newsletter">Newsletter</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1A1A1A] mb-2">Catégorie</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-2.5 border border-black/15 rounded-lg outline-none focus:border-[#D4523A] transition-colors text-sm"
                  >
                    <option>Mode</option>
                    <option>Beauté</option>
                    <option>Lifestyle</option>
                    <option>Luxe</option>
                    <option>Style</option>
                    <option>Tendances</option>
                  </select>
                </div>
              </div>

              {/* Content Editor */}
              <div>
                <label className="block text-sm font-semibold text-[#1A1A1A] mb-2">Contenu</label>
                <div className="border border-black/15 rounded-lg overflow-hidden">
                  {/* Toolbar */}
                  <div className="bg-[#F8F9FA] border-b border-black/8 p-2 flex gap-1 flex-wrap">
                    <button
                      onClick={() => toast.info("Fonctionnalité Gras - En cours de développement")}
                      className="p-2 hover:bg-white rounded transition-colors"
                      title="Gras"
                    >
                      <strong>B</strong>
                    </button>
                    <button
                      onClick={() => toast.info("Fonctionnalité Italique - En cours de développement")}
                      className="p-2 hover:bg-white rounded transition-colors"
                      title="Italique"
                    >
                      <em>I</em>
                    </button>
                    <button
                      onClick={() => toast.info("Fonctionnalité Souligné - En cours de développement")}
                      className="p-2 hover:bg-white rounded transition-colors"
                      title="Souligné"
                    >
                      <u>U</u>
                    </button>
                    <div className="w-px bg-black/15" />
                    <button
                      onClick={() => toast.info("Fonctionnalité Image - En cours de développement")}
                      className="p-2 hover:bg-white rounded transition-colors"
                      title="Image"
                    >
                      <ImageIcon size={16} />
                    </button>
                    <button
                      onClick={() => toast.info("Fonctionnalité Vidéo - En cours de développement")}
                      className="p-2 hover:bg-white rounded transition-colors"
                      title="Vidéo"
                    >
                      <Video size={16} />
                    </button>
                    <button
                      onClick={() => toast.info("Fonctionnalité Lien - En cours de développement")}
                      className="p-2 hover:bg-white rounded transition-colors"
                      title="Lien"
                    >
                      <LinkIcon size={16} />
                    </button>
                  </div>
                  {/* Textarea */}
                  <textarea
                    value={contentBody}
                    onChange={(e) => setContentBody(e.target.value)}
                    placeholder="Rédigez votre contenu ici..."
                    rows={12}
                    className="w-full px-4 py-3 outline-none text-sm resize-none"
                  />
                </div>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-semibold text-[#1A1A1A] mb-2">Tags</label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), handleAddTag())}
                    placeholder="Ajouter un tag..."
                    className="flex-1 px-4 py-2 border border-black/15 rounded-lg outline-none focus:border-[#D4523A] transition-colors text-sm"
                  />
                  <button
                    onClick={handleAddTag}
                    className="px-4 py-2 bg-[#F8F9FA] border border-black/15 rounded-lg hover:bg-[#E5E7EB] transition-colors text-sm font-semibold"
                  >
                    <Tag size={16} />
                  </button>
                </div>
                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-[#D4523A]/10 text-[#D4523A] rounded-full text-xs font-semibold"
                      >
                        {tag}
                        <button
                          onClick={() => handleRemoveTag(tag)}
                          className="hover:bg-[#D4523A]/20 rounded-full p-0.5 transition-colors"
                        >
                          <X size={12} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Editor Footer */}
            <div className="px-6 py-4 border-t border-black/8 flex items-center justify-between">
              <button
                onClick={() => setShowEditor(false)}
                className="px-5 py-2.5 border border-black/15 rounded-lg hover:bg-[#F8F9FA] transition-colors text-sm font-semibold"
              >
                Annuler
              </button>
              <div className="flex gap-3">
                <button
                  onClick={() => handleSave(true)}
                  className="px-5 py-2.5 border border-black/15 rounded-lg hover:bg-[#F8F9FA] transition-colors text-sm font-semibold"
                >
                  Sauver comme brouillon
                </button>
                <button
                  onClick={() => handleSave(false)}
                  className="flex items-center gap-2 px-5 py-2.5 bg-[#D4523A] text-white rounded-lg hover:bg-[#C03F28] transition-colors text-sm font-semibold"
                >
                  <Save size={16} />
                  Publier
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
