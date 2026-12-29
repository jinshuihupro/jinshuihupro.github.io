# Goldmere page localization

Load locale.js before the page renderer and call GoldmereLocale.mount with a native select, the page's supported keys, and a render callback. Use lowercase keys in links. Use data-localize on same-origin links between enabled pages. Keep the English content in HTML for offline or script-free reading. Do not pass language parameters to external stores or to product pages that have not opted in.

Resolution order is explicit lang, legacy language hash, browser preferences in order, then English. A manual choice updates the current link without dropping campaign parameters. Only opted-in links carry that choice forward. No cookies or tracking.

The shared language selector covers the Goldmere landing page and the product, help, privacy and terms pages for One Day Closer and PicTailor. PicTailor guides use separate English, Simplified Chinese and Italian URLs. Spanish covers both storefronts. Portuguese uses Brazilian copy. Test all 10 languages at mobile and desktop widths, including language changes, navigation, title and description, legacy links, unknown codes and both color schemes. Run node --test tests/locale.test.js for routing tests.
