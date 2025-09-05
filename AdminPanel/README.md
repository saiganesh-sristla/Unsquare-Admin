# Admin Panel for Unsquare

A modern, responsive admin panel built with React, Vite, and Tailwind CSS for managing leads data.

## Features

- 🔐 **Secure Authentication** - JWT-based login system
- 📊 **Dashboard Overview** - Statistics and recent leads
- 👥 **Leads Management** - View, search, filter, and manage leads
- 📱 **Responsive Design** - Works perfectly on all devices
- 🎨 **Modern UI** - Clean, professional interface
- ⚡ **Fast Performance** - Built with Vite for optimal speed

## Technologies Used

- **React** - Frontend framework
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **React Icons** - Beautiful icon set

## Prerequisites

Before running the admin panel, make sure you have:

1. **Backend server running** on `http://localhost:5000`
2. **Node.js** (v16 or higher)
3. **Admin account created** in the database

## Installation

1. Navigate to the AdminPanel directory:
   ```bash
   cd AdminPanel
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit: `http://localhost:5173`

## Creating an Admin Account

Before you can log in, you need to create an admin account. You can do this by making a POST request to your backend:

```bash
curl -X POST http://localhost:5000/api/admin/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "your-secure-password"
  }'
```

Or use a tool like Postman to make the request.

## Default Login Credentials

After creating an admin account, use those credentials to log in:
- **Email**: The email you used during registration
- **Password**: The password you set during registration

## Project Structure

```
AdminPanel/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header.jsx       # Top navigation bar
│   │   ├── Sidebar.jsx      # Side navigation menu
│   │   ├── Layout.jsx       # Main layout wrapper
│   │   ├── Login.jsx        # Login form
│   │   └── ProtectedRoute.jsx # Route protection
│   ├── context/             # React context providers
│   │   └── AuthContext.jsx  # Authentication state
│   ├── pages/               # Main application pages
│   │   ├── Dashboard.jsx    # Dashboard overview
│   │   └── Leads.jsx        # Leads management
│   ├── services/            # API integration
│   │   └── api.js           # API service functions
│   ├── App.tsx              # Main application component
│   └── main.tsx             # Application entry point
├── public/                  # Static assets
└── package.json             # Project dependencies
```

## Available Pages

### 🏠 Dashboard
- Overview statistics (total leads, today's leads, weekly/monthly counts)
- Recent leads list
- Welcome section with gradient design

### 👥 Leads Management
- Complete leads table with all contact information
- Search functionality (by name, email, or phone)
- Filter by project type
- Sort by date (newest/oldest first)
- Detailed view modal for each lead
- Responsive table design

### 📊 Analytics (Coming Soon)
- Lead statistics and charts
- Conversion tracking
- Performance metrics

### ⚙️ Settings (Coming Soon)
- Admin profile management
- System settings
- Notification preferences

## API Endpoints Used

The admin panel connects to these backend endpoints:

- `POST /api/admin/login` - Admin authentication
- `GET /api/leads` - Fetch all leads
- `POST /api/admin/register` - Register new admin (for setup)

## Build for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Troubleshooting

### Common Issues

1. **Login fails**: Make sure the backend is running and you've created an admin account
2. **CORS errors**: Ensure your backend has proper CORS configuration
3. **API connection issues**: Verify the backend URL in `src/services/api.js`

### Development Tips

- Use browser developer tools to debug API calls
- Check the browser console for any JavaScript errors
- Ensure all required environment variables are set

## Security Features

- JWT token-based authentication
- Protected routes (redirects to login if not authenticated)
- Secure token storage in localStorage
- Automatic token inclusion in API requests
- Session timeout handling

## Browser Support

This admin panel supports all modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
