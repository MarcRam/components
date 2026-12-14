# Attribute Lab

[Open Attribute Lab](https://marcram.github.io/components/) · [Compare browser and Electron support](BROWSER-SUPPORT.md)

Test 16 HTML features in a browser or an Electron renderer. Each example includes code and two support tables. The tables give the browser version and release year for desktop and mobile devices.

## Use an example

1. Select an example from the list.
2. Follow the instructions above the example.
3. Select **Copy code** to copy the complete example.

The **Glossary** shows a term for the current example. On a narrow screen, select **Glossary** to open the panel. Enter a term or an attribute name in the search field. Select the link below a definition to open its example.

## Change the position of a panel

Try the [Gros Piton popover](https://marcram.github.io/components/#popover), the [Tube ticket](https://marcram.github.io/components/#dialog) or the [Heathrow preview](https://marcram.github.io/components/#interestfor).

1. Select **Default**.
2. Open the panel to see where the browser puts it.
3. Close the panel.
4. Select **Styled**.
5. Open the panel again to see how the CSS changes its position.

Select **Copy CSS** to copy only the style rules. Keep the element IDs from the example. The CSS uses these IDs to select the elements.

## Test an example in Electron

We tested [examples 11 to 16](https://marcram.github.io/components/#details) in a sandboxed [Electron 45.7.0](https://releases.electronjs.org/release/v45.7.0) renderer on macOS. This release uses Chromium 156. The six examples use only HTML and CSS. We tested the accordion, dialog, line selector, passenger name, preview and image size.

Use [Electron releases](https://releases.electronjs.org/) to find the Chromium version in your application. Compare that version with the Chrome column. The Electron column gives an estimate. Test each feature in your application before you remove a fallback.

The page supplies the navigation, copy and reset controls. The example code excludes these controls. If your application blocks inline scripts or styles, move the code to your renderer files. Keep your content security policy in effect.

## Open the page offline

Open [docs/index.html](docs/index.html) in a browser. The page contains all the code and images. The index file in the repository root redirects to the same page. It keeps the link to the selected example.

## Write instructions and comments

Use [ASD-STE100](https://www.asd-ste100.org/) as a guide. Start each instruction with a command. Give one instruction per sentence. Use the same term in the example, instructions and glossary. Use the exact text of a control when you refer to it.

This project uses conventions from the [Airbnb JavaScript style guide](https://github.com/airbnb/javascript). Use descriptive names and two spaces for each level of indentation. Use single quotes in JavaScript and double quotes in HTML. Use semicolons in JavaScript. Put braces around each control block. Prettier uses a target line length of 100 characters. Long data URLs can exceed this limit.

Put each comment above the code that it explains. Use a complete sentence to explain a browser limitation or a design choice. Use `//` in JavaScript, `/* … */` in CSS and `<!-- … -->` in HTML.

## Edit an example

Edit the `.sample` element in the applicable section of [docs/index.html](docs/index.html). The formatter generates the highlighted code from this element. The `data-term` attribute on each section gives the ID of its glossary entry.

Use Node.js 22.13 or later. Run these commands from the repository root.

```sh
npm ci
npm run format
npm run check
```

The check reports formatting errors and differences between the displayed code and the live examples.

## Publish on GitHub Pages

1. Push the public files to the `main` branch. Keep the local research folder out of Git.
2. Open **Settings → Pages**.
3. Select **Deploy from a branch**.
4. Select **main** and **/docs**.
5. Select **Save**.
6. When deployment is complete, select **Visit site**.

GitHub Pages publishes changes to `docs/index.html` on `main`. Keep `docs/.nojekyll` in place. GitHub serves the HTML directly.

[GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
