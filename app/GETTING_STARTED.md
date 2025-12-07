# Quick Start Guide - MyOways App

## ✅ App is Running!

Your MyOways vending machine app is now running on Expo!

### How to View the App:

#### Option 1: On Your Phone (Recommended)

1. **Install Expo Go** on your phone:

   - iOS: Download from the App Store
   - Android: Download from Google Play Store

2. **Scan the QR Code** shown in the terminal:

   - iOS: Use your Camera app
   - Android: Use the Expo Go app

3. The app will load on your phone!

#### Option 2: Web Browser

- Press `w` in the terminal to open the app in your web browser
- Or visit: http://localhost:8081

#### Option 3: Emulator

- Press `a` to open in Android emulator (if installed)
- Press `i` to open in iOS simulator (Mac only, if installed)

### Available Terminal Commands:

- `w` - Open in web browser
- `a` - Open on Android
- `i` - Open on iOS (Mac only)
- `r` - Reload the app
- `m` - Toggle menu
- `j` - Open debugger
- `Ctrl+C` - Stop the server

## App Features:

### Home Screen

- **Search Bar**: Find vending machines by name or location
- **Quick Stats**: Shows nearby machines, cart items, and order history
- **Machine List**: Browse all available vending machines
- **Status Indicators**: See which machines are online or in maintenance
- **Distance Info**: Know how far each machine is from you

### Machine Detail Screen

- **Product Categories**: Filter by Beverages, Snacks, Food, or view All
- **Product Grid**: Browse all available products
- **Stock Info**: See how many items are left
- **Add to Cart**: Tap the + button to add items
- **Quantity Controls**: Adjust quantities with +/- buttons
- **Cart Summary**: View total items and price
- **Checkout Button**: Appears when you have items in cart

## Design Highlights:

✨ **Modern UI/UX**

- Beautiful gradient headers (Indigo to Purple)
- Clean card-based design
- Smooth animations and interactions
- Intuitive navigation

🎨 **Color Scheme**

- Primary: Indigo (#6366f1)
- Secondary: Purple (#8b5cf6)
- Success: Green (#10b981)
- Warning: Amber (#f59e0b)

📱 **Responsive Design**

- Works on all screen sizes
- Optimized for iOS and Android
- Touch-friendly buttons and controls

## Development Tips:

### Making Changes:

1. Edit any `.tsx` file in the `app/` directory
2. Save the file
3. The app will automatically reload (Fast Refresh)

### Common Files:

- `app/index.tsx` - Home screen
- `app/machine/[id].tsx` - Machine detail screen
- `app/_layout.tsx` - App layout and navigation
- `constants/theme.ts` - Colors and styling constants
- `types/index.ts` - TypeScript type definitions

### Debugging:

- Check the terminal for error messages
- Press `j` in terminal to open React DevTools
- Use `console.log()` statements in your code

## Next Steps:

To enhance the app further, you could add:

1. ✅ **Backend Integration** - Connect to real vending machine APIs
2. 💳 **Payment Processing** - Stripe, PayPal, or other payment gateways
3. 👤 **User Authentication** - Login/signup functionality
4. 📍 **GPS Integration** - Real-time location and navigation
5. 🔔 **Push Notifications** - Order updates and promotions
6. ⭐ **Favorites** - Save favorite machines and products
7. 🎁 **Loyalty Program** - Rewards and points system
8. 📊 **Order History** - Track past purchases
9. 🗺️ **Maps Integration** - Show machines on a map
10. 🔍 **QR Code Scanner** - Quick machine access

## Troubleshooting:

**App won't load?**

- Make sure you're on the same WiFi network as your computer
- Try pressing `r` in the terminal to reload

**Changes not appearing?**

- Press `r` to manually reload
- Try `Ctrl+C` to stop and run `npm start` again

**Port already in use?**

- Stop the current server with `Ctrl+C`
- Wait a few seconds and try again

Enjoy building with MyOways! 🚀
