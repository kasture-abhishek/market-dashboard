# Troubleshooting Guide

## Issue: Page shows blue background and keeps loading

### Possible Causes and Solutions:

1. **Dependencies not installed**
   ```bash
   npm install
   ```

2. **Development server not running**
   ```bash
   npm run dev
   ```
   Check the terminal output for the URL (usually `http://localhost:3000`)

3. **Browser console errors**
   - Open browser DevTools (F12)
   - Check the Console tab for JavaScript errors
   - Check the Network tab for failed API requests

4. **API connection issues**
   - CoinGecko API might be rate-limited or unavailable
   - Check your internet connection
   - The app should show an error message if API fails

5. **Port already in use**
   - If port 3000 is busy, Vite will suggest another port
   - Check the terminal output

### Quick Fixes:

1. **Clear browser cache and reload**
   - Press Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

2. **Restart the dev server**
   ```bash
   # Stop the server (Ctrl+C)
   npm run dev
   ```

3. **Check if all files are present**
   ```bash
   # Verify project structure
   ls src/
   ls src/components/
   ```

4. **Check for TypeScript errors**
   ```bash
   npm run build
   ```

### Common Errors:

- **"Cannot find module"**: Run `npm install`
- **"Port already in use"**: Kill the process using port 3000 or change the port in `vite.config.ts`
- **"Network error"**: Check internet connection and CoinGecko API status
- **White/blue screen**: Check browser console for JavaScript errors

### Debug Steps:

1. Open browser DevTools (F12)
2. Check Console for errors
3. Check Network tab - look for:
   - Failed requests (red)
   - API calls to `api.coingecko.com`
   - Status codes (200 = success, 4xx/5xx = error)
4. Check if React is loading:
   - Look for React DevTools extension indicator
   - Check if `#root` element has content

### Still not working?

1. Delete `node_modules` and reinstall:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

2. Clear Vite cache:
   ```bash
   rm -rf node_modules/.vite
   ```

3. Check Node.js version (should be 18+):
   ```bash
   node --version
   ```

