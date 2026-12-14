# Browser and Electron support for 16 HTML examples

[Open Attribute Lab](https://marcram.github.io/components/) · [Jump to new examples](https://marcram.github.io/components/#details) · [Mobile support](#mobile)

Select a feature to open its live example. The bold number gives the first version with continuous support by default. The year below the number gives the release year. **—** indicates that no stable version or release year is available. **†** indicates partial support. Lazy loading and dialog controls each have two rows. The browser can support one part of the feature before it supports the other.

We tested examples 11 to 16 with only HTML and CSS. We used a sandboxed [Electron 45.7.0](https://releases.electronjs.org/release/v45.7.0) renderer on macOS.

The tables give versions for the listed HTML features. The CSS in an example can have different requirements. For example, the browser can support popovers before it supports [CSS anchor positioning](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position-area). In examples 1, 12 and 15, select **Default** to see the browser position. Select **Styled** to apply the example CSS.

## Desktop

| Feature | Chrome | Electron¹ | Edge | Firefox | Safari | Opera |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| [`popover` + `popovertarget`](https://marcram.github.io/components/#popover) | **114** | **25** | **114** | **125** | **17** | **100** |
| *Release year* | 2023 | 2023 | 2023 | 2024 | 2023 | 2023 |
| [`inert`](https://marcram.github.io/components/#inert) | **102** | **19** | **102** | **112** | **15.5** | **88** |
| *Release year* | 2022 | 2022 | 2022 | 2023 | 2022 | 2022 |
| [`hidden="until-found"`](https://marcram.github.io/components/#hidden) | **102** | **19** | **102** | **148** | **26.2†** | **88** |
| *Release year* | 2022 | 2022 | 2022 | 2026 | 2025 | 2022 |
| [`list` with `<datalist>`](https://marcram.github.io/components/#list) | **20** | **≤1.0** | **12** | **4** | **12.1** | **15** |
| *Release year* | 2012 | 2016 | 2015 | 2011 | 2019 | 2013 |
| [`loading="lazy"` on `<img>`](https://marcram.github.io/components/#lazy) | **77** | **7** | **79** | **75** | **15.4** | **64** |
| *Release year* | 2019 | 2019 | 2020 | 2020 | 2022 | 2019 |
| [`loading="lazy"` on `<iframe>`](https://marcram.github.io/components/#lazy) | **77** | **7** | **79** | **121** | **16.4** | **64** |
| *Release year* | 2019 | 2019 | 2020 | 2023 | 2023 | 2019 |
| [`inputmode`](https://marcram.github.io/components/#inputmode) | **66** | **3** | **79** | **95** | **12.1** | **53** |
| *Release year* | 2018 | 2018 | 2020 | 2021 | 2019 | 2018 |
| [`enterkeyhint`](https://marcram.github.io/components/#enterkeyhint) | **77** | **7** | **79** | **94** | **13.1** | **66** |
| *Release year* | 2019 | 2019 | 2020 | 2021 | 2020 | 2020 |
| [`contenteditable="plaintext-only"`](https://marcram.github.io/components/#contenteditable) | **51** | **1.2** | **12** | **136** | **5** | **38** |
| *Release year* | 2016 | 2016 | 2015 | 2025 | 2010 | 2016 |
| [`capture` on a file input](https://marcram.github.io/components/#capture) | — | — | — | — | — | — |
| [`download` on `<a>`](https://marcram.github.io/components/#download) | **14** | **≤1.0** | **18** | **20** | **10.1** | **15** |
| *Release year* | 2011 | 2016 | 2018 | 2013 | 2017 | 2013 |
| [`<details name>` + `<summary>`](https://marcram.github.io/components/#details) | **120** | **28** | **120** | **130** | **17.2** | **106** |
| *Release year* | 2023 | 2023 | 2023 | 2024 | 2023 | 2023 |
| [`<dialog>` with `commandfor`](https://marcram.github.io/components/#dialog) | **135** | **36** | **135** | **144** | **26.2** | **120** |
| *Release year* | 2025 | 2025 | 2025 | 2025 | 2025 | 2025 |
| [`<dialog closedby="any">`](https://marcram.github.io/components/#dialog) | **134** | **35** | **134** | **141** | **27.3 beta** | **119** |
| *Release year* | 2025 | 2025 | 2025 | 2025 | — | 2025 |
| [`<selectedcontent>`](https://marcram.github.io/components/#selectedcontent) | **135** | **36** | **135** | — | **27** | **120** |
| *Release year* | 2025 | 2025 | 2025 | — | 2026 | 2025 |
| [`<template shadowrootmode>` + `<slot>`](https://marcram.github.io/components/#template) | **111** | **24** | **111** | **123** | **16.4** | **97** |
| *Release year* | 2023 | 2023 | 2023 | 2024 | 2023 | 2023 |
| [`interestfor`](https://marcram.github.io/components/#interestfor) | **142** | **39** | **142** | — | — | **126** |
| *Release year* | 2025 | 2025 | 2025 | — | — | 2026 |
| [`<picture>` + `<source>`](https://marcram.github.io/components/#picture) | **38** | **≤1.0** | **13** | **38** | **9.1** | **25** |
| *Release year* | 2014 | 2016 | 2015 | 2015 | 2016 | 2014 |

¹ **Electron versions are estimates.** The comparison starts at Electron 1.0. Each entry gives the first [stable Electron release](https://releases.electronjs.org/) with a Chromium version equal to or higher than the Chrome version. The symbol ≤1.0 includes earlier versions. The year is the Electron release year.

Check [process.versions.chrome](https://www.electronjs.org/docs/latest/api/process#processversionschrome-readonly) in the main process. Test the feature in the renderer of your application. The hardware, operating system and application settings can change the result.

## Mobile

| Feature | Chrome (Android) | Firefox (Android) | Safari (iOS) | Samsung Internet |
| :--- | :---: | :---: | :---: | :---: |
| [`popover` + `popovertarget`](https://marcram.github.io/components/#popover) | **114** | **125** | **17** | **23.0** |
| *Release year* | 2023 | 2024 | 2023 | 2023 |
| [`inert`](https://marcram.github.io/components/#inert) | **102** | **112** | **15.5** | **19.0** |
| *Release year* | 2022 | 2023 | 2022 | 2022 |
| [`hidden="until-found"`](https://marcram.github.io/components/#hidden) | **102** | **148** | **26.2†** | **19.0** |
| *Release year* | 2022 | 2026 | 2025 | 2022 |
| [`list` with `<datalist>`](https://marcram.github.io/components/#list) | **33** | **4** | **12.2** | **2.0** |
| *Release year* | 2014 | 2011 | 2019 | 2014 |
| [`loading="lazy"` on `<img>`](https://marcram.github.io/components/#lazy) | **77** | **79** | **15.4** | **12.0** |
| *Release year* | 2019 | 2020 | 2022 | 2020 |
| [`loading="lazy"` on `<iframe>`](https://marcram.github.io/components/#lazy) | **77** | **121** | **16.4** | **12.0** |
| *Release year* | 2019 | 2023 | 2023 | 2020 |
| [`inputmode`](https://marcram.github.io/components/#inputmode) | **66** | **79** | **12.2** | **9.0** |
| *Release year* | 2018 | 2020 | 2019 | 2018 |
| [`enterkeyhint`](https://marcram.github.io/components/#enterkeyhint) | **77** | **94** | **13.4** | **12.0** |
| *Release year* | 2019 | 2021 | 2020 | 2020 |
| [`contenteditable="plaintext-only"`](https://marcram.github.io/components/#contenteditable) | **51** | **136** | **4.2** | **5.0** |
| *Release year* | 2016 | 2025 | 2010 | 2016 |
| [`capture` on a file input](https://marcram.github.io/components/#capture) | **25** | **79** | **10** | **1.5** |
| *Release year* | 2013 | 2020 | 2016 | 2013 |
| [`download` on `<a>`](https://marcram.github.io/components/#download) | **18** | **20** | **13** | **1.0** |
| *Release year* | 2012 | 2013 | 2019 | 2013 |
| [`<details name>` + `<summary>`](https://marcram.github.io/components/#details) | **120** | **130** | **17.2** | **25.0** |
| *Release year* | 2023 | 2024 | 2023 | 2024 |
| [`<dialog>` with `commandfor`](https://marcram.github.io/components/#dialog) | **135** | **144** | **26.2** | **29.0** |
| *Release year* | 2025 | 2025 | 2025 | 2025 |
| [`<dialog closedby="any">`](https://marcram.github.io/components/#dialog) | **134** | **141** | **27.3 beta** | **29.0** |
| *Release year* | 2025 | 2025 | — | 2025 |
| [`<selectedcontent>`](https://marcram.github.io/components/#selectedcontent) | **135** | — | **27** | **29.0** |
| *Release year* | 2025 | — | 2026 | 2025 |
| [`<template shadowrootmode>` + `<slot>`](https://marcram.github.io/components/#template) | **111** | **123** | **16.4** | **22.0** |
| *Release year* | 2023 | 2024 | 2023 | 2023 |
| [`interestfor`](https://marcram.github.io/components/#interestfor) | **142** | — | — | **30.0** |
| *Release year* | 2025 | — | — | 2026 |
| [`<picture>` + `<source>`](https://marcram.github.io/components/#picture) | **38** | **38** | **9.3** | **3.0** |
| *Release year* | 2014 | 2015 | 2016 | 2015 |

## Where behavior varies

- **Accordions.** The version is for the shared `name` that keeps only one panel open.
- **Modal dialogs.** The button row covers `command="show-modal"` and `commandfor`. Backdrop dismissal uses `closedby="any"` independently. Safari 27.3 was in beta in this snapshot.
- **Custom selects and hover previews.** Keep ordinary option text and a clickable popover as fallbacks when `selectedcontent` or `interestfor` is missing.
- **Electron.** The file picker remains available without mobile camera capture. Keyboard hints have no visible effect on most physical keyboards. Apps can handle [downloads](https://www.electronjs.org/docs/latest/api/download-item) themselves.
- **Find in page.** Firefox 139–147 had partial support for [`hidden="until-found"`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/hidden). Firefox 148 fixed scrolling to matches. Safari 26.2 and later can reveal the content but may [fail to scroll to the match](https://bugs.webkit.org/show_bug.cgi?id=304174).
- **Suggestions.** The [`list`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/datalist) row covers text inputs like the example. It requires support for both the input attribute and the suggestion list. Other input types can differ.
- **Keyboards.** [`inputmode`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inputmode) and [`enterkeyhint`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/enterkeyhint) affect virtual keyboards. A physical keyboard may show no change. Desktop Firefox supported `inputmode` in versions 17–22 and restored it in 95.
- **Camera and microphone.** [`capture`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/capture) depends on the device and operating system. Desktop browsers typically show a file picker. Mobile support does not guarantee a specific camera or recorder will open.
- **Downloads.** Use a same-origin file for the [`download`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a#download) example. Edge 13–17 ignored the suggested filename. Firefox for Android honors it only for `blob:` and `data:` URLs.

## Data sources

The tables use [MDN Browser Compatibility Data 8.1.13](https://github.com/mdn/browser-compat-data/releases/tag/v8.1.13) from December 10, 2026. The records for [global attributes](https://github.com/mdn/browser-compat-data/blob/v8.1.13/html/global_attributes.json) and [individual elements](https://github.com/mdn/browser-compat-data/tree/v8.1.13/html/elements) give the version numbers. [MDN browser release dates](https://github.com/mdn/browser-compat-data/tree/v8.1.13/browsers) give the years. If a row requires two features, the table gives the later version.

## Further reading on Medium

- **Grouped accordions** · [Evelyn Taylor on Medium](https://medium.com/illumination/do-you-create-accordions-without-javascript-heres-how-with-just-html-225dc2cc0fd3) · [MDN reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details)
- **Modal commands and backdrop dismissal** · [Neo Tang on Medium](https://medium.com/@tangweikun123/stop-wiring-a-click-listener-just-to-open-a-dialog-use-command-and-commandfor-6c1e2a170e64) · [Aleksei Aleinikov on Medium](https://medium.com/code-your-own-path/what-toggleevent-source-and-dialog-closedby-actually-fix-70d31fde9734) · [MDN reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog)
- **Custom selects** · [Arnold Gunter on Medium](https://medium.com/@arnoldgunter/how-the-new-selectedcontent-html-element-changes-selects-forever-1824abf7b418) · [MDN reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/selectedcontent)
- **Declarative shadow DOM** · [Danny Holloran on Medium](https://medium.com/@grimicorn/declarative-shadow-dom-web-components-that-render-before-your-javascript-does-e97b375e5410) · [MDN reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/template)
- **Hover and focus previews** · [Neo Tang on Medium](https://medium.com/@tangweikun123/stop-wiring-mouseenter-just-to-show-a-tooltip-use-interestfor-25a484fefe3d) · [MDN reference](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API/Using_interest_invokers)
- **Responsive images** · [Jorge Barco on Medium](https://medium.com/expedia-group-tech/images-on-web-part-2-implementing-responsive-images-ca1d30f533f8) · [MDN reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/picture)
