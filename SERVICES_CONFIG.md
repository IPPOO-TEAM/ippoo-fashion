# Configuration des Services - IPPOO FASHION

**Date**: 30 Mai 2026  
**Environnement**: Développement

---

## 📋 Checklist Configuration Services

| Service | Status | Priorité | Gratuit? |
|---------|--------|----------|----------|
| **Supabase** | ⏳ À configurer | 🔴 REQUIS | ✅ Oui (500MB) |
| **FedaPay** | ⏳ À configurer | 🟠 Important | ✅ Oui (sandbox) |
| **SendGrid** | ⏳ À configurer | 🟠 Important | ✅ Oui (100/jour) |
| **Twilio** | ⏳ À configurer | 🟡 Optionnel | ✅ Oui (crédit) |
| **Cloudinary** | ⏳ À configurer | 🟠 Important | ✅ Oui (25 crédits) |

---

## 1. 🗄️ SUPABASE - Base de Données PostgreSQL

### Pourquoi Supabase?
- PostgreSQL hébergé gratuitement (500MB)
- Authentification intégrée
- Row Level Security (RLS)
- API REST automatique
- Temps réel (websockets)

### Configuration (15 minutes)

**Étape 1: Créer le projet**
```bash
1. Aller sur https://supabase.com
2. Sign Up (gratuit avec GitHub)
3. New Project
   - Name: ippoo-fashion-dev
   - Database Password: [générer mot de passe fort]
   - Region: Frankfurt (Europe) ou plus proche
4. Attendre ~2 minutes (création DB)
```

**Étape 2: Récupérer les clés**
```bash
1. Dashboard > Settings > API
2. Copier:
   • Project URL → VITE_SUPABASE_URL
   • anon public → VITE_SUPABASE_ANON_KEY
```

**Étape 3: Exécuter les migrations**
```bash
# Option A: Via Supabase Dashboard (recommandé)
1. Dashboard > SQL Editor
2. Copier/coller contenu de database/migrations/001_create_users_table.sql
3. Run
4. Répéter pour 002, 003... jusqu'à 010

# Option B: Via CLI
supabase login
supabase link --project-ref YOUR_PROJECT_REF
for file in database/migrations/*.sql; do
  supabase db execute --file "$file"
done
```

**Étape 4: Activer Row Level Security**
```sql
-- Exécuter dans SQL Editor
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE boutiques ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
```

**Étape 5: Créer les policies**
Voir `database/README.md` section "Policies Recommandées"

### Vérification
```javascript
// Test dans navigateur console
import { createClient } from '@supabase/supabase-js'
const supabase = createClient(
  'https://your-project.supabase.co',
  'your-anon-key'
)
const { data, error } = await supabase.from('users').select('*')
console.log(data) // Doit afficher []
```

---

## 2. 💳 FEDAPAY - Paiements Mobile Money (Afrique)

