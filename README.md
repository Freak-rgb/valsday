# Be My Valentine ❤️

A romantic, interactive, and static website designed to ask that special someone to be your Valentine. This project allows you to customize a digital journey of your relationship, culminating in a playful proposal.

## ✨ Features

*   **Interactive Storytelling**: Guides your partner through a romantic narrative.
*   **Customizable**: Sender can input names, dates, and media via a built-in setup form.
*   **Playful "No" Button**: The "No" button playfully evades clicks, ensuring a "Yes"!
*   **Relationship Timer**: Shows exactly how long you've been together.
*   **Confetti Celebration**: A joyous animation upon acceptance.
*   **Static & Serverless**: Runs entirely in the browser; no backend required. Custom data is encoded into the URL.
*   **Responsive Design**: Works beautifully on mobile and desktop.

## 🚀 How to Use

### For the Sender (You)

1.  **Open the Website**: Host the files or open `index.html` locally.
2.  **Fill out the Setup Form**:
    *   Enter your name and your partner's name.
    *   Select the date your relationship started.
    *   (Optional) Add a direct link to a photo or video memory (must end in .jpg, .png, or .mp4).
3.  **Generate Link**: Click "Create Link".
4.  **Share**: Copy the generated link and send it to your partner.

### For the Recipient

1.  They click the link you sent.
2.  They experience a personalized romantic journey with your names and photos.
3.  They answer the big question!

## 🛠️ Installation & Deployment

Since this is a static site, deployment is incredibly simple.

### Option 1: GitHub Pages (Recommended)

1.  Upload these files to a new GitHub repository.
2.  Go to **Settings** > **Pages**.
3.  Select the `main` branch as the source and save.
4.  Your site will be live at `https://yourusername.github.io/repository-name/`.

### Option 2: Netlify / Vercel

1.  Drag and drop the project folder into the Netlify or Vercel dashboard.
2.  It will deploy instantly.

### Option 3: Local Use

1.  Download the code.
2.  Open `index.html` in any web browser.

## ⚙️ Advanced Customization

If you want to change the hardcoded text structure or add more story slides, edit `config.js`:

```javascript
const config = {
    // ...
    pages: [
        {
            type: "story",
            image: "URL_TO_IMAGE",
            text: "Custom Text Here",
            subtext: "Custom Subtext Here"
        },
        // Add more objects here...
    ]
};
```

## 📝 License

Free to use for all lovebirds. Happy Valentine's Day! 🌹