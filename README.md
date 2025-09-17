# MagangHub - Sistem Manajemen Magang

MagangHub adalah aplikasi web modern untuk mengelola program magang, memfasilitasi komunikasi antara peserta magang, mentor, dan admin, serta menyediakan tools untuk tracking progress dan pelaporan.

## 🚀 Fitur Utama

### Untuk Peserta Magang
- **Dashboard Personal**: Overview progress, tugas, dan jadwal
- **Manajemen Tugas**: Submit tugas, lihat feedback, dan track progress
- **Komunikasi**: Chat dengan mentor dan sesama peserta
- **Laporan Harian**: Submit dan kelola laporan aktivitas harian
- **Profil**: Kelola informasi personal dan preferensi

### Untuk Mentor
- **Dashboard Mentor**: Monitor progress semua mentee
- **Review Tugas**: Berikan feedback dan penilaian
- **Komunikasi**: Chat dengan peserta dan admin
- **Laporan**: Generate laporan progress peserta

### Untuk Admin
- **Dashboard Admin**: Overview sistem secara keseluruhan
- **Manajemen User**: Kelola peserta, mentor, dan admin
- **Manajemen Program**: Setup dan kelola program magang
- **Analytics**: Laporan detail dan analytics
- **Sistem Komunikasi**: Monitor dan moderate komunikasi

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Charts**: Recharts
- **Icons**: Lucide React
- **Authentication**: Supabase Auth (opsional)
- **Database**: Supabase/Neon (opsional)
- **Analytics**: Vercel Analytics

## 📋 Prerequisites

- Node.js 18+ 
- pnpm (recommended) atau npm/yarn
- Git

## 🚀 Quick Start

### 1. Clone Repository
\`\`\`bash
git clone <repository-url>
cd maganghub
\`\`\`

### 2. Install Dependencies
\`\`\`bash
pnpm install
# atau
npm install
\`\`\`

### 3. Setup Environment Variables
Buat file `.env.local` di root directory:

\`\`\`env
# Database (jika menggunakan Supabase/Neon)
DATABASE_URL="your-database-url"
NEXT_PUBLIC_SUPABASE_URL="your-supabase-url"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-supabase-anon-key"

# Development redirect URL untuk auth
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL="http://localhost:3000"

# Analytics (opsional)
NEXT_PUBLIC_VERCEL_ANALYTICS_ID="your-analytics-id"
\`\`\`

### 4. Run Development Server
\`\`\`bash
pnpm dev
# atau
npm run dev
\`\`\`

Buka [http://localhost:3000](http://localhost:3000) di browser.

## 📁 Struktur Project

\`\`\`
maganghub/
├── app/                    # Next.js App Router
│   ├── admin/             # Admin dashboard pages
│   ├── mentor/            # Mentor dashboard pages
│   ├── student/           # Student dashboard pages
│   ├── auth/              # Authentication pages
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   ├── admin/            # Admin-specific components
│   ├── mentor/           # Mentor-specific components
│   ├── student/          # Student-specific components
│   ├── communication/    # Chat & messaging components
│   ├── tasks/            # Task management components
│   └── reports/          # Analytics & reporting components
├── lib/                  # Utility functions
├── hooks/                # Custom React hooks
└── public/               # Static assets
\`\`\`

## 🚀 Deployment

### Vercel (Recommended)

1. **Push ke GitHub**:
\`\`\`bash
git add .
git commit -m "Initial commit"
git push origin main
\`\`\`

2. **Deploy ke Vercel**:
   - Kunjungi [vercel.com](https://vercel.com)
   - Import repository dari GitHub
   - Vercel akan otomatis detect Next.js project
   - Set environment variables di Vercel dashboard
   - Deploy!

3. **Environment Variables di Vercel**:
   - Masuk ke Project Settings > Environment Variables
   - Tambahkan semua env vars dari `.env.local`
   - Redeploy jika perlu

### Netlify

1. **Build Settings**:
   - Build command: `pnpm build` atau `npm run build`
   - Publish directory: `.next`

2. **Deploy**:
\`\`\`bash
# Install Netlify CLI
npm install -g netlify-cli

# Build project
pnpm build

# Deploy
netlify deploy --prod --dir=.next
\`\`\`

### Docker

1. **Buat Dockerfile**:
\`\`\`dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
\`\`\`

2. **Build & Run**:
\`\`\`bash
docker build -t maganghub .
docker run -p 3000:3000 maganghub
\`\`\`

## 🔧 Configuration

### Database Setup (Supabase)

1. **Buat project di Supabase**
2. **Setup tables** (gunakan SQL scripts di folder `scripts/` jika ada)
3. **Configure Row Level Security (RLS)**
4. **Update environment variables**

### Authentication Setup

Jika menggunakan Supabase Auth:
1. Enable Email authentication di Supabase dashboard
2. Configure redirect URLs
3. Setup email templates (opsional)

## 📊 Features Overview

### Dashboard Components
- **Student Dashboard**: Progress tracking, upcoming tasks, recent activities
- **Mentor Dashboard**: Mentee overview, pending reviews, communication
- **Admin Dashboard**: System metrics, user management, analytics

### Task Management
- Task assignment dan submission
- File upload support
- Progress tracking
- Feedback system

### Communication System
- Real-time chat (jika menggunakan Supabase Realtime)
- Message history
- File sharing

### Analytics & Reporting
- Performance metrics
- Progress charts
- Export functionality
- Detailed participant reports

## 🤝 Contributing

1. Fork repository
2. Buat feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push ke branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

Jika mengalami masalah:
1. Check dokumentasi ini
2. Lihat [Issues](link-to-issues) di GitHub
3. Buat issue baru jika diperlukan

## 🔄 Updates

Untuk update aplikasi:
\`\`\`bash
git pull origin main
pnpm install  # jika ada dependency baru
pnpm build    # rebuild aplikasi
\`\`\`

---

**MagangHub** - Memudahkan pengelolaan program magang dengan teknologi modern.
