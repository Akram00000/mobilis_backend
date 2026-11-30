# Mobilis Zoning System Dashboard

A comprehensive dashboard system for managing commercial zones, sales representatives (CVIs), and points of sale (PDVs) for Mobilis telecommunications company.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [API Documentation](#api-documentation)
- [Component Documentation](#component-documentation)
- [State Management](#state-management)
- [Authentication & Authorization](#authentication--authorization)
- [Map Integration](#map-integration)
- [Development Guidelines](#development-guidelines)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [Troubleshooting](#troubleshooting)

## 🎯 Overview

The Mobilis Zoning System Dashboard is a React-based web application designed to manage and optimize the territorial organization of commercial activities. The system handles:

- **Zone Management**: Geographic zone creation, modification, and optimization
- **CVI Management**: Commercial Visit Inspector tracking and performance monitoring
- **PDV Management**: Point of Sale location and status management  
- **Real-time Tracking**: Live location tracking and activity monitoring
- **Performance Analytics**: KPI tracking and reporting
- **Scheduling**: Visit planning and task assignment

### Core Entities

- **CVIs (Commerciaux)**: Sales representatives/commercial agents
- **PDVs (Points de Vente)**: Sales points/retail locations
- **Zones**: Geographic territories assigned to CVIs
- **Wilayas**: Administrative regions/states

## ✨ Features

### 🗺️ Zone Management
- Interactive map-based zone creation and editing
- Automatic zone generation based on PDV density
- Zone optimization algorithms
- Multi-commune zone support
- Zone performance analytics

### 👥 CVI Management
- Real-time CVI location tracking
- Performance monitoring and KPIs
- Visit scheduling and task assignment
- Activity feed and status updates
- Role-based access control

### 📍 PDV Management
- PDV location mapping and visualization
- Status tracking and updates
- Bulk data import capabilities
- Performance metrics per PDV

### 📊 Analytics & Reporting
- Dashboard with key performance indicators
- Performance charts and trends
- Activity feeds and alerts
- Real-time statistics

### 🔐 Security
- JWT-based authentication
- Role-based authorization (admin, manager, commercial)
- Wilaya-based access control
- Secure API endpoints

## 🛠️ Technology Stack

### Frontend
- **React 18.x** - UI framework
- **React Router 6.x** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Heroicons** - Icon library
- **Leaflet/MapBox** - Map visualization
- **Recharts** - Chart library
- **Axios** - HTTP client

### DevOps & Tools
- **Vite** - Build tool
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Docker** - Containerization
- **Postman** - API testing

## 📁 Project Structure

```
mobilis-zoning-dashboard/
├── public/
│   ├── ATM_Mobilis.svg.png     # Company logo
│   └── index.html
├── src/
│   ├── components/
│   │   ├── common/             # Reusable components
│   │   │   ├── StatusBadge.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   └── ErrorBoundary.jsx
│   │   ├── cvi/               # CVI-related components
│   │   │   ├── CviDetail.jsx
│   │   │   ├── CviList.jsx
│   │   │   └── CviTracker.jsx
│   │   ├── dashboard/         # Dashboard components
│   │   │   ├── StatCard.jsx
│   │   │   ├── PerformanceChart.jsx
│   │   │   └── ActivityFeed.jsx
│   │   ├── maps/             # Map components
│   │   │   ├── MapComponent.jsx
│   │   │   └── ZoneMap.jsx
│   │   └── zones/            # Zone management
│   │       ├── ZoneDetail.jsx
│   │       ├── ZoneGenerator.jsx
│   │       └── ZoneEditor.jsx
│   ├── context/
│   │   ├── AuthContext.jsx   # Authentication state
│   │   └── AppContext.jsx    # Global app state
│   ├── hooks/
│   │   ├── useApi.js         # API interaction hook
│   │   ├── useAuth.js        # Authentication hook
│   │   ├── useRealtime.js    # Real-time data hook
│   │   └── useGeolocation.js # Location tracking hook
│   ├── layouts/
│   │   ├── AuthLayout.jsx    # Authentication layout
│   │   └── DashboardLayout.jsx # Main app layout
│   ├── pages/
│   │   ├── auth/             # Authentication pages
│   │   ├── dashboard/        # Dashboard pages
│   │   ├── zones/           # Zone management pages
│   │   └── cvi/            # CVI management pages
│   ├── services/
│   │   ├── api.js           # Base API service
│   │   ├── auth.js          # Authentication service
│   │   ├── zoning.js        # Zone management service
│   │   ├── pdv.js           # PDV service
│   │   ├── performance.js   # Analytics service
│   │   └── coordinates.js   # Geographic service
│   ├── utils/
│   │   ├── constants.js     # App constants
│   │   ├── helpers.js       # Utility functions
│   │   └── validators.js    # Form validation
│   ├── App.jsx
│   └── main.jsx
├── docs/                    # Additional documentation
├── tests/                   # Test files
├── .env.example            # Environment variables template
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm or yarn package manager
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mobilis-zoning-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env.local
   ```
   
   Configure the following environment variables:
   ```env
   VITE_API_BASE_URL=http://localhost:8000
   VITE_WEBSOCKET_URL=ws://localhost:8000/ws
   VITE_ENVIRONMENT=development
   ```

4. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

### Backend Setup
Ensure the backend API is running. Refer to the backend repository for setup instructions.

## 📡 API Documentation

### Base Configuration
```javascript
// src/services/api.js
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
```

### Authentication Endpoints
```javascript
POST /signup/        // User registration
GET  /login/         // User login
POST /logout/        // User logout
GET  /users/         // Get users list
```

### Zone Management Endpoints
```javascript
GET    /zones/           // Get all zones
POST   /zones/           // Create new zone
GET    /zones/:id/       // Get zone details
PUT    /zones/:id/       // Update zone
DELETE /zones/:id/       // Delete zone
GET    /zones/geojson/   // Get zone GeoJSON data
```

### PDV Management Endpoints
```javascript
GET  /pdvs/              // Get all PDVs
POST /pdv_to_supa/       // Bulk upload PDVs
GET  /pdvs/:wilaya/      // Get PDVs by wilaya
```

### Real-time Features
```javascript
WebSocket: /ws/cvi/locations/    // Real-time CVI locations
WebSocket: /ws/activities/       // Activity updates
WebSocket: /ws/alerts/           // System alerts
```

## 🧩 Component Documentation

### Dashboard Components

#### StatCard Component
```jsx
// Usage
<StatCard
  title="Total CVIs"
  value={stats.totalCVIs}
  icon={UsersIcon}
  change="+5.2%"
  changeType="positive"
/>
```

**Props:**
- `title` (string): Card title
- `value` (number): Main statistic value
- `icon` (Component): Heroicon component
- `change` (string): Percentage change
- `changeType` (string): 'positive' | 'negative' | 'neutral'

#### PerformanceChart Component
```jsx
// Usage
<PerformanceChart
  data={performanceData}
  type="line"
  title="Monthly Performance"
/>
```

### Zone Management Components

#### ZoneGenerator Component
```jsx
// Usage
<ZoneGenerator
  pdvData={pdvsData}
  onZoneGenerated={handleZoneGenerated}
  wilayaId={selectedWilaya}
/>
```

**Features:**
- Automatic zone generation based on PDV density
- Customizable zone parameters
- Geographic optimization algorithms

#### ZoneDetail Component
Displays comprehensive zone information including:
- Zone boundaries and coverage
- Assigned CVIs and their performance
- PDV distribution and statistics
- Historical performance data

### Map Components

#### MapComponent
```jsx
// Usage
<MapComponent
  center={[36.7762, 3.0541]}  // Algiers coordinates
  zoom={10}
  zones={zonesData}
  pdvs={pdvsData}
  cviLocations={realtimeCVIData}
/>
```

**Features:**
- Interactive zone visualization
- Real-time CVI tracking
- PDV location markers
- Zone editing capabilities

## 🗄️ State Management

### Authentication Context
```jsx
// src/context/AuthContext.jsx
const AuthContext = createContext();

// Usage in components
const { currentUser, login, logout, loading } = useContext(AuthContext);
```

### Custom Hooks

#### useApi Hook
```javascript
// src/hooks/useApi.js
const { get, post, put, delete: del, loading, error } = useApi();

// Example usage
const fetchZones = async () => {
  const zones = await get('/zones/');
  setZones(zones);
};
```

#### useRealtime Hook
```javascript
// src/hooks/useRealtime.js
const { cviLocations, recentActivities, alerts } = useRealtime();
```

## 🔐 Authentication & Authorization

### User Roles
1. **Admin**: Full system access
2. **Manager**: Wilaya-level management
3. **Commercial**: CVI role with limited access

### Role-based Route Protection
```jsx
// Example protected route
<ProtectedRoute roles={['admin', 'manager']}>
  <ZoneManagement />
</ProtectedRoute>
```

### JWT Token Management
- Automatic token refresh
- Secure token storage
- Role-based access control

## 🗺️ Map Integration

### Supported Map Features
- **Base Maps**: OpenStreetMap, Mapbox
- **Overlays**: Zones, PDVs, CVI locations
- **Interactions**: Click, drag, zoom
- **Real-time Updates**: Live CVI tracking

### GeoJSON Data Structure
```json
{
  "type": "Feature",
  "geometry": {
    "type": "Point",
    "coordinates": [3.0541, 36.7762]
  },
  "properties": {
    "zone_id": 1,
    "commune": "Alger Centre",
    "pdv_count": 25,
    "cvi_count": 3
  }
}
```

## 💻 Development Guidelines

### Code Style
- Use ES6+ features
- Follow React hooks patterns
- Implement proper error boundaries
- Use TypeScript for type safety (optional)

### Component Guidelines
```jsx
// Component structure example
const ComponentName = ({ prop1, prop2 }) => {
  // Hooks
  const [state, setState] = useState(null);
  
  // Effects
  useEffect(() => {
    // Effect logic
  }, []);
  
  // Event handlers
  const handleEvent = () => {
    // Handler logic
  };
  
  // Render
  return (
    <div className="component-container">
      {/* Component JSX */}
    </div>
  );
};

export default ComponentName;
```

### Testing Guidelines
```javascript
// Example test structure
describe('ComponentName', () => {
  test('renders correctly', () => {
    render(<ComponentName />);
    expect(screen.getByText('Expected Text')).toBeInTheDocument();
  });
});
```

### Performance Optimization
- Use React.memo for expensive components
- Implement proper dependency arrays in useEffect
- Lazy load routes and heavy components
- Optimize map rendering for large datasets

## 🚀 Deployment

### Build for Production
```bash
npm run build
# or
yarn build
```

### Environment Variables for Production
```env
VITE_API_BASE_URL=https://api.mobilis.dz
VITE_WEBSOCKET_URL=wss://api.mobilis.dz/ws
VITE_ENVIRONMENT=production
```

### Docker Deployment
```dockerfile
# Dockerfile example
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 5173
CMD ["npm", "run", "preview"]
```

## 🤝 Contributing

### Development Workflow
1. Create a feature branch from `develop`
2. Implement your changes
3. Write/update tests
4. Update documentation
5. Submit a pull request

### Commit Message Convention
```
type(scope): description

feat(zones): add automatic zone generation
fix(auth): resolve token refresh issue
docs(readme): update API documentation
```

### Code Review Checklist
- [ ] Code follows project conventions
- [ ] Tests are included and passing
- [ ] Documentation is updated
- [ ] No console.log statements in production code
- [ ] Error handling is implemented
- [ ] Performance considerations addressed

## 🐛 Troubleshooting

### Common Issues

#### API Connection Issues
```bash
# Check if backend is running
curl http://localhost:8000/health

# Verify environment variables
echo $VITE_API_BASE_URL
```

#### Map Not Loading
- Verify Mapbox API key is correct
- Check network connectivity
- Ensure proper CORS configuration

#### Authentication Problems
- Clear browser localStorage
- Check JWT token expiration
- Verify API endpoint URLs

#### Build Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear Vite cache
rm -rf .vite
```

### Debug Mode
Enable debug logging:
```javascript
// Add to .env.local
VITE_DEBUG=true
```

### Performance Issues
- Check React DevTools Profiler
- Monitor network requests
- Optimize large datasets rendering
- Implement virtualization for large lists

## 📄 License

This project is proprietary software owned by Mobilis. All rights reserved.

---

**Last Updated**: June 2025  
**Version**: 1.0.0  
**Maintainer**: Mobilis Development Team