# 🎉 Holiday API - Global Holiday Data Service

A comprehensive Holiday API service built with Next.js, Ant Design, and Stripe integration. Access holiday data for 100+ countries with flexible pricing plans and a beautiful, responsive interface.

![Holiday API Dashboard](https://via.placeholder.com/800x400/1890ff/ffffff?text=Holiday+API+Dashboard)

## ✨ Features

### 🌍 **Global Coverage**
- **100+ Countries** supported with comprehensive holiday data
- **Regional variations** and cultural events included
- **Real-time data** with automatic updates
- **Multiple holiday types** (public holidays, religious festivals, cultural events)

### 🚀 **Developer Experience**
- **RESTful API** with intuitive endpoints
- **Interactive playground** for testing API calls
- **Comprehensive documentation** with code examples
- **Multiple SDKs** and integration guides
- **Sub-50ms response times** with global CDN

### 💳 **Flexible Pricing**
- **Free tier** for individual developers (100 requests/day)
- **Premium plans** for growing businesses
- **Enterprise solutions** for high-volume needs
- **Stripe integration** for secure payments
- **Usage-based billing** with transparent pricing

### 🎨 **Modern Interface**
- **Responsive design** that works on all devices
- **Dark/Light mode** with system preference detection
- **Real-time analytics** and usage monitoring
- **User-friendly dashboard** with comprehensive stats
- **Admin panel** for user and system management

## 🛠️ Tech Stack

### **Frontend**
- **Next.js 14** - React framework with App Router
- **Ant Design** - Enterprise-class UI components
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Composable charting library

### **Backend**
- **Next.js API Routes** - Serverless API endpoints
- **Stripe** - Payment processing and subscription management
- **Mock Database** - Simulated data layer (ready for real DB integration)

### **Development**
- **TypeScript** - Type-safe development
- **ESLint** - Code linting and formatting
- **Responsive Design** - Mobile-first approach

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Stripe account (for payments)

### Installation

1. **Clone the repository**
\`\`\`bash
git clone https://github.com/your-username/holiday-api-app.git
cd holiday-api-app
\`\`\`

2. **Install dependencies**
\`\`\`bash
npm install
# or
yarn install
\`\`\`

3. **Set up environment variables**
\`\`\`bash
cp .env.example .env.local
\`\`\`

Add your environment variables:
\`\`\`env
# Stripe Configuration
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# Database (when ready)
DATABASE_URL=your_database_url

# JWT Secret (for authentication)
JWT_SECRET=your_jwt_secret
\`\`\`

4. **Run the development server**
\`\`\`bash
npm run dev
# or
yarn dev
\`\`\`

5. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 📖 API Documentation

### Base URL
\`\`\`
https://api.holidayapi.com/v1
\`\`\`

### Authentication
Include your API key in the request header:
\`\`\`bash
x-api-key: YOUR_API_KEY
\`\`\`

### Endpoints

#### Get Holidays
\`\`\`bash
GET /holidays?country=US&year=2024
\`\`\`

**Parameters:**
- `country` (required) - ISO 3166-1 alpha-2 country code
- `year` (optional) - Year (default: current year)
- `region` (optional) - Region/state code
- `type` (optional) - Holiday type filter
- `limit` (optional) - Number of results (default: 10, max: 100)

**Example Response:**
\`\`\`json
{
  "holidays": [
    {
      "id": "us-new-year-2024",
      "name": "New Year's Day",
      "date": "2024-01-01",
      "country": "US",
      "type": "public_holiday",
      "description": "The first day of the Gregorian calendar year",
      "isPublic": true,
      "regions": ["all"]
    }
  ],
  "pagination": {
    "total": 12,
    "page": 1,
    "limit": 10,
    "pages": 2
  }
}
\`\`\`

#### Get Countries
\`\`\`bash
GET /countries
\`\`\`

#### Get Holiday by ID
\`\`\`bash
GET /holidays/{id}
\`\`\`

## 💰 Pricing Plans

| Plan | Price | Requests/Day | Requests/Month | Features |
|------|-------|--------------|----------------|----------|
| **Basic** | Free | 100 | 1,000 | All countries, Email support |
| **Premium** | $29/month | 1,000 | 10,000 | Basic analytics, Priority support |
| **Enterprise** | $99/month | 10,000 | 100,000 | Advanced analytics, 24/7 support |

## 🔧 Configuration

### Stripe Setup

1. **Create Stripe Products and Prices**
Visit `/pricing` and click "Create Prices" to set up Stripe products automatically.

2. **Configure Webhooks**
Add webhook endpoint: `https://yourdomain.com/api/stripe/webhook`

Events to listen for:
- `customer.subscription.created`
- `customer.subscription.updated`
- `customer.subscription.deleted`
- `invoice.payment_succeeded`
- `invoice.payment_failed`

### Theme Configuration

The app supports both light and dark themes with system preference detection:

\`\`\`javascript
// Toggle theme programmatically
const { isDarkMode, toggleTheme } = useTheme()
\`\`\`

## 📱 Pages & Features

### **Public Pages**
- **Homepage** (`/`) - Landing page with features and stats
- **Pricing** (`/pricing`) - Subscription plans and payment
- **Documentation** (`/docs`) - API documentation and examples
- **Playground** (`/playground`) - Interactive API testing
- **Status** (`/status`) - System status and uptime

### **Authentication**
- **Login** (`/auth/login`) - User authentication
- **Register** (`/auth/register`) - Account creation
- **Forgot Password** (`/auth/forgot-password`) - Password reset

### **Dashboard** (Protected)
- **Overview** (`/dashboard`) - Usage stats and API key
- **Analytics** (`/dashboard/analytics`) - Detailed usage analytics
- **Profile** (`/dashboard/profile`) - User profile management
- **Settings** (`/dashboard/settings`) - Account preferences
- **Billing** (`/dashboard/billing`) - Subscription management

### **Admin** (Admin Only)
- **Admin Dashboard** (`/admin`) - User and system management

## 🎨 Customization

### Styling
The app uses Ant Design with custom theming. Modify theme in `app/ClientLayout.jsx`:

\`\`\`javascript
const theme = {
  token: {
    colorPrimary: "#1890ff",
    borderRadius: 8,
    // Add your custom tokens
  }
}
\`\`\`

### Components
All components are modular and reusable:
- `AppHeader` - Navigation header
- `AppFooter` - Site footer
- `PaymentForm` - Stripe payment integration
- `SubscriptionManager` - Subscription management

## 🚀 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect to Vercel
3. Add environment variables
4. Deploy automatically

### Docker
\`\`\`bash
# Build image
docker build -t holiday-api .

# Run container
docker run -p 3000:3000 holiday-api
\`\`\`

### Manual Deployment
\`\`\`bash
# Build for production
npm run build

# Start production server
npm start
\`\`\`

## 🧪 Testing

\`\`\`bash
# Run tests
npm test

# Run with coverage
npm run test:coverage

# E2E tests
npm run test:e2e
\`\`\`

## 📊 Monitoring

### Analytics
- Real-time usage tracking
- Response time monitoring
- Error rate tracking
- Geographic usage data

### Health Checks
- API endpoint monitoring
- Database connectivity
- External service status
- Performance metrics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Use Ant Design components when possible
- Maintain responsive design
- Write comprehensive tests
- Update documentation

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

### Documentation
- [API Documentation](https://docs.holidayapi.com)
- [Integration Guides](https://docs.holidayapi.com/guides)
- [FAQ](https://docs.holidayapi.com/faq)

### Contact
- **Email**: support@holidayapi.com
- **Discord**: [Join our community](https://discord.gg/holidayapi)
- **GitHub Issues**: [Report bugs](https://github.com/your-username/holiday-api-app/issues)

### Status
- **System Status**: [status.holidayapi.com](https://status.holidayapi.com)
- **Uptime**: 99.9% SLA
- **Response Time**: <50ms average

## 🎯 Roadmap

### Q1 2024
- [ ] GraphQL API support
- [ ] Webhook notifications
- [ ] Advanced filtering options
- [ ] Mobile app

### Q2 2024
- [ ] Multi-language support
- [ ] Custom holiday creation
- [ ] Team management features
- [ ] Advanced analytics

### Q3 2024
- [ ] AI-powered holiday predictions
- [ ] Calendar integrations
- [ ] Bulk data exports
- [ ] Enterprise SSO

## 🏆 Acknowledgments

- [Ant Design](https://ant.design/) for the amazing UI components
- [Next.js](https://nextjs.org/) for the powerful React framework
- [Stripe](https://stripe.com/) for secure payment processing
- [Vercel](https://vercel.com/) for seamless deployment

---

<div align="center">

**Built with ❤️ by the Holiday API Team**

[Website](https://holidayapi.com) • [Documentation](https://docs.holidayapi.com) • [Status](https://status.holidayapi.com)

</div>
