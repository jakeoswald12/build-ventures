# BUILD Ventures

build-ventures.com: the public site for BUILD Ventures, a venture studio where proven Christian founders and brilliant students build great companies together.

Next.js 16 (App Router), deployed on Vercel. `npm run dev`, `npm run build`.

## Pages
- `/` the BUILD deck without investor numbers or direct phone numbers
- `/builder-scholars` the Builder Scholars program (moved from austinchristianuniversity.org/builderscholars)
- `/pitch` the National High School Pitch Competition (title sponsor); the competition itself lives on the ACU site
- `/portfolio`, `/team` slides from the deck
- `/contact` contact / partner form
- `/partners` the full founding-partner brief, with numbers. Unlisted: noindex, kept out of the nav and sitemap.

## Notes
- The deck (`components/build-ventures`) and its data (`lib/data`) come from the ACU website's /build-ventures page. `BuildVentures` takes `hide={[...]}` to leave slides out.
- Forms on /builder-scholars and /contact are wireframes: they send nothing until they are connected to Cortex.
- Display type is Zuume Edge from Adobe Fonts kit `axv1uuz`. The kit must list build-ventures.com as an allowed domain, or headlines fall back to Arial Narrow.
- The header wordmark (`public/brand/wordmark.png`) is a mask: the page behind it shows through, inverted and in grayscale.