### Pourquoi FedaPay?
- **Orange Money** (Sénégal, Côte d'Ivoire, Mali...)
- **Moov Money** (Bénin, Togo, Côte d'Ivoire...)
- **MTN Mobile Money** (Bénin, Cameroun, Côte d'Ivoire...)
- **Wave** (Sénégal, Côte d'Ivoire)
- Mode Sandbox gratuit pour tests
- Commission: 2.5% + 0 FCFA

### Configuration (10 minutes)

**Étape 1: Créer le compte**
```bash
1. Aller sur https://fedapay.com
2. Créer un compte
3. Vérifier email
4. Dashboard > Profil > Compléter informations entreprise
```

**Étape 2: Récupérer clés API**
```bash
1. Dashboard > Développeurs > Clés API
2. Mode: SANDBOX (pour développement)
3. Copier:
   • Public Key (pk_sandbox_...) → VITE_FEDAPAY_PUBLIC_KEY
   • Secret Key (sk_sandbox_...) → VITE_FEDAPAY_SECRET_KEY
```

**Étape 3: Configurer Webhook**
```bash
1. Dashboard > Développeurs > Webhooks
2. Ajouter webhook:
   URL: http://localhost:5173/api/webhooks/fedapay
   Events: ✓ transaction.approved ✓ transaction.canceled
3. Copier Webhook Secret
```

**Étape 4: Numéros de test**
```javascript
// Mode SANDBOX: Numéros de test FedaPay
const testNumbers = {
  orangeMoney: '+22997000001', // Paiement réussi
  moovMoney: '+22996000001',   // Paiement réussi
  mtnMoney: '+22995000001',    // Paiement échoué (pour tester erreur)
  wave: '+22177000001',        // Paiement réussi
}
```

### Exemple d'intégration
```typescript
// src/app/services/fedapay.ts
import FedaPay from 'fedapay';

FedaPay.setApiKey(import.meta.env.VITE_FEDAPAY_SECRET_KEY);
FedaPay.setEnvironment(import.meta.env.VITE_FEDAPAY_MODE); // 'sandbox' ou 'live'

export async function createTransaction(amount: number, description: string) {
  const transaction = await FedaPay.Transaction.create({
    description: description,
    amount: amount,
    currency: {
      iso: 'XOF' // Franc CFA
    },
    callback_url: import.meta.env.VITE_PAYMENT_CALLBACK_URL,
    customer: {
      firstname: 'Aminata',
      lastname: 'Diallo',
      email: 'aminata@example.com',
      phone_number: {
        number: '+22177123456',
        country: 'sn' // Sénégal
      }
    }
  });

  const token = await transaction.generateToken();
  return token.url; // URL de paiement
}
```

### Vérification
```bash
# Test avec curl (mode sandbox)
curl -X POST https://sandbox-api.fedapay.com/v1/transactions \
  -H "Authorization: Bearer sk_sandbox_xxxxx" \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 1000,
    "currency": {"iso": "XOF"},
    "description": "Test IPPOO FASHION"
  }'
```

---

## 3. 📧 SENDGRID - Emails Transactionnels

### Pourquoi SendGrid?
- 100 emails/jour gratuits (permanent)
- Templates HTML avec variables dynamiques
- Tracking (ouvertures, clics)
- API simple et fiable
- Support excellent

### Configuration (20 minutes)

**Étape 1: Créer le compte**
```bash
1. Aller sur https://sendgrid.com
2. Sign Up → Free Plan (100 emails/jour)
3. Vérifier email
4. Skip guided setup (on va le faire manuellement)
```

**Étape 2: Vérifier domaine/email**
```bash
# Option A: Single Sender (plus rapide pour dev)
1. Settings > Sender Authentication > Verify a Single Sender
2. Email: noreply@ippoo.fashion (ou votre email)
3. Vérifier email de confirmation

# Option B: Domaine complet (pour production)
1. Settings > Sender Authentication > Authenticate Your Domain
2. Domaine: ippoo.fashion
3. Ajouter records DNS (CNAME, TXT)
4. Attendre vérification (24-48h)
```

**Étape 3: Créer API Key**
```bash
1. Settings > API Keys > Create API Key
2. Name: IPPOO DEV
3. Permissions: Full Access
4. Create & View
5. Copier la clé → VITE_SENDGRID_API_KEY
   Format: SG.xxxxxxxxxxxxxxxxxx.xxxxxxxxxxxxxxxxxxxxxxxxxxx
⚠️ Sauvegarder immédiatement (ne sera plus affiché)
```

**Étape 4: Créer Templates**
```bash
1. Email API > Dynamic Templates > Create Dynamic Template
2. Créer 5 templates:

A) CONFIRMATION COMMANDE
   - Name: order_confirmation
   - Template ID: d-xxxxxxxxxxxxxxxxxxxx → VITE_EMAIL_TEMPLATE_ORDER_CONFIRMATION
   - Design:
     Sujet: ✅ Commande #{{order_number}} confirmée - IPPOO FASHION
     Corps:
       Bonjour {{customer_name}},
       Votre commande #{{order_number}} a été confirmée.
       Total: {{total}} FCFA
       [Voir ma commande]({{order_url}})

B) EXPÉDITION
   - Name: shipping_confirmation
   - Template ID → VITE_EMAIL_TEMPLATE_SHIPPING_CONFIRMATION
   - Sujet: 📦 Votre commande #{{order_number}} est expédiée
   - Corps: Numéro de suivi: {{tracking_number}}

C) RÉINITIALISATION MOT DE PASSE
   - Name: password_reset
   - Template ID → VITE_EMAIL_TEMPLATE_PASSWORD_RESET
   - Sujet: 🔐 Réinitialisation de votre mot de passe
   - Corps: [Réinitialiser]({{reset_url}}) (expire dans 1h)

D) BIENVENUE
   - Name: welcome
   - Template ID → VITE_EMAIL_TEMPLATE_WELCOME
   - Sujet: 🎉 Bienvenue chez IPPOO FASHION
   - Corps: Merci de rejoindre la communauté!

E) STATUT COMMANDE
   - Name: order_status
   - Template ID → VITE_EMAIL_TEMPLATE_ORDER_STATUS
   - Sujet: 📋 Mise à jour de votre commande #{{order_number}}
   - Corps: Statut: {{status}}
```

### Exemple d'utilisation
```typescript
// src/app/services/email.ts
import sgMail from '@sendgrid/mail';

sgMail.setApiKey(import.meta.env.VITE_SENDGRID_API_KEY);

export async function sendOrderConfirmation(order: Order, customer: User) {
  await sgMail.send({
    to: customer.email,
    from: {
      email: import.meta.env.VITE_SENDGRID_FROM_EMAIL,
      name: import.meta.env.VITE_SENDGRID_FROM_NAME,
    },
    templateId: import.meta.env.VITE_EMAIL_TEMPLATE_ORDER_CONFIRMATION,
    dynamicTemplateData: {
      customer_name: customer.name,
      order_number: order.number,
      total: order.total.toLocaleString('fr-FR'),
      order_url: `${import.meta.env.VITE_APP_URL}/orders/${order.id}`,
      items: order.items,
    },
  });
}
```

### Vérification
```bash
# Test avec curl
curl -X POST https://api.sendgrid.com/v3/mail/send \
  -H "Authorization: Bearer SG.xxxxx" \
  -H "Content-Type: application/json" \
  -d '{
    "from": {"email": "noreply@ippoo.fashion"},
    "personalizations": [{
      "to": [{"email": "votre@email.com"}],
      "dynamic_template_data": {"test": "value"}
    }],
    "template_id": "d-xxxxx"
  }'
```

---

## 4. 📱 TWILIO - SMS et 2FA

### Pourquoi Twilio?
- Crédit gratuit à l'inscription (~15€)
- SMS dans 180+ pays
- Numéros de test gratuits
- 2FA intégré (Verify API)
- WhatsApp Business API

### Configuration (15 minutes)

**Étape 1: Créer le compte**
```bash
1. Aller sur https://www.twilio.com/try-twilio
2. Sign Up
3. Vérifier numéro téléphone
4. Skip guided tour
```

**Étape 2: Récupérer credentials**
```bash
1. Console Dashboard
2. Account Info:
   • Account SID → VITE_TWILIO_ACCOUNT_SID
   • Auth Token → VITE_TWILIO_AUTH_TOKEN
```

**Étape 3: Numéro d'envoi**
```bash
# Option A: Numéro TEST (gratuit, limité)
VITE_TWILIO_PHONE_NUMBER=+15005550006
# Note: Fonctionne qu'avec numéros vérifiés

# Option B: Acheter numéro (recommandé, ~1€/mois)
1. Phone Numbers > Buy a Number
2. Country: Senegal (+221) ou France (+33)
3. Capabilities: ✓ SMS ✓ Voice
4. Buy
5. Copier numéro → VITE_TWILIO_PHONE_NUMBER
```

**Étape 4: Vérifier numéros destinataires (mode test)**
```bash
1. Phone Numbers > Verified Caller IDs
2. Add new Caller ID
3. Entrer +221771234567 (votre numéro test)
4. Vérifier code SMS
```

### Exemple d'utilisation
```typescript
// src/app/services/sms.ts
import twilio from 'twilio';

const client = twilio(
  import.meta.env.VITE_TWILIO_ACCOUNT_SID,
  import.meta.env.VITE_TWILIO_AUTH_TOKEN
);

export async function sendOrderSMS(phone: string, orderNumber: string) {
  await client.messages.create({
    from: import.meta.env.VITE_TWILIO_PHONE_NUMBER,
    to: phone, // Format: +221771234567
    body: `IPPOO FASHION: Votre commande #${orderNumber} est confirmée. Merci!`,
  });
}

// 2FA avec Verify API
export async function send2FACode(phone: string) {
  const verification = await client.verify.v2
    .services('VAxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx') // Service SID
    .verifications
    .create({ to: phone, channel: 'sms' });
  return verification.status; // 'pending'
}

export async function verify2FACode(phone: string, code: string) {
  const check = await client.verify.v2
    .services('VAxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx')
    .verificationChecks
    .create({ to: phone, code: code });
  return check.status; // 'approved' ou 'pending'
}
```

### Vérification
```bash
# Test avec curl
curl -X POST https://api.twilio.com/2010-04-01/Accounts/ACxxxx/Messages.json \
  --data-urlencode "From=+15005550006" \
  --data-urlencode "To=+221771234567" \
  --data-urlencode "Body=Test IPPOO" \
  -u ACxxxx:your_auth_token
```

---

## 5. 🖼️ CLOUDINARY - CDN Images

### Pourquoi Cloudinary?
- 25 crédits/mois gratuits (10GB stockage, 25GB bande passante)
- Transformations d'images automatiques (resize, crop, optimize)
- Upload depuis navigateur (unsigned)
- CDN global ultra rapide
- Watermarks automatiques

### Configuration (10 minutes)

**Étape 1: Créer le compte**
```bash
1. Aller sur https://cloudinary.com
2. Sign Up → Free Plan
3. Vérifier email
```

**Étape 2: Récupérer credentials**
```bash
1. Dashboard
2. Account Details:
   • Cloud name → VITE_CLOUDINARY_CLOUD_NAME
   • API Key → VITE_CLOUDINARY_API_KEY
   • API Secret → VITE_CLOUDINARY_API_SECRET
```

**Étape 3: Créer Upload Preset (IMPORTANT)**
```bash
1. Settings > Upload > Upload Presets
2. Add upload preset
3. Configuration:
   - Preset name: ippoo_dev_unsigned
   - Signing Mode: Unsigned ⚠️ (permet upload depuis navigateur)
   - Folder: ippoo/products
   - Access mode: Public
   - Transformations:
     ✓ Auto-optimize quality
     ✓ Auto format (WebP pour navigateurs compatibles)
     ✓ Max dimensions: 1920x1920
   - Allowed formats: jpg, png, gif, webp
   - Max file size: 5 MB
4. Save
5. Copier preset name → VITE_CLOUDINARY_UPLOAD_PRESET
```

**Étape 4: Configurer transformations**
```bash
1. Settings > Upload > Upload Presets > ippoo_dev_unsigned
2. Edit > Eager Transformations > Add eager transformation
3. Ajouter:
   - Thumbnail: w_300,h_300,c_fill,q_auto
   - Medium: w_800,h_800,c_limit,q_auto
   - Large: w_1920,h_1920,c_limit,q_auto,f_auto
```

### Exemple d'utilisation
```typescript
// src/app/services/cloudinary.ts
export async function uploadProductImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET);
  formData.append('folder', 'ippoo/products');

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/image/upload`,
    {
      method: 'POST',
      body: formData,
    }
  );

  const data = await response.json();
  return data.secure_url; // https://res.cloudinary.com/ippoo-fashion-dev/image/upload/v123/ippoo/products/abc.jpg
}

// Générer URL avec transformations
export function getImageURL(
  publicId: string,
  transformation: 'thumbnail' | 'medium' | 'large' = 'medium'
): string {
  const transformations = {
    thumbnail: 'w_300,h_300,c_fill,q_auto',
    medium: 'w_800,h_800,c_limit,q_auto',
    large: 'w_1920,h_1920,c_limit,q_auto,f_auto',
  };

  return `https://res.cloudinary.com/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/image/upload/${transformations[transformation]}/${publicId}`;
}
```

### Composant React Upload
```typescript
// src/app/components/CloudinaryUpload.tsx
import React from 'react';
import { uploadProductImage } from '../services/cloudinary';

