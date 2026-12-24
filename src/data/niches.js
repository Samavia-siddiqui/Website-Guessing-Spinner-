export const BUILD_MODES = {
  CATALOG: 'Simple 1-Tap Catalog',
  ANIMATED: '3D / Scroll-Animated',
};

export const NICHES = [
  {
    id: 'home-bakeries',
    label: 'Home Bakeries',
    catalogIdea: '1-tap cake & pastry menu with custom flavor/weight picker and instant WhatsApp order.',
    animatedIdea: '3D floating macaron & cake layers with scroll-triggered frosting reveal and order drawer.',
    catalogBullets: {
      hero: 'Warm artisan bakery hero with today’s fresh batch badge & 1-tap menu jump.',
      core: 'Filterable cake, cupcake & brownie catalog with size/flavor selector.',
      cta: 'Direct WhatsApp custom cake order with pre-filled date & flavor note.',
    },
    animatedBullets: {
      hero: '3D depth-layered signature cake showcase with golden crumb parallax.',
      core: 'Scroll-animated tasting story & interactive flavor-tier reveal cards.',
      cta: 'Floating golden "Book Custom Cake" WhatsApp & slot reservation drawer.',
    },
  },
  {
    id: 'clothing-boutiques',
    label: 'Clothing Boutiques',
    catalogIdea: 'Lookbook grid with instant size/color chips and 1-tap WhatsApp bag checkout.',
    animatedIdea: 'Editorial scroll-choreographed runway lookbook with 3D fabric-card tilt.',
    catalogBullets: {
      hero: 'Editorial seasonal drop banner with New Arrivals 1-tap filter.',
      core: 'Clean outfit cards with S/M/L size pills, fabric notes & quick-view.',
      cta: '1-tap WhatsApp order summary with selected piece, size & city.',
    },
    animatedBullets: {
      hero: 'Full-bleed atelier hero with kinetic typography & depth-layered model frame.',
      core: 'Scroll-pinned lookbook chapters with 3D tilt & silk sheen hover.',
      cta: 'Slide-over styling concierge & instant WhatsApp fitting/order link.',
    },
  },
  {
    id: 'perfume-brands',
    label: 'Perfume Brands',
    catalogIdea: 'Scent-note filter (Oud, Floral, Citrus) with 1-tap bottle size & WhatsApp order.',
    animatedIdea: '3D glass flacon showcase with scroll-driven top/heart/base note breakdown.',
    catalogBullets: {
      hero: 'Moody luxury bottle spotlight with signature scent family tags.',
      core: '1-tap concentration & ml selector (30ml / 50ml / 100ml) with note chips.',
      cta: 'Instant WhatsApp sample-set & full-bottle order checkout.',
    },
    animatedBullets: {
      hero: '3D rotating amber glass bottle with glowing golden mist particles.',
      core: 'Scroll-animated scent pyramid (Top → Heart → Base notes) reveal.',
      cta: 'Interactive "Find Your Signature Scent" quiz leading to WhatsApp.',
    },
  },
  {
    id: 'flower-shops',
    label: 'Flower Shops',
    catalogIdea: 'Occasion-based bouquet catalog with same-day delivery badge & 1-tap WhatsApp.',
    animatedIdea: 'Blooming scroll-animated petal gallery with 3D bouquet card depth.',
    catalogBullets: {
      hero: 'Freshly cut bouquet hero with Same-Day Delivery city ribbon.',
      core: '1-tap occasion tabs (Birthday, Anniversary, Sympathy) & wrap styles.',
      cta: 'WhatsApp bouquet builder with ribbon message & delivery time slot.',
    },
    animatedBullets: {
      hero: 'Botanical editorial hero with floating petals & soft sunlit depth.',
      core: 'Scroll-unfolding stem-by-stem bouquet story & seasonal bloom slider.',
      cta: 'Express WhatsApp gift-note & custom arrangement concierge.',
    },
  },
  {
    id: 'cafes-dessert-bars',
    label: 'Cafés & Dessert Bars',
    catalogIdea: 'Digital QR-ready menu with iced/hot toggles, add-ons & 1-tap table/pickup order.',
    animatedIdea: 'Scroll-animated espresso pour & 3D layered tiramisu menu experience.',
    catalogBullets: {
      hero: 'Cozy espresso-bar hero with "Open Now" & Signature Drinks shortcut.',
      core: '1-tap category tabs (Coffee, Matcha, Waffles, Gelato) with milk/sugar tags.',
      cta: 'Instant WhatsApp pickup order or table reservation in 2 taps.',
    },
    animatedBullets: {
      hero: '3D steam & roasted bean parallax hero with warm café ambient glow.',
      core: 'Scroll-triggered menu chapters with interactive pastry & brew cards.',
      cta: 'Live table booking & pre-order pickup bar via WhatsApp.',
    },
  },
  {
    id: 'skincare-cosmetics',
    label: 'Skincare & Cosmetics',
    catalogIdea: 'Skin-concern filter (Glow, Acne, Hydration) with 1-tap routine bundle order.',
    animatedIdea: '3D serum dropper & glass-skin scroll reveal with ingredient hotspots.',
    catalogBullets: {
      hero: 'Clean clinical-glow hero highlighting Dermatologist-Tested hero serum.',
      core: '1-tap skin-type filter & AM/PM routine step cards with key actives.',
      cta: 'WhatsApp skin-consultation & 1-tap routine bundle checkout.',
    },
    animatedBullets: {
      hero: '3D luminous serum bottle with floating botanical water-droplet depth.',
      core: 'Scroll-animated Before/After texture & active-ingredient breakdown.',
      cta: 'Interactive 3-question skin matcher with WhatsApp bundle link.',
    },
  },
  {
    id: 'jewelry-stores',
    label: 'Jewelry Stores',
    catalogIdea: 'Minimalist ring/necklace catalog with metal-tone pills & 1-tap WhatsApp inquiry.',
    animatedIdea: '3D light-catching gold & gemstone showcase with macro scroll zoom.',
    catalogBullets: {
      hero: 'Velvet-lit fine jewelry hero with handcrafted heirloom badge.',
      core: '1-tap category & metal filter (18k Gold, Rose, Silver) with carat info.',
      cta: 'Private WhatsApp viewing / custom engraving & order button.',
    },
    animatedBullets: {
      hero: '3D specular-glint pendant showcase with luxury serif typography.',
      core: 'Macro scroll-zoom craftsmanship story & gemstone facet cards.',
      cta: 'VIP WhatsApp concierge for bespoke sizing & gift packaging.',
    },
  },
  {
    id: 'gyms-pilates',
    label: 'Gyms & Pilates',
    catalogIdea: 'Class timetable & membership pass cards with 1-tap trial booking on WhatsApp.',
    animatedIdea: 'Kinetic scroll-driven studio tour with 3D reformer/workout pass cards.',
    catalogBullets: {
      hero: 'High-energy studio hero with "Book Free Trial Class" primary pill.',
      core: '1-tap weekly class schedule (Reformer, HIIT, Strength) & trainer tags.',
      cta: 'Instant WhatsApp trial-slot lock & monthly pass signup.',
    },
    animatedBullets: {
      hero: 'Kinetic motion-blur hero with bold Syne display stats & studio pulse.',
      core: 'Scroll-animated movement zones & 3D tilted membership tier cards.',
      cta: '1-click trial pass generator routed straight to studio WhatsApp.',
    },
  },
  {
    id: 'clinics-dentists',
    label: 'Clinics & Dentists',
    catalogIdea: 'Treatment cards, doctor profiles & 1-tap WhatsApp appointment slot booking.',
    animatedIdea: 'Calm 3D smile-care journey with scroll-guided procedure transparency.',
    catalogBullets: {
      hero: 'Trust-first clinic hero with verified specialists & emergency hours.',
      core: '1-tap treatment directory (Aligners, Whitening, Checkups) with duration.',
      cta: 'Direct WhatsApp appointment request with preferred day & doctor.',
    },
    animatedBullets: {
      hero: '3D clean architectural clinic showcase with soothing ambient depth.',
      core: 'Scroll-guided 3-step patient journey & interactive smile-care cards.',
      cta: 'Sticky appointment bar connecting directly to clinic reception WhatsApp.',
    },
  },
  {
    id: 'real-estate',
    label: 'Real Estate',
    catalogIdea: 'Property listing grid with beds/area/budget filters & 1-tap viewing request.',
    animatedIdea: '3D architectural showcase with scroll-driven floorplan & neighborhood tour.',
    catalogBullets: {
      hero: 'Signature luxury residence hero with location & price-range quick filter.',
      core: '1-tap Buy/Rent cards with sq.ft, bedrooms & amenity icons.',
      cta: 'Instant WhatsApp private tour scheduling & brochure download.',
    },
    animatedBullets: {
      hero: 'Cinematic 3D architectural parallax hero with golden-hour lighting.',
      core: 'Scroll-revealed floorplan highlights, ROI stats & neighborhood pins.',
      cta: 'VIP WhatsApp agent callback & interactive tour-date picker.',
    },
  },
  {
    id: 'schools-academies',
    label: 'Schools & Academies',
    catalogIdea: 'Programs & admissions fee-guide with 1-tap campus tour / enrollment WhatsApp.',
    animatedIdea: 'Scroll-animated campus story with 3D milestone cards & student showcase.',
    catalogBullets: {
      hero: 'Inspiring admissions-open hero with grade-level quick jump.',
      core: '1-tap curriculum tabs (STEM, Arts, O/A-Levels) & faculty highlights.',
      cta: 'Direct WhatsApp admissions inquiry & prospectus request.',
    },
    animatedBullets: {
      hero: '3D layered campus & achievement showcase with modern academic crest.',
      core: 'Scroll-triggered learning timeline & interactive lab/club cards.',
      cta: 'Instant WhatsApp parent tour booking & scholarship info drawer.',
    },
  },
  {
    id: 'handcrafted-decor',
    label: 'Handcrafted Decor',
    catalogIdea: 'Artisan ceramic & wood catalog with room-style tags & 1-tap WhatsApp order.',
    animatedIdea: '3D tactile pottery & texture showcase with scroll-driven artisan story.',
    catalogBullets: {
      hero: 'Warm sunlit living-room hero showcasing limited-batch artisan pieces.',
      core: '1-tap room & material filter (Clay, Brass, Walnut) with dimensions.',
      cta: '1-tap WhatsApp order with fragile-safe delivery & gift wrap option.',
    },
    animatedBullets: {
      hero: '3D rotating hand-thrown vase hero with warm terracotta shadows.',
      core: 'Scroll-animated studio-to-home craft story & tactile zoom cards.',
      cta: 'Custom commission & bulk-decor WhatsApp inquiry button.',
    },
  },
  {
    id: 'scented-candles',
    label: 'Scented Candles',
    catalogIdea: 'Mood-based candle grid (Cozy, Fresh, Spiced) with burn-time & 1-tap order.',
    animatedIdea: '3D flickering amber-jar glow with scroll-triggered fragrance mood shift.',
    catalogBullets: {
      hero: 'Candlelit evening hero featuring Soy-Wax Signature Collection.',
      core: '1-tap mood pills, burn-hour badges & wick-care quick guide.',
      cta: 'Instant WhatsApp gift-box builder & custom wedding favor inquiry.',
    },
    animatedBullets: {
      hero: '3D warm-glowing glass candle jar with drifting ember particles.',
      core: 'Scroll-reactive background mood shift per scent (Vanilla, Cedar, Rose).',
      cta: 'Interactive scent-pairing drawer with 1-tap WhatsApp checkout.',
    },
  },
  {
    id: 'artificial-flowers',
    label: 'Artificial Flowers',
    catalogIdea: 'Everlasting stem & centerpiece catalog with vase-pairing & 1-tap WhatsApp.',
    animatedIdea: '3D silk-petal arrangement preview with scroll-animated room styling.',
    catalogBullets: {
      hero: 'Zero-maintenance luxury floral hero for homes, offices & events.',
      core: '1-tap stem/arrangement filter with height & ceramic vase combos.',
      cta: 'WhatsApp custom centerpiece quote with room photo upload prompt.',
    },
    animatedBullets: {
      hero: '3D silk-textured floral centerpiece with soft studio spotlight.',
      core: 'Scroll-animated living room vs. office table styling switcher.',
      cta: 'Instant WhatsApp event/home styling & bundle order button.',
    },
  },
  {
    id: 'resin-art',
    label: 'Resin Art',
    catalogIdea: 'Ocean-wave tray, coaster & clock catalog with custom-color 1-tap WhatsApp.',
    animatedIdea: '3D glossy epoxy depth showcase with scroll-driven pigment swirl.',
    catalogBullets: {
      hero: 'High-gloss ocean & geode resin hero with "Made to Order" badge.',
      core: '1-tap piece selector (Wall Clock, Coaster Set, Tray) & gold-leaf options.',
      cta: 'Custom color-palette WhatsApp order with name/date personalization.',
    },
    animatedBullets: {
      hero: '3D glossy resin geode with specular light-sweep & metallic gold veins.',
      core: 'Scroll-animated pigment pour layers & interactive color-swirl cards.',
      cta: 'Bespoke resin commission configurator routed to WhatsApp.',
    },
  },
  {
    id: 'crochet-work',
    label: 'Crochet Work',
    catalogIdea: 'Handmade plushies, totes & cardigans catalog with yarn-color 1-tap order.',
    animatedIdea: '3D cozy yarn-stitch showcase with scroll-animated pattern & craft story.',
    catalogBullets: {
      hero: 'Cozy handmade-with-love hero featuring bestselling tote & amigurumi.',
      core: '1-tap category pills (Bags, Plushies, Wearables) & yarn palette chips.',
      cta: 'Direct WhatsApp custom crochet order with color & size notes.',
    },
    animatedBullets: {
      hero: '3D soft-lit yarn & crochet bouquet showcase with warm tactile depth.',
      core: 'Scroll-animated stitch-by-stitch craft story & interactive gift cards.',
      cta: 'Custom yarn-palette picker & instant WhatsApp commission button.',
    },
  },
];
