# Kirana-Kranti AI - Setup & Deployment Guide

## ⚡ Quick Start (5 Minutes)

### Step 1: Clone & Install
```bash
git clone <your-repo>
cd kirana-kranti-ai
npm install
```

### Step 2: Set Environment Variables
```bash
cp .env.example .env.local
```

Then edit `.env.local` and add:
- `NEXT_PUBLIC_GEMINI_API_KEY` - from [Google AI Studio](https://aistudio.google.com/app/apikeys)
- `NEXT_PUBLIC_SUPABASE_URL` & `NEXT_PUBLIC_SUPABASE_ANON_KEY` - from [Supabase Dashboard](https://supabase.com)

### Step 3: Set Up Supabase Database

Go to your Supabase project → SQL Editor and run:

```sql
-- Create leads table
CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  phone TEXT NOT NULL UNIQUE,
  city TEXT NOT NULL,
  interest TEXT,
  status TEXT DEFAULT 'NEW' CHECK (status IN ('NEW', 'IN_TALK', 'WON', 'LOST')),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create products table
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL UNIQUE,
  price NUMERIC NOT NULL CHECK (price > 0),
  stock INT DEFAULT 0 CHECK (stock >= 0),
  category TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create orders table
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  quantity INT NOT NULL CHECK (quantity > 0),
  total NUMERIC NOT NULL CHECK (total > 0),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for faster queries
CREATE INDEX idx_leads_status ON leads(status);
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_orders_created ON orders(created_at);

-- Enable Row Level Security (optional but recommended)
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
```

### Step 4: Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🚀

---

## 🔑 API Keys Setup

### Get Google Gemini API Key
1. Go to [https://aistudio.google.com/app/apikeys](https://aistudio.google.com/app/apikeys)
2. Click "Create API Key"
3. Copy and paste into `.env.local`

### Get Supabase Keys
1. Go to [https://supabase.com](https://supabase.com) → Sign up/Login
2. Create a new project
3. Go to **Settings → API**
4. Copy:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon/public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

## 📊 Sample Data (Optional)

To test the app with demo data, insert this into Supabase:

```sql
-- Add sample products
INSERT INTO products (name, price, stock, category) VALUES
('Chai Packet (250g)', 45, 50, 'Beverages'),
('Rice (1kg)', 65, 30, 'Grains'),
('Namkeen Mix (500g)', 120, 25, 'Snacks'),
('Biscuits (Pack)', 35, 60, 'Snacks'),
('Milk (1L)', 55, 40, 'Dairy');

-- Add sample leads
INSERT INTO leads (name, phone, city, interest, status) VALUES
('Rajesh Kumar', '9876543210', 'Delhi', 'Wholesale Distributor', 'IN_TALK'),
('Priya Singh', '9123456789', 'Mumbai', 'Retail Partnership', 'NEW'),
('Amit Patel', '8765432109', 'Bangalore', 'Direct Purchase', 'WON'),
('Neha Sharma', '7654321098', 'Hyderabad', 'Bulk Order', 'NEW');

-- Add sample orders
INSERT INTO orders (product_id, quantity, total) 
SELECT id, 10, price * 10 FROM products LIMIT 3;
```

---

## 🚀 Deployment to Vercel

### Step 1: Push to GitHub
```bash
git add .
git commit -m "Kirana-Kranti AI - Ready for deployment"
git push origin main
```

### Step 2: Deploy to Vercel
1. Go to [https://vercel.com](https://vercel.com)
2. Click "New Project"
3. Select your GitHub repository
4. Add Environment Variables:
   - `NEXT_PUBLIC_GEMINI_API_KEY`
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Click "Deploy"

Your app will be live at `https://your-app.vercel.app` ✨

---

## 🛠️ Development Commands

```bash
# Start dev server (with hot reload)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint

# Type check
npx tsc --noEmit
```

---

## 📱 Features Overview

### ✅ Implemented
- **Home Dashboard** - Overview & quick links
- **CRM Dashboard** - Manage customers & leads
- **Accounts Dashboard** - Profit/loss charts
- **AI Chat** - Multi-agent conversational AI
- **WhatsApp Integration** - Direct customer messaging
- **Responsive Design** - Mobile-first UI

### 🚧 To Implement
- **Scanner/OCR** - Handwritten diary digitization
- **Store Inventory** - Full CRUD for products
- **Insights Dashboard** - Advanced analytics
- **Business Profile** - Setup & settings
- **Authentication** - User login/signup
- **Export Reports** - PDF/Excel downloads

---

## 🐛 Troubleshooting

### Issue: "API Key not found"
**Solution**: Check `.env.local` has `NEXT_PUBLIC_GEMINI_API_KEY` set

### Issue: "Supabase connection failed"
**Solution**: 
1. Verify `NEXT_PUBLIC_SUPABASE_URL` and key are correct
2. Check Supabase project is active
3. Test in Supabase SQL Editor first

### Issue: "Database tables don't exist"
**Solution**: Run the SQL setup script in Supabase SQL Editor

### Issue: Chart data not loading
**Solution**: 
1. Add sample products/orders using provided SQL
2. Check console for errors (`F12` → Console)
3. Restart dev server: `npm run dev`

### Issue: Chat doesn't respond
**Solution**:
1. Check Gemini API key is valid
2. Check browser console for errors
3. Wait 5-10s for AI response (it's processing)

---

## 📚 Documentation Links

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Google Gemini Docs](https://ai.google.dev/docs)
- [Framer Motion](https://www.framer.com/motion)

---

## 🎯 Next Steps

1. **This Week**: Set up APIs and database
2. **Next Week**: Implement missing pages (Scanner, Store, Profile)
3. **Week 3**: Add authentication & user management
4. **Week 4**: Testing, optimization, and deployment

---

## 🤝 Support

For issues or questions:
1. Check the troubleshooting section above
2. Check browser console (`F12` → Console tab)
3. Review Supabase/Gemini logs in their dashboards

---

## 📄 License

MIT - Feel free to use and modify!

---

**Happy Building! 🚀**
*Kirana-Kranti AI - Empowering Indian MSMEs*
