# GardenScape AR - Sustainable Garden Planning with Augmented Reality

An innovative AR-powered mobile application that helps home gardeners plan sustainable, thriving gardens directly in their outdoor spaces. Built with React Native, Expo, and TypeScript.

## Vision

Stakeholders often face knowledge-based barriers when designing their gardens. Common issues include:

- Difficulty imagining how plants will fit spatially
- Lack of understanding of plant growth over time
- Limited awareness of environmental impacts such as carbon absorption

**GardenScape AR** addresses these challenges by providing:

- **AR Plant Visualization**: View life-sized, scaled 3D models of plants for easier layout planning
- **Growth Simulation**: Preview future plant development over months and years
- **Sustainability Metrics**: Track carbon absorption, oxygen production, and ecological impact
- **Smart Recommendations**: Get suggestions for plant positioning and species suited to your environment

## Key Features

### 🌱 AR Plant Placement

- View virtual plants in your real garden space using AR
- Drag, rotate, and position plants before committing to planting
- See accurate scale and spacing in real-time
- Visualize how plants interact with sunlight and shadows

### 📈 Growth Timeline

- Preview how your garden will look in 1, 3, 6, or 12+ months
- Understand mature plant sizes before planting
- Plan for seasonal changes and blooming periods
- Avoid overcrowding and spacing issues

### 🌍 Environmental Impact

- Track total carbon absorption of your garden
- Monitor oxygen production
- See pollinator-friendliness scores
- Get water efficiency ratings
- Understand your garden's biodiversity contribution

### 🎯 Smart Recommendations

- AI-powered plant suggestions based on:
  - Your local climate and hardiness zone
  - Soil type and sunlight conditions
  - Companion planting principles
  - Water availability
- Warnings about incompatible plant combinations
- Care level guidance for beginners

### 📚 Comprehensive Plant Library

- Detailed information on vegetables, herbs, flowers, shrubs, and trees
- Growth characteristics and requirements
- Environmental impact data
- Maintenance and care instructions

## Target Users

### Primary Stakeholders

- **Home Gardeners (Beginners)**: Want to make sustainable planting choices but lack knowledge or confidence
- **Goals**: Reduce plant mortality, prevent resource waste, understand ecological impacts

### Secondary Stakeholders

- **Environmentally Conscious Users**: Focus on carbon sequestration and native species
- **Community Garden Organizers**: Plan collaborative spaces
- **Students**: Learn about ecological impacts and sustainable gardening

## Tech Stack

- **React Native** - Cross-platform mobile framework
- **Expo** - Development platform with AR capabilities
- **TypeScript** - Type-safe JavaScript
- **Expo Router** - File-based routing
- **Expo Camera** - AR view and plant positioning
- **Expo GL & Three.js** - 3D plant rendering
- **Expo Location** - Environment-specific recommendations
- **Zustand** - State management

## Getting Started

### Prerequisites

- Node.js (v16 or later)
- npm or yarn
- Expo Go app on your mobile device (for testing)
- iOS device with AR support (iPhone 6S or later) or Android ARCore-compatible device

### Installation

1. Navigate to the app directory:

```bash
cd app
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

4. Scan the QR code with:
   - **iOS**: Camera app
   - **Android**: Expo Go app

## Project Structure

```
app/
├── app/                    # App routes (Expo Router)
│   ├── _layout.tsx        # Root layout
│   ├── index.tsx          # Home screen
│   └── (tabs)/            # Tab navigation
│       ├── catalog.tsx    # Smoothie & shake menu
│       ├── cart.tsx       # Shopping cart
│       └── profile.tsx    # User profile
├── src/
│   ├── components/        # Reusable components
│   │   ├── ProductCard.tsx
│   │   └── ui/
│   │       ├── CustomizationModal.tsx
│   │       └── ...
│   ├── features/          # Feature modules
│   │   └── catalog/
│   │       └── products.mock.ts
│   ├── store/             # State management
│   │   └── useCartStore.ts
│   └── utils/             # Utilities
├── assets/                # Images and icons
├── app.json              # Expo configuration
├── package.json          # Dependencies
└── tsconfig.json         # TypeScript configuration
```

## Screens

### Menu/Catalog Screen

- Displays smoothies and shakes
- Search functionality
- Category filters (Smoothies, Shakes, Protein)
- Customization modal for each drink
- Add to cart with custom options

### Cart Screen

- Review selected items
- Modify quantities
- See customization details
- Checkout process

### Profile Screen

- User information
- Order history
- Rewards and points
- Settings and preferences

## Development

### Running on Different Platforms

```bash
# iOS Simulator (Mac only)
npm run ios

# Android Emulator
npm run android

# Web Browser
npm run web
```

## Customization

The app uses a modern color scheme based on Cyan/Blue gradients perfect for a refreshing drink theme:

- Primary: `#0EA5E9` (Cyan)
- Secondary: `#06B6D4` (Light Blue)
- Smoothie Accent: `#10B981` (Green)
- Shake Accent: `#8B5CF6` (Purple)

## Future Enhancements

- [ ] Save favorite customizations
- [ ] Payment integration
- [ ] User authentication
- [ ] Real-time order tracking
- [ ] Nutrition information
- [ ] Push notifications for deals
- [ ] Loyalty rewards program
- [ ] QR code scanning for quick reorder
- [ ] Machine location maps
- [ ] Recipe suggestions

## License

MIT
