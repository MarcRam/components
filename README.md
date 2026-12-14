# Attribute Lab

[Open Attribute Lab](https://marcram.github.io/components/)

Try 16 HTML features in a browser or an Electron renderer. Each example includes copyable HTML and desktop and mobile browser support tables.

[Compare browser and Electron support](BROWSER-SUPPORT.md) · [Explore the six new examples](https://marcram.github.io/components/#details)

## Using the examples in Electron

Examples 11–16 ran in a sandboxed [Electron 45.7.0](https://releases.electronjs.org/release/v45.7.0) renderer (Chromium 156) on macOS using only their HTML and CSS. The checks covered exclusive panels, modal commands, selected option rendering, named slots, hover previews and image changes on resize.

Compare the bundled Chromium version with the Chrome column using [Electron releases](https://releases.electronjs.org/). The Electron column estimates historical availability. Test interactions in your target renderer before removing a fallback.

The demo page adds navigation, copy and reset controls. Copy only the example markup you need. If your app restricts inline scripts or styles, move any handlers and styles into your existing renderer files. Keep your app’s content security policy intact.

## Open locally

Open [docs/index.html](docs/index.html) in a browser. The page is self-contained and works offline. The root index forwards to the same file and preserves links to individual examples.

## Publish on GitHub Pages

1. Push the site to the repository’s `main` branch. Keep the local research folder out of Git.
2. In **Settings → Pages**, choose **Deploy from a branch**.
3. Select **main** and **/docs**, then **Save**.
4. When deployment finishes, follow **Visit site** in Pages settings.

Edit `docs/index.html` to update the page. GitHub Pages publishes changes pushed to `main`. Keep `docs/.nojekyll` in place so GitHub serves the HTML directly. No build or package installation is required.

[GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
