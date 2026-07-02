# Photography Studio Website

A modern, premium photography studio website built with Next.js, TypeScript, Tailwind CSS, and Supabase CMS.

## Features

### Public Website
- Full-screen hero section with animated background
- About section with studio stats
- Categorized portfolio gallery with lightbox
- Services and packages with pricing
- Client testimonials carousel
- FAQ accordion
- Contact form with Google Maps
- WhatsApp floating button
- Dark/light mode toggle
- Fully responsive design
- SEO optimized

### Admin Dashboard
- Secure authentication via Supabase
- Dashboard overview with stats
- Gallery management (upload, edit, delete, reorder)
- Packages management (CRUD operations)
- Testimonials management
- Hero section editor
- About section editor
- Contact information editor
- Website settings (logo, favicon, colors, footer)
- Inquiry management (view, mark as read/unread, delete)

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Authentication
- **Storage**: Supabase Storage
- **Notifications**: React Hot Toast
- **File Upload**: React Dropzone

## Getting Started

### 1. Install Dependencies

```bash
cd photography-studio
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the contents of `supabase-schema.sql`
3. Create two storage buckets:
   - `gallery` (public) - for portfolio images
   - `uploads` (public) - for logos, favicons, testimonial photos
4. Set both buckets to public access

### 3. Configure Environment Variables

Copy `.env.local.example` to `.env.local` and fill in your Supabase credentials:

```bash
cp .env.local.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_WHATSAPP_NUMBER=919876543210
```

### 4. Create Admin User

In Supabase Dashboard:
1. Go to Authentication > Users
2. Click "Add user" > "Create new user"
3. Enter email and password
4. This user can now log in at `/admin`

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
photography-studio/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── admin/             # Admin dashboard pages
│   │   │   ├── dashboard/     # Overview stats
│   │   │   ├── gallery/       # Gallery management
│   │   │   ├── packages/      # Packages management
│   │   │   ├── testimonials/  # Testimonials management
│   │   │   ├── hero/          # Hero section editor
│   │   │   ├── about/         # About section editor
│   │   │   ├── contact/       # Contact info editor
│   │   │   ├── settings/      # Website settings
│   │   │   └── inquiries/     # Contact form submissions
│   │   ├── about/             # Public about page
│   │   ├── portfolio/         # Public portfolio page
│   │   ├── services/          # Public services page
│   │   ├── testimonials/      # Public testimonials page
│   │   ├── contact/           # Public contact page
│   │   ├── privacy/           # Privacy policy page
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   └── globals.css        # Global styles
│   ├── components/
│   │   ├── layout/            # Header, Footer, WhatsApp button
│   │   ├── sections/          # Hero, About, Portfolio, etc.
│   │   ├── admin/             # Admin-specific components
│   │   └── ui/                # Button, Input, Modal, etc.
│   ├── contexts/              # Auth and Theme contexts
│   ├── lib/                   # Supabase client, utilities
│   └── types/                 # TypeScript types
├── public/                    # Static assets
├── supabase-schema.sql        # Database schema
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Database Schema

### Tables
- `gallery_images` - Portfolio images
- `packages` - Photography packages
- `testimonials` - Client testimonials
- `inquiries` - Contact form submissions
- `site_settings` - Key-value store for all settings

### Row Level Security (RLS)
- Public read access for gallery, packages, testimonials, settings
- Public insert for inquiries (contact form)
- Authenticated admin access for all write operations

## Customization

### WhatsApp Number
Update `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local` with your WhatsApp number (with country code, no + or spaces).

### Colors
Edit `tailwind.config.ts` to customize the color palette. The primary gold color is defined as `gold-500`.

### Fonts
Google Fonts are loaded in `globals.css`. Update the font imports and Tailwind config to change fonts.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms

```bash
npm run build
npm start
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anonymous key |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number for booking |

## Browser Support

- Chrome, Firefox, Safari, Edge (latest 2 versions)
- Mobile browsers on iOS and Android

## License

Free to use and modify for your photography business.

## Support

For issues or questions, please open an issue on GitHub.
