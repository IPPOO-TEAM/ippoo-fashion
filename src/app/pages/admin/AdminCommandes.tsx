import React from "react";
import { motion } from "../../utils/motion-shim";
import {
  Search,
  Download,
  Eye,
  Printer,
  Package,
  Truck,
  CheckCircle,
  XCircle,
  Clock,
  X,
  MapPin,
  Phone,
  Mail,
  Calendar,
  CreditCard,
  FileText,
  FileSpreadsheet,
} from "lucide-react";
import {
  exportToCSV,
  exportToExcel,
  exportToJSON,
  formatDataForExport,
  generateFilename,
  exportToPDF,
} from "../../utils/export";
import { useToast } from "../../contexts/ToastContext";

function formatFCFA(n: number) {
  return n.toLocaleString("fr-FR") + " FCFA";
}

type OrderStatus = "En attente" | "En préparation" | "En livraison" | "Livré" | "Annulé";

interface Order {
  id: string;
  customer: string;
  email: string;
  phone?: string;
  address?: string;
  date: string;
  amount: number;
  items: number;
  itemsDetail?: { name: string; quantity: number; price: number }[];
  status: OrderStatus;
  payment: string;
  shipping: string;
}

const initialOrders: Order[] = [
  {
    id: "#CMD-2847",
    customer: "Aminata Diallo",
    email: "aminata.d@email.com",
    phone: "+225 07 12 34 56 78",
    address: "Cocody Angré, Abidjan",
    date: "22 Mai 2026, 14:35",
    amount: 125000,
    items: 3,
    itemsDetail: [
      { name: "Robe Ankara", quantity: 1, price: 45000 },
      { name: "Boucles d'oreilles", quantity: 2, price: 40000 },
    ],
    status: "En préparation",
    payment: "Payé",
    shipping: "Standard",
  },
  {
    id: "#CMD-2846",
    customer: "Koffi Mensah",
    email: "koffi.m@email.com",
    phone: "+225 07 23 45 67 89",
    address: "Plateau, Abidjan",
    date: "22 Mai 2026, 13:12",
    amount: 89000,
    items: 2,
    status: "Livré",
    payment: "Payé",
    shipping: "Express",
  },
  {
    id: "#CMD-2845",
    customer: "Fatou Ba",
    email: "fatou.ba@email.com",
    phone: "+225 07 34 56 78 90",
    address: "Marcory Zone 4, Abidjan",
    date: "22 Mai 2026, 11:48",
    amount: 234000,
    items: 5,
    status: "En livraison",
    payment: "Payé",
    shipping: "Standard",
  },
  {
    id: "#CMD-2844",
    customer: "Ibrahim Traoré",
    email: "ibrahim.t@email.com",
    date: "22 Mai 2026, 10:23",
    amount: 56000,
    items: 1,
    status: "Annulé",
    payment: "Remboursé",
    shipping: "Standard",
  },
  {
    id: "#CMD-2843",
    customer: "Awa Sow",
    email: "awa.sow@email.com",
    phone: "+225 07 56 78 90 12",
    address: "Yopougon, Abidjan",
    date: "22 Mai 2026, 09:15",
    amount: 178000,
    items: 4,
    status: "Livré",
    payment: "Payé",
    shipping: "Express",
  },
  {
    id: "#CMD-2842",
    customer: "Moussa Koné",
    email: "moussa.k@email.com",
    date: "21 Mai 2026, 18:42",
    amount: 95000,
    items: 2,
    status: "En attente",
    payment: "En attente",
    shipping: "Standard",
  },
  {
    id: "#CMD-2841",
    customer: "Mariam Diop",
    email: "mariam.d@email.com",
    phone: "+225 07 78 90 12 34",
    address: "Bouaké Centre",
    date: "21 Mai 2026, 16:28",
    amount: 310000,
    items: 6,
    status: "En préparation",
    payment: "Payé",
    shipping: "Express",
  },
  {
    id: "#CMD-2840",
    customer: "Youssouf Camara",
    email: "youssouf.c@email.com",
    date: "21 Mai 2026, 14:55",
    amount: 142000,
    items: 3,
    status: "Livré",
    payment: "Payé",
    shipping: "Standard",
  },
];