export function CloudinaryUpload({ onUpload }: { onUpload: (url: string) => void }) {
  const [uploading, setUploading] = React.useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validation
    if (file.size > 5 * 1024 * 1024) {
      alert('Fichier trop volumineux (5MB max)');
      return;
    }

    setUploading(true);
    try {
      const url = await uploadProductImage(file);
      onUpload(url);
    } catch (error) {
      console.error('Upload error:', error);
      alert('Erreur lors de l\'upload');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <input
        type="file"
        accept="image/*"
        onChange={handleUpload}
        disabled={uploading}
      />
      {uploading && <p>Upload en cours...</p>}
    </div>
  );
}
```

### Vérification
```bash
# Test avec curl
curl -X POST \
  "https://api.cloudinary.com/v1_1/ippoo-fashion-dev/image/upload" \
  -F "file=@test-image.jpg" \
  -F "upload_preset=ippoo_dev_unsigned" \
  -F "folder=ippoo/products"
```

---

## 🎯 Résumé - Ordre de Configuration Recommandé

### Jour 1 - Services Essentiels (1h)
1. ✅ **Supabase** (15 min) - Base de données REQUIS
2. ✅ **Cloudinary** (10 min) - Images produits
3. ✅ **SendGrid** (20 min) - Emails de confirmation

### Jour 2 - Services Importants (45 min)
4. ✅ **FedaPay** (10 min) - Paiements Mobile Money
5. ✅ **Twilio** (15 min) - SMS (optionnel mais utile)

### Vérification Finale
```bash
# Tester toutes les clés dans .env.local
pnpm dev

# Vérifier console:
# ✅ Supabase connecté
# ✅ Cloudinary upload fonctionne
# ✅ SendGrid peut envoyer
# ✅ FedaPay mode sandbox actif
# ✅ Twilio peut envoyer SMS
```

---

## 📞 Support & Documentation

| Service | Documentation | Support |
|---------|---------------|---------|
| Supabase | https://supabase.com/docs | Discord: https://discord.supabase.com |
| FedaPay | https://docs.fedapay.com | contact@fedapay.com |
| SendGrid | https://docs.sendgrid.com | https://support.sendgrid.com |
| Twilio | https://www.twilio.com/docs | https://support.twilio.com |
| Cloudinary | https://cloudinary.com/documentation | support@cloudinary.com |

---

**Créé le**: 30 Mai 2026  
**Par**: Claude Code  
**Status**: ✅ READY FOR CONFIGURATION
