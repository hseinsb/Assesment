# 7-Minute Compatibility Snapshot

A single-page assessment tool for couples to evaluate their relationship compatibility across 7 key domains.

## Features

- ✅ 7-question assessment with progress tracking
- ✅ Mobile-first responsive design
- ✅ Accessibility features (keyboard navigation, ARIA labels)
- ✅ Automatic scoring and band calculation
- ✅ Focus area detection based on lowest scores
- ✅ Results with actionable conversation scripts
- ✅ Copy results to clipboard functionality
- ✅ Local storage for session persistence
- ✅ UTM parameter tracking for conversions

## Setup

1. Open `index.html` in a web browser
2. The assessment works entirely client-side with no backend required

## Customization

### Videos

Update the video URLs in `script.js` to point to your actual video files:

```javascript
this.videos = {
    green: 'path/to/green-band-video.mp4',
    yellow: 'path/to/yellow-band-video.mp4', 
    red: 'path/to/red-band-video.mp4'
};
```

### CTA Link

Update the Framer product page URL in the `renderResults()` method:

```javascript
document.getElementById('main-cta').href = `https://your-framer-site.com/product?${params.toString()}`;
```

## Band Scoring

- **Green (11-14 points)**: "Strong core—tighten a few areas."
- **Yellow (7-10 points)**: "Promising—but blind spots to fix." 
- **Red (0-6 points)**: "High mismatch risk—talk safely before committing."

## Focus Areas Selection

The app automatically selects 2-3 focus areas based on:
1. Lowest scoring domains first
2. Tie-breaking order: money → conflict → kids → anger → family → faith → roles
3. Always shows at least 2 focus areas

## Browser Support

- Modern browsers with ES6+ support
- Mobile Safari and Chrome (primary targets)
- Keyboard navigation support
- Screen reader compatible

## Analytics

The CTA includes UTM parameters for tracking:
- Source: ig (Instagram)
- Medium: dm (Direct Message)  
- Campaign: assessment
- Content: results
- Score and band values included
