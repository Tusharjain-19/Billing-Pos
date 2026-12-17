# Billing Pro POS website redesign

## Objectives and implementation order
1. Keep the cashier application separate. Preserve public hash links and history, including demo-video, simulator, hardware and specs. Share navigation, active state, download action and footer across routes.
2. Build the home page around the result of using the software, a printed bill. Limit the first decision to downloading or watching the demo. Follow with four essential capabilities and a hands-on sample sale.
3. Move technical details to dedicated views. Use the real local video and screenshots. Keep sample transactions in memory and label them as simulations.
4. Package both installers and the standalone error page. Check each hash, media path, platform file, keyboard action and narrow layout against a production build.

## Visual system
Use warm ivory paper, near-black ink, deep evergreen actions and muted sage surfaces. Match the receipt silhouette in the brand mark. Native Arial/Helvetica headings with close tracking, readable 16–19px body copy, fixed-width digits on printed tickets. Simple stroke icons and short sentence-case labels. No emoji, decorative gradients or third-party font requests.
Center content in 1200px. Pair a two-line headline with a printer cutout against a dotted sage circle and small transaction labels. Separate benefits with hairlines. Reserve shadows for raised paper and physical objects. Collapse navigation and stack columns on small screens. Keep focus rings visible. Use short entrance, receipt feed and hover transitions with a reduced-motion override.

## Page specifications
- Home — brand, current page indication, primary download and secondary video, benefit strip and interactive cart with quantity, taxes and settlement.
- Demo — native video controls, preview image and a path to try a sale.
- Features — six selectable workflow screenshots with descriptions and full-size access.
- Print test — editable sample order, instant totals, paper sizing, animated feed and printable receipt. Keep navigation out of print output.
- Downloads — separate Windows and Android packages with size, setup steps, hardware guidance and print test.
- FAQ — collapsible answers on cost, offline use, UPI, printing, setup and backups.
- Contact — direct email, developer contact and source links with details to include for troubleshooting.
- Missing routes — short recovery message with a home link, also available without React.
