# NeonShop - Gen-Z E-Commerce Platform

A modern, production-ready e-commerce platform built with React, Supabase, and cutting-edge Gen-Z design aesthetics featuring neon colors, glassmorphism, and smooth animations.

## 🚀 Features

- **Modern Gen-Z Design**: Neon gradients, glassmorphism effects, and electric color palette
- **Full E-Commerce Functionality**: Product catalog, cart management, user authentication
- **Responsive Design**: Mobile-first approach with seamless desktop experience
- **Real-time Cart Persistence**: Server-side cart storage with guest/user session handling
- **Advanced Filtering**: Search, category, price range, and sorting capabilities
- **Smooth Animations**: Framer Motion powered micro-interactions
- **Production Ready**: Optimized performance, accessibility, and SEO

## 🛠 Tech Stack

### Frontend
- **React 18** - Modern React with hooks and context
- **Vite** - Lightning-fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework with custom theme
- **Framer Motion** - Smooth animations and transitions
- **React Router** - Client-side routing
- **React Hot Toast** - Beautiful toast notifications

### Backend & Database
- **Supabase** - PostgreSQL database with real-time features
- **Supabase Auth** - Built-in authentication system
- **Row Level Security** - Database-level security policies

### Styling & Design
- **CSS Variables** - Dynamic theming system
- **Glassmorphism** - Modern glass-like UI elements
- **Neon Gradients** - Electric color schemes
- **Bootstrap Icons** - Comprehensive icon library

## 🎨 Design System

### Color Palette
```css
--neon-green: #00FFA3
--electric-indigo: #6C5DD3
--neon-pink: #FF006E
--cyber-yellow: #FFBE0B
--soft-black: #1C1C1E
--white-smoke: #F9F9F9
```

### Key Design Elements
- **Glassmorphism Cards**: Semi-transparent backgrounds with backdrop blur
- **Neon Gradients**: Electric color combinations for CTAs and highlights
- **Smooth Animations**: Hover effects, page transitions, and micro-interactions
- **Modern Typography**: Inter font family with proper hierarchy

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account

### 1. Clone the Repository
```bash
git clone <repository-url>
cd neonshop
```

### 2. Install Dependencies
```bash
npm install --legacy-peer-deps
```

### 3. Environment Setup
```bash
cp .env.example .env
```

Fill in your Supabase credentials:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_JWT_SECRET=your_jwt_secret_key
VITE_API_URL=http://localhost:3001/api
```

### 4. Database Setup
Connect to Supabase in the chat box before proceeding with database operations.

Required tables:
- `users` - User authentication and profiles
- `items` - Product catalog
- `carts` - Shopping cart persistence
- `orders` - Order history
- `refresh_tokens` - JWT token management

### 5. Start Development Server
```bash
npm run dev
```

Visit `http://localhost:5173` to see the application.

## 🏗 Project Structure

```
src/
├── components/
│   ├── ui/              # Reusable UI components
│   ├── layout/          # Layout components (Navbar, Footer)
│   ├── product/         # Product-related components
│   └── cart/            # Cart-related components
├── contexts/            # React Context providers
├── pages/               # Page components
├── config/              # Configuration files
└── styles/              # Global styles and themes
```

## 🔧 Configuration Files

### Tailwind Config
Custom theme with Gen-Z color palette and glassmorphism utilities.

### Vite Config
Optimized build configuration with React plugin and performance optimizations.

### PostCSS Config
Tailwind CSS and Autoprefixer integration.

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
```

Deploy the `dist` folder to your preferred hosting platform.

### Environment Variables
Set the following in your deployment platform:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_JWT_SECRET`
- `VITE_API_URL`

## 🔒 Security Features

- **Row Level Security**: Database-level access control
- **JWT Authentication**: Secure token-based auth
- **Input Validation**: Client and server-side validation
- **CORS Protection**: Configured for production domains
- **Secure Cookies**: HttpOnly cookies for refresh tokens

## 📱 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh` - Token refresh

### Products
- `GET /api/items` - Get products with filtering
- `GET /api/items/:id` - Get single product

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart` - Update cart item
- `DELETE /api/cart/:itemId` - Remove cart item

## 🧪 Testing

```bash
npm run test
```

## 📊 Performance Optimizations

- **Lazy Loading**: Images and components
- **Code Splitting**: Route-based splitting
- **Optimized Images**: Responsive images with proper sizing
- **Caching**: Browser and CDN caching strategies
- **Bundle Analysis**: Webpack bundle analyzer integration

## 🎯 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

## 🙏 Acknowledgments

- **Websparks AI** - Platform development and deployment
- **Supabase** - Backend infrastructure
- **Tailwind CSS** - Styling framework
- **Framer Motion** - Animation library

---

**Powered by Websparks AI** ⚡
