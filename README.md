# Currency Converter

A beautiful and functional currency converter web application with real-time exchange rates and dynamic flag icons.

## Features

- 💱 Real-time currency conversion using live exchange rates
- 🌍 Support for 150+ world currencies
- 🚩 Dynamic flag icons that update based on selected currency
- 📱 Responsive and modern iOS-inspired design
- ⚡ Fast and lightweight
- 🎨 Clean, minimalist user interface

## Technologies Used

- **HTML5** - Structure and markup
- **CSS3** - Styling with modern design principles
- **JavaScript (ES6+)** - Dynamic functionality and API integration
- **Font Awesome** - Icons
- **Currency API** - Real-time exchange rates
- **Flags API** - Country flag images

## Project Structure

```
currency-converter/
│
├── index.html          # Main HTML file
├── style.css           # Stylesheet
├── app.js              # JavaScript functionality
└── README.md           # Project documentation
```

## Installation & Setup

1. **Clone or download** the project files to your local machine

2. **Ensure you have all three files:**
   - `index.html`
   - `style.css`
   - `app.js`

3. **Add the script tag** to your HTML file before the closing `</body>` tag:
   ```html
   <script src="app.js"></script>
   ```

4. **Open `index.html`** in your web browser

That's it! No build process or dependencies required.

## How to Use

1. **Enter Amount**: Type the amount you want to convert (default is 100)
2. **Select From Currency**: Choose the currency you're converting from
3. **Select To Currency**: Choose the currency you're converting to
4. **Click Convert**: Press the "Convert" button to see the result
5. **View Result**: The conversion rate and result will be displayed below

## Supported Currencies

The converter supports 150+ currencies including:

- USD - US Dollar
- EUR - Euro
- INR - Indian Rupee
- GBP - British Pound
- JPY - Japanese Yen
- AUD - Australian Dollar
- CAD - Canadian Dollar
- CHF - Swiss Franc
- CNY - Chinese Yuan
- And many more...

## API Information

This project uses the free **@fawazahmed0/currency-api** for fetching live exchange rates.

- **Base URL**: `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies`
- **No API Key Required**: Free and open to use
- **Update Frequency**: Daily updates

## Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

## Customization

### Changing Default Currencies

Edit the `index.html` file to change default selections:

```html
<!-- Change USD to your preferred "from" currency -->
<option value="USD" selected>USD</option>

<!-- Change INR to your preferred "to" currency -->
<option value="INR" selected>INR</option>
```

### Modifying Styles

Edit `style.css` to customize:
- Colors
- Fonts
- Spacing
- Button styles
- Container dimensions

### Adding More Currencies

The `countryList` object in `app.js` maps currency codes to country codes. Add new entries if needed:

```javascript
const countryList = {
  // ... existing currencies
  XXX: "XX",  // Add new currency code and country code
};
```

## Troubleshooting

**Issue**: Conversion not working
- Check your internet connection (API requires internet access)
- Open browser console (F12) to check for errors
- Ensure all files are in the same directory

**Issue**: Flags not showing
- Check internet connection
- Verify the Flags API is accessible: `https://flagsapi.com`

**Issue**: "Error fetching exchange rate" message
- The API might be temporarily unavailable
- Try again after a few moments
- Check browser console for specific error details

## Future Enhancements

Potential features to add:
- [ ] Currency swap button
- [ ] Historical exchange rate charts
- [ ] Favorite currency pairs
- [ ] Offline mode with cached rates
- [ ] Multiple conversions at once
- [ ] Dark mode toggle

## License

This project is free to use for personal and educational purposes.

## Credits

- Currency data: [@fawazahmed0/currency-api](https://github.com/fawazahmed0/currency-api)
- Flag icons: [FlagsAPI](https://flagsapi.com)
- Icons: [Font Awesome](https://fontawesome.com)
- Font: [Google Fonts - Inter](https://fonts.google.com/specimen/Inter)

## Contact & Support

For issues, questions, or suggestions, feel free to open an issue or contribute to the project.

---

**Made with ❤️ for currency conversion needs**