const statusConfig: Record<OrderStatus, { color: string; icon: any }> = {
  "En attente": { color: "bg-[#FEF3C7] text-[#92400E]", icon: Clock },
  "En préparation": { color: "bg-[#DBEAFE] text-[#1E40AF]", icon: Package },
  "En livraison": { color: "bg-[#E0E7FF] text-[#3730A3]", icon: Truck },
  "Livré": { color: "bg-[#D1FAE5] text-[#065F46]", icon: CheckCircle },
  "Annulé": { color: "bg-[#FEE2E2] text-[#991B1B]", icon: XCircle },
};

export function AdminCommandes() {
  const toast = useToast();
  const [orders, setOrders] = React.useState<Order[]>(initialOrders);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedStatus, setSelectedStatus] = React.useState("Tous");
  const [showExportMenu, setShowExportMenu] = React.useState(false);
  const [showDetailModal, setShowDetailModal] = React.useState(false);
  const [selectedOrder, setSelectedOrder] = React.useState<Order | null>(null);
  const [showStatusMenu, setShowStatusMenu] = React.useState<string | null>(null);

  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === "Tous" || o.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const handleExport = (format: "csv" | "excel" | "json") => {
    const data = formatDataForExport(filteredOrders.map(o => ({
      orderNumber: o.id,
      customer: o.customer,
      date: o.date,
      amount: formatFCFA(o.amount),
      paymentStatus: o.payment,
      deliveryStatus: o.status,
    })), "orders");

    const filename = generateFilename("commandes");

    switch (format) {
      case "csv":
        exportToCSV(data, filename);
        break;
      case "excel":
        exportToExcel(data, filename, "Commandes");
        break;
      case "json":
        exportToJSON(data, filename);
        break;
    }

    setShowExportMenu(false);
  };

  const handleViewDetails = (order: Order) => {
    setSelectedOrder(order);
    setShowDetailModal(true);
  };

  const handleChangeStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders(orders.map(o =>
      o.id === orderId ? { ...o, status: newStatus } : o
    ));
    setShowStatusMenu(null);
    toast.success(`Statut de la commande ${orderId} changé en "${newStatus}"`);
  };

  const handlePrintInvoice = (order: Order) => {
    const invoiceHTML = `
      <div style="max-width: 800px; margin: 0 auto; font-family: Arial, sans-serif;">
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #D4523A;">IPPOO FASHION</h1>
          <h2>FACTURE</h2>
        </div>
        <div style="margin-bottom: 20px;">
          <p><strong>Numéro de commande:</strong> ${order.id}</p>
          <p><strong>Date:</strong> ${order.date}</p>
        </div>
        <div style="margin-bottom: 20px;">
          <h3>Client:</h3>
          <p><strong>${order.customer}</strong></p>
          <p>Email: ${order.email}</p>
          ${order.phone ? `<p>Téléphone: ${order.phone}</p>` : ''}
          ${order.address ? `<p>Adresse: ${order.address}</p>` : ''}
        </div>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <thead>
            <tr style="background-color: #f3f4f6;">
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">Article</th>
              <th style="border: 1px solid #ddd; padding: 8px; text-align: center;">Quantité</th>
              <th style="border: 1px solid #ddd; padding: 8px; text-align: right;">Prix</th>
            </tr>
          </thead>
          <tbody>
            ${order.itemsDetail ? order.itemsDetail.map(item => `
              <tr>
                <td style="border: 1px solid #ddd; padding: 8px;">${item.name}</td>
                <td style="border: 1px solid #ddd; padding: 8px; text-align: center;">${item.quantity}</td>
                <td style="border: 1px solid #ddd; padding: 8px; text-align: right;">${formatFCFA(item.price)}</td>
              </tr>
            `).join('') : `
              <tr>
                <td colspan="3" style="border: 1px solid #ddd; padding: 8px; text-align: center;">
                  ${order.items} article(s)
                </td>
              </tr>
            `}
          </tbody>
        </table>
        <div style="text-align: right; margin-bottom: 20px;">
          <p style="font-size: 18px;"><strong>TOTAL: ${formatFCFA(order.amount)}</strong></p>
          <p>Mode de livraison: ${order.shipping}</p>
          <p>Statut paiement: ${order.payment}</p>
        </div>
        <div style="margin-top: 40px; text-align: center; font-size: 12px; color: #666;">
          <p>IPPOO FASHION - Magazine mode et marketplace africaine</p>
          <p>Merci pour votre commande !</p>
        </div>
      </div>
    `;

    exportToPDF(invoiceHTML, `Facture_${order.id}`);
  };

  return (
    <div className="max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1A1A] m-0 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            Gestion des Commandes
          </h1>
          <p className="text-[#6B6355] text-sm m-0">{orders.length} commandes totales</p>
        </div>
        <div className="relative">
          <button
            onClick={() => setShowExportMenu(!showExportMenu)}
            className="flex items-center gap-2 bg-[#D4523A] text-white px-5 py-3 rounded-lg font-semibold text-sm hover:bg-[#C03F28] transition-all"
          >
            <Download size={18} />
            Exporter
          </button>
          {showExportMenu && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-200 shadow-lg rounded-lg overflow-hidden z-10">
              <button
                onClick={() => handleExport("csv")}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
              >
                <FileText size={16} className="text-gray-600" />
                <span className="text-sm text-gray-900">CSV</span>
              </button>
              <button
                onClick={() => handleExport("excel")}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
              >
                <FileSpreadsheet size={16} className="text-gray-600" />
                <span className="text-sm text-gray-900">Excel</span>
              </button>
              <button
                onClick={() => handleExport("json")}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
              >
                <FileText size={16} className="text-gray-600" />
                <span className="text-sm text-gray-900">JSON</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-6">
        {Object.entries(statusConfig).map(([status, config]) => {
          const Icon = config.icon;
          const count = orders.filter(o => o.status === status).length;
          return (
            <div key={status} className="bg-white p-4 rounded-lg border border-black/8">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 ${config.color} rounded-lg flex items-center justify-center`}>
                  <Icon size={20} />
                </div>
                <div>
                  <p className="text-xs text-[#6B6355] m-0">{status}</p>
                  <p className="text-lg font-bold text-[#1A1A1A] m-0">{count}</p>
                </div>
              </div>
            </div>
          );
        })}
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
              placeholder="Rechercher par numéro ou client..."
              className="w-full pl-11 pr-4 py-2.5 border border-black/15 rounded-lg outline-none focus:border-[#D4523A] transition-colors text-sm"
            />
          </div>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-2.5 border border-black/15 rounded-lg outline-none text-sm min-w-[180px]"
          >
            <option>Tous</option>
            {Object.keys(statusConfig).map(status => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-lg border border-black/8 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F8F9FA] border-b border-black/8">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-[#6B6355] uppercase">Commande</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-[#6B6355] uppercase">Client</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-[#6B6355] uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-[#6B6355] uppercase">Montant</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-[#6B6355] uppercase">Paiement</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-[#6B6355] uppercase">Statut</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-[#6B6355] uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order, index) => {
                const config = statusConfig[order.status];
                const StatusIcon = config.icon;
                return (
                  <motion.tr
                    key={order.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-black/8 hover:bg-[#F8F9FA] transition-colors"
                  >
                    <td className="px-6 py-4">
                      <span className="text-sm font-semibold text-[#1A1A1A]">{order.id}</span>
                      <p className="text-xs text-[#6B6355] m-0 mt-1">{order.items} article(s)</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium text-[#1A1A1A] m-0">{order.customer}</p>
                      <p className="text-xs text-[#6B6355] m-0">{order.email}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#6B6355]">{order.date}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-[#1A1A1A]">
                      {formatFCFA(order.amount)}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2 py-1 rounded text-xs font-semibold ${
                        order.payment === "Payé"
                          ? "bg-[#D1FAE5] text-[#065F46]"
                          : "bg-[#FEF3C7] text-[#92400E]"
                      }`}>
                        {order.payment}
                      </span>
                    </td>
                    <td className="px-6 py-4 relative">
                      <button
                        onClick={() => setShowStatusMenu(showStatusMenu === order.id ? null : order.id)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${config.color} hover:opacity-80 transition-opacity`}
                      >
                        <StatusIcon size={12} />
                        {order.status}
                      </button>
                      {showStatusMenu === order.id && (
                        <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 shadow-lg rounded-lg overflow-hidden z-20">
                          {Object.entries(statusConfig).map(([status, cfg]) => {
                            const Icon = cfg.icon;
                            return (
                              <button
                                key={status}
                                onClick={() => handleChangeStatus(order.id, status as OrderStatus)}
                                className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-50 transition-colors text-left"
                              >
                                <Icon size={14} />
                                <span className="text-sm">{status}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleViewDetails(order)}
                          className="p-2 hover:bg-black/5 rounded-lg transition-colors"
                          title="Voir les détails"
                        >
                          <Eye size={16} className="text-[#6B6355]" />
                        </button>
                        <button
                          onClick={() => handlePrintInvoice(order)}
                          className="p-2 hover:bg-black/5 rounded-lg transition-colors"
                          title="Imprimer la facture"
                        >
                          <Printer size={16} className="text-[#0066FF]" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {showDetailModal && selectedOrder && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl w-full max-w-3xl shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white">
              <h2 className="text-xl font-bold text-gray-900">
                Détails de la commande {selectedOrder.id}
              </h2>
              <button
                onClick={() => setShowDetailModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Statut */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {React.createElement(statusConfig[selectedOrder.status].icon, { size: 24 })}
                  <div>
                    <p className="text-sm text-gray-600">Statut</p>
                    <p className="text-lg font-bold">{selectedOrder.status}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Date</p>
                  <p className="text-lg font-semibold">{selectedOrder.date}</p>
                </div>
              </div>

              {/* Informations client */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Informations client</h3>
                <div className="space-y-2">
                  <p className="text-sm"><strong>Nom:</strong> {selectedOrder.customer}</p>
                  <p className="text-sm flex items-center gap-2">
                    <Mail size={14} className="text-gray-500" />
                    {selectedOrder.email}
                  </p>
                  {selectedOrder.phone && (
                    <p className="text-sm flex items-center gap-2">
                      <Phone size={14} className="text-gray-500" />
                      {selectedOrder.phone}
                    </p>
                  )}
                  {selectedOrder.address && (
                    <p className="text-sm flex items-center gap-2">
                      <MapPin size={14} className="text-gray-500" />
                      {selectedOrder.address}
                    </p>
                  )}
                </div>
              </div>

              {/* Articles */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Articles commandés</h3>
                {selectedOrder.itemsDetail ? (
                  <div className="space-y-2">
                    {selectedOrder.itemsDetail.map((item, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-gray-600">Quantité: {item.quantity}</p>
                        </div>
                        <p className="font-semibold">{formatFCFA(item.price)}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-600">{selectedOrder.items} article(s)</p>
                )}
              </div>

              {/* Résumé */}
              <div className="border-t border-gray-200 pt-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Mode de livraison</span>
                  <span className="font-medium">{selectedOrder.shipping}</span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Statut paiement</span>
                  <span className={`font-medium ${
                    selectedOrder.payment === "Payé" ? "text-green-600" : "text-orange-600"
                  }`}>{selectedOrder.payment}</span>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <span className="text-lg font-bold">TOTAL</span>
                  <span className="text-2xl font-bold text-[#D4523A]">
                    {formatFCFA(selectedOrder.amount)}
                  </span>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-3">
              <button
                onClick={() => handlePrintInvoice(selectedOrder)}
                className="flex items-center gap-2 px-5 py-2.5 bg-[#D4523A] text-white rounded-lg hover:bg-[#B8401F] transition-colors"
              >
                <Printer size={16} />
                Imprimer la facture
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
