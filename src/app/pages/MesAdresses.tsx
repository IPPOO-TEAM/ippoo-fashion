import React from "react";
import { Link } from "react-router";
import { Plus, MapPin, Edit, Trash2, Check } from "lucide-react";

export function MesAdresses() {
  const [addresses, setAddresses] = React.useState([
    { id: 1, label: "Domicile", name: "Aminata Diallo", phone: "+221 77 123 45 67", address: "Cité Keur Gorgui, Villa 123", city: "Dakar", country: "Sénégal", isDefault: true },
    { id: 2, label: "Bureau", name: "Aminata Diallo", phone: "+221 77 123 45 67", address: "Plateau, Immeuble SDIH, 5ème étage", city: "Dakar", country: "Sénégal", isDefault: false },
  ]);

  const handleSetDefault = (id: number) => {
    setAddresses(prev => prev.map(addr => ({ ...addr, isDefault: addr.id === id })));
  };

  const handleDelete = (id: number) => {
    if (confirm("Voulez-vous vraiment supprimer cette adresse ?")) {
      setAddresses(prev => prev.filter(addr => addr.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-12">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-[#1A1A1A] m-0 mb-2" style={{ fontSize: "32px", fontWeight: 700 }}>Mes adresses</h1>
            <p className="text-[#6B6355] m-0" style={{ fontSize: "14px" }}>Gérez vos adresses de livraison</p>
          </div>
          <button className="flex items-center gap-2 bg-[#D4523A] text-white px-5 py-3 hover:bg-[#B8431C] transition-colors uppercase tracking-[0.12em]" style={{ fontSize: "11px", fontWeight: 700 }}>
            <Plus size={16} /> Ajouter une adresse
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {addresses.map(addr => (
            <div key={addr.id} className="bg-white border border-black/10 p-6 relative">
              {addr.isDefault && (
                <div className="absolute top-4 right-4 flex items-center gap-1 bg-[#10B981]/10 text-[#10B981] px-2 py-1" style={{ fontSize: "9px", fontWeight: 700 }}>
                  <Check size={10} /> PAR DÉFAUT
                </div>
              )}
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 bg-[#D4523A]/10 flex items-center justify-center">
                  <MapPin size={18} className="text-[#D4523A]" />
                </div>
                <div className="flex-1">
                  <div className="text-[#1A1A1A] mb-1" style={{ fontSize: "14px", fontWeight: 700 }}>{addr.label}</div>
                  <div className="text-[#1A1A1A] mb-0.5" style={{ fontSize: "13px", fontWeight: 600 }}>{addr.name}</div>
                  <div className="text-[#6B6355]" style={{ fontSize: "12px" }}>{addr.phone}</div>
                </div>
              </div>
              <div className="text-[#6B6355] mb-4" style={{ fontSize: "13px", lineHeight: 1.6 }}>
                {addr.address}<br />
                {addr.city}, {addr.country}
              </div>
              <div className="flex items-center gap-2">
                {!addr.isDefault && (
                  <button onClick={() => handleSetDefault(addr.id)} className="flex-1 py-2 border border-black/10 text-[#1A1A1A] hover:bg-[#FAF8F5] transition-colors uppercase tracking-[0.1em]" style={{ fontSize: "10px", fontWeight: 700 }}>
                    Définir par défaut
                  </button>
                )}
                <button className="px-3 py-2 border border-black/10 text-[#6B6355] hover:bg-[#FAF8F5] transition-colors">
                  <Edit size={14} />
                </button>
                <button onClick={() => handleDelete(addr.id)} className="px-3 py-2 border border-black/10 text-[#EF4444] hover:bg-[#FEF2F2] transition-colors">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-[#F5F0EB] border-l-4 border-[#D4523A] p-4">
          <p className="text-[#1A1A1A] m-0" style={{ fontSize: "12px" }}>
            <strong>Astuce :</strong> Définissez une adresse par défaut pour accélérer vos futures commandes.
          </p>
        </div>
      </div>
    </div>
  );
}
