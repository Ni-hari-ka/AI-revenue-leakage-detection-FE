# GenAI Revenue Leakage Detection System

A modern, responsive web interface for detecting and managing revenue leakage using artificial intelligence. This application combines professional aesthetics with intuitive user experience, featuring animated components, interactive charts, and intelligent data analysis.

## 🚀 Features

### 🔐 Authentication & Security
- **Sleek Login Page**: Animated input fields with real-time validation
- **OAuth Integration**: Google and Microsoft authentication options
- **Demo Mode**: Quick access for testing and demonstration
- **Secure Session Management**: Enterprise-ready authentication flow

### 📊 Data Management
- **Drag & Drop Upload**: Intuitive file upload for CSV and Excel formats
- **Real-time Preview**: Interactive data table with column type detection
- **Smart Column Mapping**: AI-assisted field mapping and validation
- **Progress Indicators**: Animated upload and processing feedback

### 🤖 GenAI Assistant
- **Contextual Help**: Intelligent responses to user queries
- **Quick Prompts**: Pre-built questions for common scenarios
- **Voice Input Support**: Microphone integration for hands-free interaction
- **Collapsible UI**: Space-efficient sidebar design

### 📈 Analytics Dashboard
- **Interactive Charts**: Revenue trends, anomaly distribution, and leakage patterns
- **Severity-coded Issues**: Color-coded priority system for quick identification
- **Real-time Metrics**: Live updates on revenue impact and issue counts
- **Filterable Views**: Advanced search and filtering capabilities

### 🎯 Issue Management
- **Kanban Board**: Visual task management with drag-and-drop
- **Table View**: Detailed spreadsheet-style issue tracking
- **Status Tracking**: Open, in-progress, and resolved issue states
- **Action Items**: Escalation, resolution, and communication tools

## 🛠️ Technology Stack

- **Frontend**: React 18 with modern hooks and functional components
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion for smooth micro-interactions
- **Charts**: Recharts for interactive data visualization
- **Icons**: Lucide React for consistent iconography
- **Routing**: React Router for seamless navigation
- **State Management**: React hooks for local state management

## 📦 Installation

### Prerequisites
- Node.js 16+ 
- npm or yarn package manager

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd genai-revenue-leakage-detector
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `build/` directory.

## 🎨 Design System

### Color Palette
- **Primary**: Blue tones (#0ea5e9) for main actions and branding
- **Success**: Green tones (#22c55e) for positive states
- **Warning**: Orange tones (#f59e0b) for caution states
- **Danger**: Red tones (#ef4444) for critical issues
- **Neutral**: Gray tones for text and backgrounds

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700
- **Responsive**: Scales appropriately across device sizes

### Components
- **Glass Effect**: Semi-transparent backgrounds with backdrop blur
- **Card Hover**: Subtle elevation and scale animations
- **Micro-interactions**: Smooth transitions and feedback
- **Accessibility**: WCAG compliant color contrasts and focus states

## 🔧 Configuration

### Tailwind CSS
The application uses a custom Tailwind configuration with:
- Extended color palette
- Custom animations and keyframes
- Responsive breakpoints
- Component-specific utilities

### Environment Variables
Create a `.env` file in the root directory:
```env
REACT_APP_API_URL=your_api_endpoint
REACT_APP_OAUTH_CLIENT_ID=your_oauth_client_id
```

## 📱 Responsive Design

The application is fully responsive with:
- **Mobile First**: Optimized for small screens
- **Tablet**: Enhanced layouts for medium devices
- **Desktop**: Full-featured experience for large screens
- **Touch Friendly**: Optimized for touch interactions

## 🚀 Performance Features

- **Lazy Loading**: Components load on demand
- **Optimized Animations**: Hardware-accelerated transitions
- **Efficient Rendering**: React optimization techniques
- **Bundle Splitting**: Code splitting for faster initial load

## 🔒 Security Features

- **Input Validation**: Real-time form validation
- **XSS Protection**: Sanitized user inputs
- **Secure Headers**: Content Security Policy compliance
- **Authentication Flow**: Secure session management

## 📊 Data Visualization

### Chart Types
- **Bar Charts**: Revenue trends and comparisons
- **Pie Charts**: Anomaly type distribution
- **Line Charts**: Time-series data analysis
- **Interactive Tooltips**: Detailed information on hover

### Data Sources
- **CSV Files**: Comma-separated values
- **Excel Files**: .xlsx format support
- **Real-time Updates**: Live data refresh capabilities
- **Export Functionality**: Download reports and data

## 🤖 AI Integration

### GenAI Features
- **Pattern Recognition**: Identifies revenue leakage patterns
- **Anomaly Detection**: Flags unusual transactions
- **Smart Suggestions**: AI-powered recommendations
- **Natural Language**: Conversational interface

### Supported Anomalies
- Missing charges and fees
- Incorrect pricing tiers
- Usage mismatches
- Duplicate billing
- Billing cycle errors

## 🧪 Testing

```bash
# Run unit tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run tests in watch mode
npm test -- --watch
```

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/login` - User authentication
- `POST /api/auth/oauth/google` - Google OAuth
- `POST /api/auth/oauth/microsoft` - Microsoft OAuth

### Data Endpoints
- `POST /api/upload` - File upload and processing
- `GET /api/analysis` - AI analysis results
- `GET /api/issues` - Revenue leakage issues
- `PUT /api/issues/:id` - Update issue status

## 🚀 Deployment

### Build Process
1. Run `npm run build`
2. Deploy `build/` folder to your hosting service
3. Configure environment variables
4. Set up SSL certificates

### Hosting Options
- **Vercel**: Zero-config deployment
- **Netlify**: Drag-and-drop deployment
- **AWS S3**: Static website hosting
- **Azure Static Web Apps**: Enterprise hosting

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🔮 Roadmap

### Upcoming Features
- **Advanced Analytics**: Machine learning insights
- **Integration APIs**: Third-party system connections
- **Mobile App**: Native iOS and Android applications
- **Real-time Alerts**: Push notifications for critical issues
- **Advanced Reporting**: Custom report builder

### Performance Improvements
- **Service Workers**: Offline functionality
- **Progressive Web App**: App-like experience
- **Caching Strategies**: Optimized data loading
- **Bundle Optimization**: Reduced bundle sizes

---

**Built with ❤️ for modern enterprise applications**
