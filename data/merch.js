// Bed-Stuy Sluggers Merchandise Catalog & Store Config (Demo)
// Edit prices, statuses, visibility, or checkoutMode here — no HTML changes needed.
window.BSS_MERCH = {
  config: {
    storeTitle: 'The Sluggers Clubhouse Shop',
    eyebrow: 'BED STUY SLUGGERS / MERCHANDISE',
    subtitle: 'Official Brooklyn youth baseball apparel, game-day essentials, and limited community editions. Every purchase supports player scholarships and Herbert Von King Park equipment.',
    demoMode: true,
    showDemoPriceTag: true, // Displays "Est." next to demo prices; set false once final pricing is locked
    checkoutMode: 'demo', // 'demo' | 'woocommerce' | 'external' | 'inquiry'
    checkoutUrl: 'https://www.bedstuysluggers.org/shop/',
    inquiryEmail: 'admin@bedstuysluggers.org',
    currency: 'USD',
    scholarshipAddon: {
      enabled: true,
      amount: 10,
      defaultChecked: false
    },
    preorder: {
      enabled: true,
      label: 'Pre-Order Drop Model',
      note: 'Demo Preview: New collections are planned for a 2–3 week pre-order window with direct-to-home fulfillment (3–4 week production, zero excess inventory).'
    }
  },

  collections: [
    {
      id: 'headwear',
      name: 'Headwear',
      kind: 'COLLECTION',
      tagline: 'Fitted caps, knit beanies, washed dad hats, and adult & youth snapbacks.',
      heroImage: 'assets/merch/fitted-cap-navy-script-front.webp',
      order: 1,
      visible: true,
      sections: [
        { id: 'core-hats', title: 'Core Concept Headwear' },
        { id: 'fitted-caps', title: 'Fitted Caps' },
        { id: 'beanies', title: 'Knit Beanies' }
      ]
    },
    {
      id: 'lifestyle',
      name: 'Lifestyle T-Shirts & Hoodies',
      kind: 'COLLECTION',
      tagline: 'Everyday Brooklyn pride tees and heavyweight fleece hoodies with signature back graphics.',
      heroImage: 'assets/merch/lifestyle-hoodie-navy-front.webp',
      order: 2,
      visible: true,
      sections: [
        { id: 'core-apparel', title: 'Core Concept Apparel' },
        { id: 'lifestyle-tees', title: 'Lifestyle T-Shirts' },
        { id: 'lifestyle-hoodies', title: 'Hoodies' }
      ]
    },
    {
      id: 'practice',
      name: 'Practice T-Shirts & Baseball Socks',
      kind: 'COLLECTION',
      tagline: 'Training-ready swoosh & varsity tees paired with double-cuff knee-high baseball socks.',
      heroImage: 'assets/merch/practice-tee-royal-front.webp',
      order: 3,
      visible: true,
      sections: [
        { id: 'practice-tees', title: 'Practice T-Shirts' },
        { id: 'socks', title: 'Knee-High Baseball Socks' }
      ]
    },
    {
      id: 'uniforms',
      name: 'Baseball Uniforms',
      kind: 'COLLECTION',
      tagline: 'Cotton button-front uniforms, Breast Cancer Awareness pink edition, and two-button mesh jerseys.',
      heroImage: 'assets/merch/uniform-bca-pink.webp',
      order: 4,
      visible: true,
      sections: [
        { id: 'core-jersey', title: 'Core Concept Jersey' },
        { id: 'team-uniforms', title: 'Team Uniform Kits & Mesh Jerseys' }
      ]
    },
    {
      id: 'equipment',
      name: 'Equipment & Accessories',
      kind: 'COLLECTION',
      tagline: 'Personalized carry bags, multi-compartment rollers, youth bat backpacks, and leather-tab belts.',
      heroImage: 'assets/merch/equip-bag-all.webp',
      order: 5,
      visible: true,
      sections: [
        { id: 'bags', title: 'Personalized Baseball Bags' },
        { id: 'belts', title: 'Adjustable Baseball Belts' }
      ]
    },
    {
      id: 'city-edition',
      name: 'Heart of a Champion City Edition',
      kind: 'COLLECTION',
      tagline: 'Bold Brooklyn royal blue and orange caps, pom beanie, No. 11 twill jersey, tees, and hoodies.',
      heroImage: 'assets/merch/city-jersey-front.webp',
      order: 6,
      visible: true,
      sections: [
        { id: 'city-headwear-jersey', title: 'City Edition Headwear & No. 11 Jersey' },
        { id: 'city-tees', title: 'Heart of a Champion City / T-Shirts' },
        { id: 'city-hoodies', title: 'Heart of a Champion City / Hoodies' }
      ]
    },
    {
      id: 'jackie-robinson',
      name: 'Jackie Robinson Collection',
      kind: 'COLLECTION',
      tagline: 'Special Edition #42 tribute jerseys, baby blue fitted cap, and legacy quote tees & hoodies.',
      heroImage: 'assets/merch/jr-jersey-blue-front.webp',
      order: 7,
      visible: true,
      sections: [
        { id: 'jr-jersey-cap', title: 'Tribute Jersey & Fitted Cap' },
        { id: 'jr-tees', title: 'Jackie Robinson Collection / T-Shirts' },
        { id: 'jr-hoodies', title: 'Jackie Robinson Collection / Hoodies' }
      ]
    },
    {
      id: 'baby',
      name: 'Baby Bed Stuy Sluggers Edition',
      kind: 'COLLECTION',
      tagline: 'Soft infant onesies and stitched baseball bibs for the newest fans in Central Brooklyn.',
      heroImage: 'assets/merch/baby-onesie-white.webp',
      order: 8,
      visible: true,
      sections: [
        { id: 'baby-onesies', title: 'Infant Onesies' },
        { id: 'baby-bibs', title: 'Infant Bibs' }
      ]
    }
  ],

  products: [
    // =========================================================================
    // 6 CORE CONCEPTS (Featured in "Core Essentials" + their home collections)
    // =========================================================================
    {
      id: 'core-dad-hat',
      name: 'Adjustable Dad Hat',
      collections: ['headwear'],
      section: 'core-hats',
      isCore: true,
      type: 'hats',
      audience: ['adult', 'youth'],
      price: 28,
      priceIsEstimate: true,
      status: 'available',
      badges: ['Core'],
      description: 'Unstructured, relaxed-fit washed cotton dad hat with embroidered Bed-Stuy Sluggers script on the front and a clean blank back.',
      details: [
        'Unstructured, relaxed fit (dad hat style)',
        'Embroidered Bed-Stuy Sluggers script logo (front)',
        'No text or logo on back',
        'Adjustable strap closure with antique metal hardware',
        '100% washed cotton with soft broken-in feel',
        'Available in Adult and Kids sizing'
      ],
      colors: [
        {
          id: 'navy',
          name: 'Navy',
          swatch: '#0C2340',
          images: [
            { src: 'assets/merch/core-dad-hat-navy-front.webp', alt: 'Navy Bed-Stuy Sluggers adjustable dad hat, front view', view: 'Front' },
            { src: 'assets/merch/core-dad-hat-navy-side.webp', alt: 'Navy Bed-Stuy Sluggers adjustable dad hat, side view', view: 'Side' },
            { src: 'assets/merch/core-dad-hat-navy-back.webp', alt: 'Navy Bed-Stuy Sluggers adjustable dad hat, blank back with metal buckle', view: 'Back' },
            { src: 'assets/merch/core-dad-hat-detail-logo.webp', alt: 'Close-up of embroidered Bed-Stuy Sluggers script logo', view: 'Logo Detail' },
            { src: 'assets/merch/core-dad-hat-detail-strap.webp', alt: 'Close-up of adjustable strap with antique brass buckle', view: 'Strap Detail' }
          ]
        },
        {
          id: 'royal-blue',
          name: 'Royal Blue',
          swatch: '#1559ED',
          images: [
            { src: 'assets/merch/core-dad-hat-royal-front.webp', alt: 'Royal Blue Bed-Stuy Sluggers adjustable dad hat, front view', view: 'Front' },
            { src: 'assets/merch/core-dad-hat-detail-logo.webp', alt: 'Close-up of embroidered Bed-Stuy Sluggers script logo', view: 'Logo Detail' },
            { src: 'assets/merch/core-dad-hat-detail-strap.webp', alt: 'Close-up of adjustable strap with antique brass buckle', view: 'Strap Detail' }
          ]
        },
        {
          id: 'grey',
          name: 'Grey',
          swatch: '#8B9096',
          images: [
            { src: 'assets/merch/core-dad-hat-grey-front.webp', alt: 'Grey Bed-Stuy Sluggers adjustable dad hat, front view', view: 'Front' },
            { src: 'assets/merch/core-dad-hat-detail-logo.webp', alt: 'Close-up of embroidered Bed-Stuy Sluggers script logo', view: 'Logo Detail' },
            { src: 'assets/merch/core-dad-hat-detail-strap.webp', alt: 'Close-up of adjustable strap with antique brass buckle', view: 'Strap Detail' }
          ]
        }
      ],
      sizes: {
        adult: ['One Size (Adult)'],
        youth: ['One Size (Kids)']
      },
      personalization: null
    },

    {
      id: 'core-snapback',
      name: 'Classic Snapback Hat (Adult & Youth)',
      collections: ['headwear'],
      section: 'core-hats',
      isCore: true,
      type: 'hats',
      audience: ['adult', 'youth'],
      price: 32,
      priceIsEstimate: true,
      status: 'available',
      badges: ['Core'],
      description: 'Structured mid-profile snapback with embroidered BS monogram on the Adult crown, round BS circle patch on the Youth crown, and "BED-STUY SLUGGERS" embroidered on the back.',
      details: [
        'Adult: Structured mid-profile crown with raised BS monogram embroidery',
        'Youth (approx. ages 4–12): Slightly lower profile with round BS circle patch',
        'Embroidered "BED-STUY SLUGGERS" arch across back opening',
        'Adjustable snapback closure in premium cotton blend',
        'Available in 3 core colorways: Navy, Royal Blue, and Grey'
      ],
      colors: [
        {
          id: 'navy',
          name: 'Navy',
          swatch: '#0C2340',
          images: [
            { src: 'assets/merch/core-snapback-adult-navy-front.webp', alt: 'Navy Adult Classic Snapback hat with BS monogram, front view', view: 'Adult Front' },
            { src: 'assets/merch/core-snapback-adult-navy-back.webp', alt: 'Navy Classic Snapback hat with Bed-Stuy Sluggers embroidery on back', view: 'Back' },
            { src: 'assets/merch/core-snapback-youth-navy-front.webp', alt: 'Navy Kids Snapback hat with round BS circle patch, front view', view: 'Youth Front' },
            { src: 'assets/merch/core-snapback-adult-detail-logo.webp', alt: 'Close-up of Adult BS monogram embroidery', view: 'Adult Logo' },
            { src: 'assets/merch/core-snapback-youth-detail-patch.webp', alt: 'Close-up of Youth BS circle patch embroidery', view: 'Youth Patch' }
          ]
        },
        {
          id: 'royal-blue',
          name: 'Royal Blue',
          swatch: '#1559ED',
          images: [
            { src: 'assets/merch/core-snapback-adult-royal-front.webp', alt: 'Royal Blue Adult Classic Snapback hat with BS monogram, front view', view: 'Adult Front' },
            { src: 'assets/merch/core-snapback-youth-royal-front.webp', alt: 'Royal Blue Kids Snapback hat with BS circle patch, front view', view: 'Youth Front' },
            { src: 'assets/merch/core-snapback-adult-detail-back.webp', alt: 'Close-up of Bed-Stuy Sluggers back embroidery', view: 'Back Detail' }
          ]
        },
        {
          id: 'grey',
          name: 'Grey',
          swatch: '#8B9096',
          images: [
            { src: 'assets/merch/core-snapback-adult-grey-front.webp', alt: 'Grey Adult Classic Snapback hat with BS monogram, front view', view: 'Adult Front' },
            { src: 'assets/merch/core-snapback-youth-grey-front.webp', alt: 'Grey Kids Snapback hat with BS circle patch, front view', view: 'Youth Front' },
            { src: 'assets/merch/core-snapback-adult-detail-back.webp', alt: 'Close-up of Bed-Stuy Sluggers back embroidery', view: 'Back Detail' }
          ]
        }
      ],
      sizes: {
        adult: ['One Size (Adult BS Logo)'],
        youth: ['One Size (Youth BS Patch, Ages 4–12)']
      },
      personalization: null
    },

    {
      id: 'core-premium-tee',
      name: 'Core Premium T-Shirt',
      collections: ['lifestyle'],
      section: 'core-apparel',
      isCore: true,
      type: 'tees',
      audience: ['adult', 'youth'],
      price: 30,
      priceIsEstimate: true,
      status: 'available',
      badges: ['Core', 'Pre-Order'],
      description: 'Heavyweight 6–7 oz 100% cotton everyday tee with clean screen-printed Bed-Stuy Sluggers script, plain back, and custom woven neck label.',
      details: [
        '100% heavyweight pre-shrunk cotton (6–7 oz)',
        'Relaxed unisex fit for on and off the field',
        'Screen-printed Bed-Stuy Sluggers script chest logo',
        'Clean plain back with custom woven/printed neck label',
        'Youth XS–XL and Adult XS–4XL sizing'
      ],
      colors: [
        {
          id: 'navy',
          name: 'Navy',
          swatch: '#0C2340',
          images: [
            { src: 'assets/merch/core-tee-navy-front.webp', alt: 'Navy Core Premium T-Shirt with Bed-Stuy Sluggers script, front view', view: 'Front' },
            { src: 'assets/merch/core-tee-navy-back.webp', alt: 'Navy Core Premium T-Shirt, plain back view', view: 'Back' },
            { src: 'assets/merch/core-tee-detail-logo.webp', alt: 'Close-up of screen-printed Bed-Stuy Sluggers chest logo', view: 'Logo Detail' },
            { src: 'assets/merch/core-tee-detail-neck.webp', alt: 'Close-up of custom Bed-Stuy Sluggers woven neck label', view: 'Neck Label' }
          ]
        },
        {
          id: 'heather-gray',
          name: 'Heather Gray',
          swatch: '#A6ABB2',
          images: [
            { src: 'assets/merch/core-tee-gray-front.webp', alt: 'Heather Gray Core Premium T-Shirt with navy Bed-Stuy Sluggers script, front view', view: 'Front' },
            { src: 'assets/merch/core-tee-detail-logo.webp', alt: 'Close-up of screen-printed Bed-Stuy Sluggers chest logo', view: 'Logo Detail' }
          ]
        },
        {
          id: 'natural',
          name: 'Natural / Off White',
          swatch: '#F4F1EA',
          images: [
            { src: 'assets/merch/core-tee-natural-front.webp', alt: 'Natural Off-White Core Premium T-Shirt with navy Bed-Stuy Sluggers script, front view', view: 'Front' },
            { src: 'assets/merch/core-tee-detail-neck.webp', alt: 'Close-up of custom Bed-Stuy Sluggers woven neck label', view: 'Neck Label' }
          ]
        }
      ],
      sizes: {
        youth: ['YXS', 'YS', 'YM', 'YL', 'YXL'],
        adult: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL']
      },
      personalization: null
    },

    {
      id: 'core-hoodie',
      name: 'Core Pullover Hoodie',
      collections: ['lifestyle'],
      section: 'core-apparel',
      isCore: true,
      type: 'hoodies',
      audience: ['adult', 'youth'],
      price: 55,
      priceIsEstimate: true,
      status: 'available',
      badges: ['Core'],
      description: 'Cozy fleece pullover hoodie featuring heat-transfer Bed-Stuy Sluggers front script, circular BS lower-sleeve mark, and metal-tipped drawstrings.',
      details: [
        'Front Bed-Stuy Sluggers script (high-durability heat transfer)',
        'Circular BS logo detail on lower left sleeve',
        'Double-lined hood with matching metal-tipped drawstrings',
        'Front kangaroo pocket and ribbed cuffs & hem',
        'Available in Navy and Grey Heather'
      ],
      colors: [
        {
          id: 'navy',
          name: 'Navy',
          swatch: '#0C2340',
          images: [
            { src: 'assets/merch/core-hoodie-navy-front.webp', alt: 'Navy Core Pullover Hoodie with Bed-Stuy Sluggers script, front view', view: 'Front' },
            { src: 'assets/merch/core-hoodie-navy-back.webp', alt: 'Navy Core Pullover Hoodie, plain back view', view: 'Back' },
            { src: 'assets/merch/core-hoodie-navy-side.webp', alt: 'Navy Core Pullover Hoodie side profile showing lower sleeve BS logo', view: 'Side' },
            { src: 'assets/merch/core-hoodie-detail-logo.webp', alt: 'Close-up of Core Hoodie front chest script', view: 'Logo Detail' },
            { src: 'assets/merch/core-hoodie-detail-sleeve.webp', alt: 'Close-up of circular BS logo on lower sleeve cuff', view: 'Sleeve Detail' }
          ]
        },
        {
          id: 'grey-heather',
          name: 'Grey Heather',
          swatch: '#A6ABB2',
          images: [
            { src: 'assets/merch/core-hoodie-navy-front.webp', alt: 'Core Pullover Hoodie silhouette (Grey Heather colorway option)', view: 'Front (Navy Shown)' },
            { src: 'assets/merch/core-hoodie-detail-sleeve.webp', alt: 'Close-up of circular BS logo on lower sleeve cuff', view: 'Sleeve Detail' }
          ]
        }
      ],
      sizes: {
        youth: ['YXS', 'YS', 'YM', 'YL', 'YXL'],
        adult: ['S', 'M', 'L', 'XL', '2XL']
      },
      personalization: null
    },

    {
      id: 'core-pinstripe-jersey',
      name: 'Pinstripe Baseball Jersey',
      collections: ['uniforms'],
      section: 'core-jersey',
      isCore: true,
      type: 'jerseys',
      audience: ['adult', 'youth'],
      price: 68,
      priceIsEstimate: true,
      status: 'available',
      badges: ['Core', 'Customizable'],
      description: 'Inspired by the Bed-Stuy Sluggers team jersey—navy with crisp white pinstripes, full button front, sewn tackle twill chest script, and optional custom back name & number.',
      details: [
        'Navy with thin white pinstripes in matte wearable fabric (not shiny poly)',
        'Full button front with dyed-to-match matte buttons',
        'Sewn tackle twill / appliqué Bed-Stuy Sluggers chest logo',
        'Sluggers character sleeve patch + BS opposite-sleeve embroidery',
        'Optional back customization: Plain, Number Only, or Name + Number'
      ],
      colors: [
        {
          id: 'navy-pinstripe',
          name: 'Navy Pinstripe',
          swatch: '#0C2340',
          images: [
            { src: 'assets/merch/core-jersey-front.webp', alt: 'Navy Pinstripe Baseball Jersey with tackle twill Bed-Stuy Sluggers script, front view', view: 'Front' },
            { src: 'assets/merch/core-jersey-back-custom.webp', alt: 'Navy Pinstripe Baseball Jersey personalized back example STACK 13', view: 'Custom Back' },
            { src: 'assets/merch/core-jersey-back-plain.webp', alt: 'Navy Pinstripe Baseball Jersey plain back view', view: 'Plain Back' },
            { src: 'assets/merch/core-jersey-detail-chest.webp', alt: 'Close-up of sewn tackle twill chest appliqué on navy pinstripes', view: 'Twill Detail' },
            { src: 'assets/merch/core-jersey-detail-patch.webp', alt: 'Close-up of circular Sluggers sleeve patch', view: 'Sleeve Patch' }
          ]
        }
      ],
      sizes: {
        youth: ['YXS', 'YS', 'YM', 'YL', 'YXL'],
        adult: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL']
      },
      personalization: {
        type: 'jersey',
        modes: [
          { id: 'plain', label: 'Plain Back', priceAdd: 0 },
          { id: 'number', label: 'Number Only (+$8 Est.)', priceAdd: 8 },
          { id: 'name-number', label: 'Name + Number (+$14 Est.)', priceAdd: 14 }
        ],
        maxNameLength: 12
      }
    },

    {
      id: 'core-varsity-jacket',
      name: 'Varsity Satin Jacket',
      collections: ['lifestyle'],
      section: 'core-apparel',
      isCore: true,
      type: 'jerseys',
      audience: ['adult', 'youth'],
      price: 115,
      priceIsEstimate: true,
      status: 'available',
      badges: ['Core', 'Limited'],
      description: 'Classic dugout-style navy satin varsity jacket with snap front, striped knit ribbing, Bed-Stuy Sluggers chest script, BS sleeve patch, and diamond-quilted lining.',
      details: [
        'Rich navy satin shell with diamond-quilted interior lining',
        'Split front Bed-Stuy Sluggers appliqué across snap placket',
        'Embroidered BS circular sleeve patch',
        'White & royal blue striped rib-knit collar, cuffs, and waistband',
        'Trimmed welt hand pockets with blue/white accent stripe'
      ],
      colors: [
        {
          id: 'navy-satin',
          name: 'Navy Satin',
          swatch: '#0C2340',
          images: [
            { src: 'assets/merch/core-jacket-front-closed.webp', alt: 'Navy Varsity Satin Jacket closed front view with Bed-Stuy Sluggers script', view: 'Front Closed' },
            { src: 'assets/merch/core-jacket-front-open.webp', alt: 'Navy Varsity Satin Jacket open front view showing quilted lining', view: 'Front Open' },
            { src: 'assets/merch/core-jacket-back.webp', alt: 'Navy Varsity Satin Jacket plain satin back view', view: 'Back' },
            { src: 'assets/merch/core-jacket-detail-logo.webp', alt: 'Close-up of split front Bed-Stuy Sluggers jacket appliqué', view: 'Chest Detail' },
            { src: 'assets/merch/core-jacket-detail-patch.webp', alt: 'Close-up of embroidered BS sleeve patch', view: 'Sleeve Patch' },
            { src: 'assets/merch/core-jacket-detail-lining.webp', alt: 'Close-up of diamond-quilted navy interior lining', view: 'Quilted Lining' }
          ]
        }
      ],
      sizes: {
        youth: ['YS', 'YM', 'YL', 'YXL'],
        adult: ['S', 'M', 'L', 'XL', '2XL']
      },
      personalization: null
    },

    // =========================================================================
    // PAGE 1: HEADWEAR COLLECTION
    // =========================================================================
    {
      id: 'fitted-cap-script',
      name: 'Bed Stuy Script Fitted Cap',
      collections: ['headwear'],
      section: 'fitted-caps',
      isCore: false,
      type: 'hats',
      audience: ['adult', 'youth'],
      price: 38,
      priceIsEstimate: true,
      status: 'available',
      badges: ['New'],
      description: 'On-field structured fitted cap featuring raised Bed Stuy script embroidery on the front and Sluggers script on the back.',
      details: [
        'Structured flat-brim fitted cap silhouette',
        'Raised Bed Stuy script embroidery across front panels',
        'Matching Sluggers script embroidered on back',
        'Available in Navy, Heather Gray / Navy Brim, and Blush Pink'
      ],
      colors: [
        {
          id: 'navy',
          name: 'Navy',
          swatch: '#0C2340',
          images: [
            { src: 'assets/merch/fitted-cap-navy-script-front.webp', alt: 'Navy fitted cap with white Bed Stuy script embroidery, front view', view: 'Front' },
            { src: 'assets/merch/fitted-cap-navy-back.webp', alt: 'Navy fitted cap with white Sluggers embroidery, back view', view: 'Back' }
          ]
        },
        {
          id: 'heather-gray',
          name: 'Heather Gray / Navy',
          swatch: '#A6ABB2',
          images: [
            { src: 'assets/merch/fitted-cap-gray-script-front.webp', alt: 'Heather Gray fitted cap with navy brim and Bed Stuy script, front view', view: 'Front' },
            { src: 'assets/merch/fitted-cap-gray-back.webp', alt: 'Heather Gray fitted cap with navy Sluggers embroidery, back view', view: 'Back' }
          ]
        },
        {
          id: 'blush-pink',
          name: 'Blush Pink',
          swatch: '#F2B8C6',
          images: [
            { src: 'assets/merch/fitted-cap-pink-script-front.webp', alt: 'Blush Pink fitted cap with navy Bed Stuy script embroidery, front view', view: 'Front' },
            { src: 'assets/merch/fitted-cap-pink-back.webp', alt: 'Blush Pink fitted cap with navy Sluggers embroidery, back view', view: 'Back' }
          ]
        }
      ],
      sizes: {
        youth: ['6 5/8', '6 3/4', '6 7/8'],
        adult: ['7', '7 1/8', '7 1/4', '7 3/8', '7 1/2', '7 5/8', '7 3/4']
      },
      personalization: null
    },

    {
      id: 'fitted-cap-bs',
      name: 'BS Monogram Fitted Cap',
      collections: ['headwear'],
      section: 'fitted-caps',
      isCore: false,
      type: 'hats',
      audience: ['adult', 'youth'],
      price: 38,
      priceIsEstimate: true,
      status: 'available',
      badges: ['New'],
      description: 'Clean interlocking BS monogram fitted cap with Sluggers embroidery on the back in Navy, Heather Gray, or Blush Pink.',
      details: [
        'Bold raised BS monogram front embroidery',
        'Matching Sluggers script embroidered on back',
        'Structured six-panel on-field fitted build',
        'Available in Navy, Heather Gray / Navy Brim, and Blush Pink'
      ],
      colors: [
        {
          id: 'navy',
          name: 'Navy',
          swatch: '#0C2340',
          images: [
            { src: 'assets/merch/fitted-cap-navy-bs-front.webp', alt: 'Navy fitted cap with white BS monogram embroidery, front view', view: 'Front' },
            { src: 'assets/merch/fitted-cap-navy-back.webp', alt: 'Navy fitted cap with white Sluggers embroidery, back view', view: 'Back' }
          ]
        },
        {
          id: 'heather-gray',
          name: 'Heather Gray / Navy',
          swatch: '#A6ABB2',
          images: [
            { src: 'assets/merch/fitted-cap-gray-bs-front.webp', alt: 'Heather Gray fitted cap with navy BS monogram, front view', view: 'Front' },
            { src: 'assets/merch/fitted-cap-gray-back.webp', alt: 'Heather Gray fitted cap with navy Sluggers embroidery, back view', view: 'Back' }
          ]
        },
        {
          id: 'blush-pink',
          name: 'Blush Pink',
          swatch: '#F2B8C6',
          images: [
            { src: 'assets/merch/fitted-cap-pink-bs-front.webp', alt: 'Blush Pink fitted cap with navy BS monogram, front view', view: 'Front' },
            { src: 'assets/merch/fitted-cap-pink-back.webp', alt: 'Blush Pink fitted cap with navy Sluggers embroidery, back view', view: 'Back' }
          ]
        }
      ],
      sizes: {
        youth: ['6 5/8', '6 3/4', '6 7/8'],
        adult: ['7', '7 1/8', '7 1/4', '7 3/8', '7 1/2', '7 5/8', '7 3/4']
      },
      personalization: null
    },

    {
      id: 'fitted-cap-stacked',
      name: 'Stacked Script & Hometown Fitted Cap',
      collections: ['headwear'],
      section: 'fitted-caps',
      isCore: false,
      type: 'hats',
      audience: ['adult', 'youth'],
      price: 38,
      priceIsEstimate: true,
      status: 'available',
      badges: ['New'],
      description: 'Two-line stacked "Bed Stuy" script fitted cap, including the Navy Hometown edition with side Sluggers hit and back Hometown embroidery.',
      details: [
        'Stacked "Bed Stuy" front embroidery',
        'Navy colorway includes side Sluggers & back Hometown option',
        'Structured six-panel crown with flat brim',
        'Available in Navy, Heather Gray / Navy Brim, and Blush Pink'
      ],
      colors: [
        {
          id: 'navy',
          name: 'Navy',
          swatch: '#0C2340',
          images: [
            { src: 'assets/merch/fitted-cap-navy-stacked-front.webp', alt: 'Navy fitted cap with stacked Bed Stuy script embroidery, front view', view: 'Front' },
            { src: 'assets/merch/fitted-cap-navy-hometown-side.webp', alt: 'Navy fitted cap side view with Sluggers embroidery', view: 'Side' },
            { src: 'assets/merch/fitted-cap-navy-hometown-back.webp', alt: 'Navy fitted cap back view with Hometown embroidery', view: 'Hometown Back' }
          ]
        },
        {
          id: 'heather-gray',
          name: 'Heather Gray / Navy',
          swatch: '#A6ABB2',
          images: [
            { src: 'assets/merch/fitted-cap-gray-stacked-front.webp', alt: 'Heather Gray fitted cap with stacked navy Bed Stuy script, front view', view: 'Front' },
            { src: 'assets/merch/fitted-cap-gray-back.webp', alt: 'Heather Gray fitted cap with navy Sluggers embroidery, back view', view: 'Back' }
          ]
        },
        {
          id: 'blush-pink',
          name: 'Blush Pink',
          swatch: '#F2B8C6',
          images: [
            { src: 'assets/merch/fitted-cap-pink-stacked-front.webp', alt: 'Blush Pink fitted cap with stacked navy Bed Stuy script, front view', view: 'Front' },
            { src: 'assets/merch/fitted-cap-pink-back.webp', alt: 'Blush Pink fitted cap with navy Sluggers embroidery, back view', view: 'Back' }
          ]
        }
      ],
      sizes: {
        youth: ['6 5/8', '6 3/4', '6 7/8'],
        adult: ['7', '7 1/8', '7 1/4', '7 3/8', '7 1/2', '7 5/8', '7 3/4']
      },
      personalization: null
    },

    {
      id: 'sluggers-beanie',
      name: 'Sluggers Knit Cuffed Beanie',
      collections: ['headwear'],
      section: 'beanies',
      isCore: false,
      type: 'hats',
      audience: ['adult', 'youth'],
      price: 26,
      priceIsEstimate: true,
      status: 'available',
      badges: ['New'],
      description: 'Warm rib-knit cuffed beanie for early spring morning games and winter academy nights—available in Navy Double-Stripe, Heather Gray/Navy, and Blush Pink.',
      details: [
        'Soft stretch rib-knit fold-over cuff',
        'Navy: double white crown stripes + Sluggers script front',
        'Heather Gray: navy cuff with BS front & Sluggers back',
        'Blush Pink: navy Bed Stuy front & Sluggers back',
        'One size fits most (Adult & Youth)'
      ],
      colors: [
        {
          id: 'navy-striped',
          name: 'Navy Double-Stripe',
          swatch: '#0C2340',
          images: [
            { src: 'assets/merch/beanie-navy-front.webp', alt: 'Navy striped cuffed beanie with Sluggers embroidery, front view', view: 'Front' },
            { src: 'assets/merch/beanie-navy-back.webp', alt: 'Navy striped cuffed beanie, back view', view: 'Back' }
          ]
        },
        {
          id: 'heather-gray',
          name: 'Heather Gray / Navy',
          swatch: '#8B9096',
          images: [
            { src: 'assets/merch/beanie-gray-front.webp', alt: 'Heather Gray knit beanie with navy cuff and BS logo, front view', view: 'Front' },
            { src: 'assets/merch/beanie-gray-back.webp', alt: 'Heather Gray knit beanie with Sluggers back embroidery', view: 'Back' }
          ]
        },
        {
          id: 'blush-pink',
          name: 'Blush Pink',
          swatch: '#F2B8C6',
          images: [
            { src: 'assets/merch/beanie-pink-front.webp', alt: 'Blush Pink knit beanie with Bed Stuy script embroidery, front view', view: 'Front' },
            { src: 'assets/merch/beanie-pink-back.webp', alt: 'Blush Pink knit beanie with Sluggers back embroidery', view: 'Back' }
          ]
        }
      ],
      sizes: {
        adult: ['One Size'],
        youth: ['One Size']
      },
      personalization: null
    },

    // =========================================================================
    // PAGE 4: LIFESTYLE T-SHIRTS & HOODIES
    // =========================================================================
    {
      id: 'lifestyle-tee-gray',
      name: 'Classic Logo Tee — "Brooklyn Made"',
      collections: ['lifestyle'],
      section: 'lifestyle-tees',
      isCore: false,
      type: 'tees',
      audience: ['adult', 'youth'],
      price: 28,
      priceIsEstimate: true,
      status: 'available',
      badges: ['New'],
      description: 'Heather gray tee with the classic Bed-Stuy Sluggers mascot logo on front and "Brooklyn Made / Brooklyn Grit / Brooklyn Pride" on the back.',
      details: [
        'Front: Classic Bed-Stuy Sluggers bat & mascot graphic',
        'Back: "Brooklyn Made / Brooklyn Grit / Brooklyn Pride"',
        'Soft cotton-blend heather gray jersey knit',
        'Youth and Adult unisex sizing'
      ],
      colors: [
        {
          id: 'heather-gray',
          name: 'Heather Gray',
          swatch: '#A6ABB2',
          images: [
            { src: 'assets/merch/lifestyle-tee-gray-front.webp', alt: 'Heather Gray Classic Logo T-Shirt, front view', view: 'Front' },
            { src: 'assets/merch/lifestyle-tee-gray-back.webp', alt: 'Heather Gray Classic Logo T-Shirt back reading Brooklyn Made Brooklyn Grit Brooklyn Pride', view: 'Back' }
          ]
        }
      ],
      sizes: {
        youth: ['YS', 'YM', 'YL', 'YXL'],
        adult: ['S', 'M', 'L', 'XL', '2XL', '3XL']
      },
      personalization: null
    },

    {
      id: 'lifestyle-tee-navy',
      name: 'Baseball Stitch Tee — "Do or Die in Bed Stuy"',
      collections: ['lifestyle'],
      section: 'lifestyle-tees',
      isCore: false,
      type: 'tees',
      audience: ['adult', 'youth'],
      price: 28,
      priceIsEstimate: true,
      status: 'available',
      badges: ['New'],
      description: 'Deep navy varsity block tee with curved baseball stitch underline on front and "Do or Die in Bed Stuy... I Did!" on the back.',
      details: [
        'Front: Bold varsity "BED STUY SLUGGERS" with baseball stitch underline',
        'Back: "Do or Die in Bed Stuy... I Did!"',
        '100% ring-spun cotton in Sluggers Navy'
      ],
      colors: [
        {
          id: 'navy',
          name: 'Navy',
          swatch: '#0C2340',
          images: [
            { src: 'assets/merch/lifestyle-tee-navy-front.webp', alt: 'Navy Baseball Stitch T-Shirt, front view', view: 'Front' },
            { src: 'assets/merch/lifestyle-tee-navy-back.webp', alt: 'Navy Baseball Stitch T-Shirt back reading Do or Die in Bed Stuy I Did', view: 'Back' }
          ]
        }
      ],
      sizes: {
        youth: ['YS', 'YM', 'YL', 'YXL'],
        adult: ['S', 'M', 'L', 'XL', '2XL', '3XL']
      },
      personalization: null
    },

    {
      id: 'lifestyle-tee-pink',
      name: 'Bed Stuy Script Tee — "Mother Made Me"',
      collections: ['lifestyle'],
      section: 'lifestyle-tees',
      isCore: false,
      type: 'tees',
      audience: ['adult', 'youth'],
      price: 28,
      priceIsEstimate: true,
      status: 'available',
      badges: ['New'],
      description: 'Blush pink script tee celebrating Sluggers moms with "I\'m proud my MOTHER made me like THIS!" printed bold on the back.',
      details: [
        'Front: Navy Bed Stuy Sluggers script',
        'Back: "I\'m proud my MOTHER made me like THIS!" in navy & red',
        'Soft blush pink cotton jersey'
      ],
      colors: [
        {
          id: 'blush-pink',
          name: 'Blush Pink',
          swatch: '#F2B8C6',
          images: [
            { src: 'assets/merch/lifestyle-tee-pink-front.webp', alt: 'Blush Pink Bed Stuy Script T-Shirt, front view', view: 'Front' },
            { src: 'assets/merch/lifestyle-tee-pink-back.webp', alt: 'Blush Pink T-Shirt back reading I am proud my MOTHER made me like THIS', view: 'Back' }
          ]
        }
      ],
      sizes: {
        youth: ['YS', 'YM', 'YL', 'YXL'],
        adult: ['S', 'M', 'L', 'XL', '2XL', '3XL']
      },
      personalization: null
    },

    {
      id: 'lifestyle-tee-white-logo',
      name: 'White Classic Logo Tee — "We Run This!"',
      collections: ['lifestyle'],
      section: 'lifestyle-tees',
      isCore: false,
      type: 'tees',
      audience: ['adult', 'youth'],
      price: 28,
      priceIsEstimate: true,
      status: 'available',
      badges: ['New'],
      description: 'Crisp white classic mascot tee backed with a bold navy "We Run This!" statement.',
      details: [
        'Front: Classic Bed-Stuy Sluggers mascot & bat graphic in navy',
        'Back: "We Run This!" statement print',
        'Breathable 100% cotton white tee'
      ],
      colors: [
        {
          id: 'white',
          name: 'White',
          swatch: '#FFFFFF',
          images: [
            { src: 'assets/merch/lifestyle-tee-white-logo-front.webp', alt: 'White Classic Logo T-Shirt, front view', view: 'Front' },
            { src: 'assets/merch/lifestyle-tee-white-logo-back.webp', alt: 'White Classic Logo T-Shirt back reading We Run This', view: 'Back' }
          ]
        }
      ],
      sizes: {
        youth: ['YS', 'YM', 'YL', 'YXL'],
        adult: ['S', 'M', 'L', 'XL', '2XL', '3XL']
      },
      personalization: null
    },

    {
      id: 'lifestyle-tee-white-script',
      name: 'White Baseball Script Tee',
      collections: ['lifestyle'],
      section: 'lifestyle-tees',
      isCore: false,
      type: 'tees',
      audience: ['adult', 'youth'],
      price: 26,
      priceIsEstimate: true,
      status: 'available',
      badges: ['New'],
      description: 'Clean white tee with navy Bed Stuy Sluggers script and double baseball stitches on the front, left blank on the back.',
      details: [
        'Front: Bed Stuy Sluggers baseball script with stitched seams',
        'Clean plain back',
        '100% cotton everyday fit'
      ],
      colors: [
        {
          id: 'white',
          name: 'White',
          swatch: '#FFFFFF',
          images: [
            { src: 'assets/merch/lifestyle-tee-white-script-front.webp', alt: 'White Baseball Script T-Shirt, front view', view: 'Front' },
            { src: 'assets/merch/lifestyle-tee-white-script-back.webp', alt: 'White Baseball Script T-Shirt, plain back view', view: 'Back' }
          ]
        }
      ],
      sizes: {
        youth: ['YS', 'YM', 'YL', 'YXL'],
        adult: ['S', 'M', 'L', 'XL', '2XL', '3XL']
      },
      personalization: null
    },

    {
      id: 'lifestyle-hoodie-navy',
      name: 'Classic Logo Hoodie — "Where Legend Are Made"',
      collections: ['lifestyle'],
      section: 'lifestyle-hoodies',
      isCore: false,
      type: 'hoodies',
      audience: ['adult', 'youth'],
      price: 54,
      priceIsEstimate: true,
      status: 'available',
      badges: ['New'],
      description: 'Navy fleece hoodie featuring the classic Bed-Stuy Sluggers mascot on front and "Bed Stuy, where legend are made" on the back.',
      details: [
        'Front: Classic Sluggers mascot & bat graphic in white/navy',
        'Back: "Bed Stuy, where legend are made"',
        'Warm midweight fleece with front kangaroo pocket'
      ],
      colors: [
        {
          id: 'navy',
          name: 'Navy',
          swatch: '#0C2340',
          images: [
            { src: 'assets/merch/lifestyle-hoodie-navy-front.webp', alt: 'Navy Classic Logo Hoodie, front view', view: 'Front' },
            { src: 'assets/merch/lifestyle-hoodie-navy-back.webp', alt: 'Navy Classic Logo Hoodie back reading Bed Stuy where legend are made', view: 'Back' }
          ]
        }
      ],
      sizes: {
        youth: ['YS', 'YM', 'YL', 'YXL'],
        adult: ['S', 'M', 'L', 'XL', '2XL']
      },
      personalization: null
    },

    {
      id: 'lifestyle-hoodie-gray',
      name: 'Varsity "Pick Your Hood" Hoodie',
      collections: ['lifestyle'],
      section: 'lifestyle-hoodies',
      isCore: false,
      type: 'hoodies',
      audience: ['adult', 'youth'],
      price: 56,
      priceIsEstimate: true,
      status: 'available',
      badges: ['Brooklyn Favorite'],
      description: 'Heather gray varsity fleece hoodie featuring a full "Pick Your Hood" street roll call on the back (Nostrand, Tompkins, Greene, Myrtle, Bedford, Marcy, Fulton, Halsey, Macon, Decatur & more).',
      details: [
        'Front: Varsity "BED STUY SLUGGERS" with stitched baseball arc',
        'Back: "Pick Your Hood" Bed-Stuy iconic street list',
        'Plush heather gray cotton-poly fleece'
      ],
      colors: [
        {
          id: 'heather-gray',
          name: 'Heather Gray',
          swatch: '#A6ABB2',
          images: [
            { src: 'assets/merch/lifestyle-hoodie-gray-front.webp', alt: 'Heather Gray Varsity Hoodie, front view', view: 'Front' },
            { src: 'assets/merch/lifestyle-hoodie-gray-back.webp', alt: 'Heather Gray Varsity Hoodie back listing Bed-Stuy neighborhood streets', view: 'Back' }
          ]
        }
      ],
      sizes: {
        youth: ['YS', 'YM', 'YL', 'YXL'],
        adult: ['S', 'M', 'L', 'XL', '2XL']
      },
      personalization: null
    },

    {
      id: 'lifestyle-hoodie-pink',
      name: 'Baseball Script Hoodie — "You Belong!"',
      collections: ['lifestyle'],
      section: 'lifestyle-hoodies',
      isCore: false,
      type: 'hoodies',
      audience: ['adult', 'youth'],
      price: 54,
      priceIsEstimate: true,
      status: 'available',
      badges: ['New'],
      description: 'Soft blush pink hoodie with navy Bed Stuy Sluggers script on front and "Bed Stuy... You Belong!" on the back.',
      details: [
        'Front: Bed Stuy Sluggers script in navy',
        'Back: "Bed Stuy... You Belong!"',
        'Soft-brushed interior fleece in Blush Pink'
      ],
      colors: [
        {
          id: 'blush-pink',
          name: 'Blush Pink',
          swatch: '#F2B8C6',
          images: [
            { src: 'assets/merch/lifestyle-hoodie-pink-front.webp', alt: 'Blush Pink Baseball Script Hoodie, front view', view: 'Front' },
            { src: 'assets/merch/lifestyle-hoodie-pink-back.webp', alt: 'Blush Pink Hoodie back reading Bed Stuy You Belong', view: 'Back' }
          ]
        }
      ],
      sizes: {
        youth: ['YS', 'YM', 'YL', 'YXL'],
        adult: ['S', 'M', 'L', 'XL', '2XL']
      },
      personalization: null
    },

    // =========================================================================
    // PAGE 7: PRACTICE T-SHIRTS & BASEBALL SOCKS
    // =========================================================================
    {
      id: 'practice-tee-white',
      name: 'Sluggers Swoosh Practice Tee',
      collections: ['practice'],
      section: 'practice-tees',
      isCore: false,
      type: 'tees',
      audience: ['youth', 'adult'],
      price: 24,
      priceIsEstimate: true,
      status: 'available',
      badges: ['Practice'],
      description: 'Lightweight white practice tee with navy Bed Stuy Sluggers swoosh on front and "I Say Bed Stuys, You Say Brooklyn Pride" on the back.',
      details: [
        'Front: Bed Stuy Sluggers swoosh mark',
        'Back: "I Say Bed Stuys, You Say Brooklyn Pride"',
        'Lightweight athletic jersey built for cage work & practices'
      ],
      colors: [
        {
          id: 'white',
          name: 'White',
          swatch: '#FFFFFF',
          images: [
            { src: 'assets/merch/practice-tee-white-front.webp', alt: 'White Sluggers Swoosh Practice Tee, front view', view: 'Front' },
            { src: 'assets/merch/practice-tee-white-back.webp', alt: 'White Practice Tee back reading I Say Bed Stuys You Say Brooklyn Pride', view: 'Back' }
          ]
        }
      ],
      sizes: {
        youth: ['YXS', 'YS', 'YM', 'YL', 'YXL'],
        adult: ['S', 'M', 'L', 'XL', '2XL']
      },
      personalization: null
    },

    {
      id: 'practice-tee-gray',
      name: 'Bed Stuy Swoosh Practice Tee',
      collections: ['practice'],
      section: 'practice-tees',
      isCore: false,
      type: 'tees',
      audience: ['youth', 'adult'],
      price: 24,
      priceIsEstimate: true,
      status: 'available',
      badges: ['Practice'],
      description: 'Heather gray training tee with Sluggers Bed Stuy swoosh on front and "Bed Stuy... Respect the Legacy" on the back.',
      details: [
        'Front: Sluggers / Bed Stuy swoosh graphic',
        'Back: "Bed Stuy... Respect the Legacy"',
        'Breathable athletic blend for spring & summer practices'
      ],
      colors: [
        {
          id: 'gray',
          name: 'Heather Gray',
          swatch: '#A6ABB2',
          images: [
            { src: 'assets/merch/practice-tee-gray-front.webp', alt: 'Gray Bed Stuy Swoosh Practice Tee, front view', view: 'Front' },
            { src: 'assets/merch/practice-tee-gray-back.webp', alt: 'Gray Practice Tee back reading Bed Stuy Respect the Legacy', view: 'Back' }
          ]
        }
      ],
      sizes: {
        youth: ['YXS', 'YS', 'YM', 'YL', 'YXL'],
        adult: ['S', 'M', 'L', 'XL', '2XL']
      },
      personalization: null
    },

    {
      id: 'practice-tee-navy',
      name: 'Varsity Practice Tee — "Strength Through Adversity"',
      collections: ['practice'],
      section: 'practice-tees',
      isCore: false,
      type: 'tees',
      audience: ['youth', 'adult'],
      price: 24,
      priceIsEstimate: true,
      status: 'available',
      badges: ['Practice'],
      description: 'Navy varsity training tee with "BED STUY SLUGGERS" block lettering on front and "Bed Stuy... Strength through adversity" on the back.',
      details: [
        'Front: Bold white varsity "BED STUY SLUGGERS"',
        'Back: "Bed Stuy... Strength through adversity"',
        'Durable performance-ready practice fit'
      ],
      colors: [
        {
          id: 'navy',
          name: 'Navy',
          swatch: '#0C2340',
          images: [
            { src: 'assets/merch/practice-tee-navy-front.webp', alt: 'Navy Varsity Practice Tee, front view', view: 'Front' },
            { src: 'assets/merch/practice-tee-navy-back.webp', alt: 'Navy Practice Tee back reading Bed Stuy Strength through adversity', view: 'Back' }
          ]
        }
      ],
      sizes: {
        youth: ['YXS', 'YS', 'YM', 'YL', 'YXL'],
        adult: ['S', 'M', 'L', 'XL', '2XL']
      },
      personalization: null
    },

    {
      id: 'practice-tee-royal',
      name: 'Royal Blue Script Practice Tee — "Stay Truth, Stay Loyal"',
      collections: ['practice'],
      section: 'practice-tees',
      isCore: false,
      type: 'tees',
      audience: ['youth', 'adult'],
      price: 24,
      priceIsEstimate: true,
      status: 'available',
      badges: ['Practice'],
      description: 'Brooklyn royal blue practice tee with white Bed Stuy Sluggers script on front and "Stay Truth, Stay Loyal" on the back.',
      details: [
        'Front: White Bed Stuy Sluggers baseball script',
        'Back: "Stay Truth, Stay Loyal"',
        'Vibrant Brooklyn royal blue athletic knit'
      ],
      colors: [
        {
          id: 'royal-blue',
          name: 'Royal Blue',
          swatch: '#1559ED',
          images: [
            { src: 'assets/merch/practice-tee-royal-front.webp', alt: 'Royal Blue Baseball Script Practice Tee, front view', view: 'Front' },
            { src: 'assets/merch/practice-tee-royal-back.webp', alt: 'Royal Blue Practice Tee back reading Stay Truth Stay Loyal', view: 'Back' }
          ]
        }
      ],
      sizes: {
        youth: ['YXS', 'YS', 'YM', 'YL', 'YXL'],
        adult: ['S', 'M', 'L', 'XL', '2XL']
      },
      personalization: null
    },

    {
      id: 'baseball-socks',
      name: 'Knee-High Baseball Socks',
      collections: ['practice'],
      section: 'socks',
      isCore: false,
      type: 'socks',
      audience: ['youth', 'adult'],
      price: 16,
      priceIsEstimate: true,
      status: 'available',
      badges: ['Game Day'],
      description: 'Over-the-calf knee-high baseball socks with classic double cuff rings and four knit-in Bed-Stuy Sluggers designs.',
      details: [
        'Over-the-calf compression fit with double cuff rings',
        'Four knit designs: White (BED STUY / SLUGGERS), Gray (all-over BS), Navy (BED STUY / SLUGGERS), Blush Pink (Bed Stuy Sluggers script)',
        'Cushioned footbed and arch support for doubleheaders'
      ],
      colors: [
        {
          id: 'navy',
          name: 'Navy / White Stripes',
          swatch: '#0C2340',
          images: [
            { src: 'assets/merch/socks-navy.webp', alt: 'Navy knee-high baseball socks with white stripes and BED STUY SLUGGERS knit text', view: 'Navy Pair' },
            { src: 'assets/merch/socks-all.webp', alt: 'All four Bed-Stuy Sluggers knee-high baseball sock designs', view: 'All 4 Designs' }
          ]
        },
        {
          id: 'white',
          name: 'White / Navy Stripes',
          swatch: '#FFFFFF',
          images: [
            { src: 'assets/merch/socks-white.webp', alt: 'White knee-high baseball socks with navy stripes and BED STUY SLUGGERS knit text', view: 'White Pair' },
            { src: 'assets/merch/socks-all.webp', alt: 'All four Bed-Stuy Sluggers knee-high baseball sock designs', view: 'All 4 Designs' }
          ]
        },
        {
          id: 'gray',
          name: 'Gray / BS Pattern',
          swatch: '#A6ABB2',
          images: [
            { src: 'assets/merch/socks-gray.webp', alt: 'Gray knee-high baseball socks with all-over BS knit pattern', view: 'Gray Pair' },
            { src: 'assets/merch/socks-all.webp', alt: 'All four Bed-Stuy Sluggers knee-high baseball sock designs', view: 'All 4 Designs' }
          ]
        },
        {
          id: 'blush-pink',
          name: 'Blush Pink / Script',
          swatch: '#F2B8C6',
          images: [
            { src: 'assets/merch/socks-pink.webp', alt: 'Blush Pink knee-high baseball socks with Bed Stuy Sluggers script', view: 'Pink Pair' },
            { src: 'assets/merch/socks-all.webp', alt: 'All four Bed-Stuy Sluggers knee-high baseball sock designs', view: 'All 4 Designs' }
          ]
        }
      ],
      sizes: {
        youth: ['Youth S (Shoe 12–4)', 'Youth M (Shoe 4–7)'],
        adult: ['Adult M (Shoe 6–9)', 'Adult L (Shoe 9–13)']
      },
      personalization: null
    },

    // =========================================================================
    // PAGE 8: BASEBALL UNIFORMS (Team-Issued badge, browsable + optional Bag)
    // =========================================================================
    {
      id: 'uniform-cotton',
      name: 'Cotton Button-Front Uniform Kit',
      collections: ['uniforms'],
      section: 'team-uniforms',
      isCore: false,
      type: 'jerseys',
      audience: ['youth', 'adult'],
      price: 85,
      priceIsEstimate: true,
      status: 'available',
      badges: ['Team-Issued'],
      description: 'Classic solid and pinstripe cotton button-front jerseys paired with matching full-length baseball pants or knickers.',
      details: [
        'Available in White (Solid & Pinstripe), Gray (Solid & Pinstripe), and Navy (Solid & Pinstripe)',
        'Choice of full-length piped pants or knickers',
        'Nike RBI sleeve patch graphics',
        'Demo preview — team-issued uniform ordering details finalized each season'
      ],
      colors: [
        {
          id: 'white',
          name: 'White (Solid & Pinstripe)',
          swatch: '#F7F7F5',
          images: [
            { src: 'assets/merch/uniform-cotton-white.webp', alt: 'White solid and pinstripe cotton button-front baseball uniform with pants and knickers', view: 'White Kit' }
          ]
        },
        {
          id: 'gray',
          name: 'Gray (Solid & Pinstripe)',
          swatch: '#A6ABB2',
          images: [
            { src: 'assets/merch/uniform-cotton-gray.webp', alt: 'Gray solid and pinstripe cotton button-front baseball uniform with pants and knickers', view: 'Gray Kit' }
          ]
        },
        {
          id: 'navy',
          name: 'Navy (Solid & Pinstripe)',
          swatch: '#0C2340',
          images: [
            { src: 'assets/merch/uniform-cotton-navy.webp', alt: 'Navy solid and pinstripe cotton button-front baseball uniform with pants and knickers', view: 'Navy Kit' }
          ]
        }
      ],
      sizes: {
        youth: ['YS (Full Length)', 'YM (Full Length)', 'YL (Full Length)', 'YS (Knickers)', 'YM (Knickers)', 'YL (Knickers)'],
        adult: ['S (Full Length)', 'M (Full Length)', 'L (Full Length)', 'XL (Full Length)']
      },
      personalization: null
    },

    {
      id: 'uniform-bca',
      name: 'Breast Cancer Awareness Uniform Kit',
      collections: ['uniforms'],
      section: 'team-uniforms',
      isCore: false,
      type: 'jerseys',
      audience: ['youth', 'adult'],
      price: 90,
      priceIsEstimate: true,
      status: 'available',
      badges: ['Team-Issued', 'Special Edition'],
      description: 'Special-edition blush pink button-front Bed Stuy Sluggers jersey with pink ribbon and Play Ball RBI sleeves, paired with navy piped pants or knickers.',
      details: [
        'Blush pink button-front jersey with navy piping & script',
        'Pink awareness ribbon on left sleeve + RBI patch on right sleeve',
        'Navy baseball pants with pink side piping (Full Length or Knickers)',
        'Special awareness game-day edition'
      ],
      colors: [
        {
          id: 'pink-navy',
          name: 'Pink Jersey / Navy Pants',
          swatch: '#F2B8C6',
          images: [
            { src: 'assets/merch/uniform-bca-pink.webp', alt: 'Breast Cancer Awareness pink baseball jersey with navy full-length pants and knickers', view: 'Full Kit' }
          ]
        }
      ],
      sizes: {
        youth: ['YS (Full Length)', 'YM (Full Length)', 'YL (Full Length)', 'YS (Knickers)', 'YM (Knickers)', 'YL (Knickers)'],
        adult: ['S (Full Length)', 'M (Full Length)', 'L (Full Length)', 'XL (Full Length)']
      },
      personalization: null
    },

    {
      id: 'uniform-mesh-jersey',
      name: 'Two-Button Mesh Jersey (Sample #24)',
      collections: ['uniforms'],
      section: 'team-uniforms',
      isCore: false,
      type: 'jerseys',
      audience: ['youth', 'adult'],
      price: 48,
      priceIsEstimate: true,
      status: 'available',
      badges: ['Team-Issued'],
      description: 'Breathable two-button mesh game/tournament jersey with front & back numbering and RBI sleeve graphics in four team colorways.',
      details: [
        'Lightweight breathable athletic mesh',
        'Two-button placket with contrast neck & sleeve trim',
        'RBI sleeve graphics + front/back sample #24 layout',
        'Available in White, Gray, Navy, and Pink'
      ],
      colors: [
        {
          id: 'navy',
          name: 'Navy',
          swatch: '#0C2340',
          images: [
            { src: 'assets/merch/uniform-mesh-navy.webp', alt: 'Navy two-button mesh jersey with BS logo and number 24, front and back', view: 'Front & Back' }
          ]
        },
        {
          id: 'white',
          name: 'White',
          swatch: '#FFFFFF',
          images: [
            { src: 'assets/merch/uniform-mesh-white.webp', alt: 'White two-button mesh jersey with Sluggers script and number 24, front and back', view: 'Front & Back' }
          ]
        },
        {
          id: 'gray',
          name: 'Gray',
          swatch: '#A6ABB2',
          images: [
            { src: 'assets/merch/uniform-mesh-gray.webp', alt: 'Gray two-button mesh jersey with BED STUY SLUGGERS and number 24, front and back', view: 'Front & Back' }
          ]
        },
        {
          id: 'pink',
          name: 'Pink',
          swatch: '#F2B8C6',
          images: [
            { src: 'assets/merch/uniform-mesh-pink.webp', alt: 'Pink two-button mesh jersey with Bed Stuy Sluggers script and number 24, front and back', view: 'Front & Back' }
          ]
        }
      ],
      sizes: {
        youth: ['YXS', 'YS', 'YM', 'YL', 'YXL'],
        adult: ['S', 'M', 'L', 'XL', '2XL']
      },
      personalization: null
    },

    // =========================================================================
    // PAGE 10: EQUIPMENT & ACCESSORIES
    // =========================================================================
    {
      id: 'equip-carry-bag',
      name: 'Personalized Traditional Carry Bag',
      collections: ['equipment'],
      section: 'bags',
      isCore: false,
      type: 'bags-belts',
      audience: ['youth', 'adult'],
      price: 62,
      priceIsEstimate: true,
      status: 'available',
      badges: ['Customizable'],
      description: 'Heavy-duty navy duffel equipment carry bag with embroidered Bed-Stuy Sluggers script and optional custom player name above the logo.',
      details: [
        'Spacious main compartment fits helmet, glove, cleats, and batting gear',
        'Reinforced carry handles and removable padded shoulder strap',
        'Embroidered Bed-Stuy Sluggers crest + optional player name personalization'
      ],
      colors: [
        {
          id: 'navy',
          name: 'Navy',
          swatch: '#0C2340',
          images: [
            { src: 'assets/merch/equip-bag-carry.webp', alt: 'Navy Personalized Traditional Baseball Carry Bag with embroidered player name', view: 'Carry Bag' },
            { src: 'assets/merch/equip-bag-all.webp', alt: 'Full lineup of Bed-Stuy Sluggers personalized baseball equipment bags', view: 'Bag Lineup' }
          ]
        }
      ],
      sizes: {
        adult: ['Standard Equipment Size'],
        youth: ['Standard Equipment Size']
      },
      personalization: {
        type: 'name',
        label: 'Embroidered Name on Bag (Optional)',
        placeholder: 'e.g. MASON',
        priceAdd: 0,
        maxNameLength: 12
      }
    },

    {
      id: 'equip-roller-bag',
      name: 'Personalized Multi-Compartment Roller Bag',
      collections: ['equipment'],
      section: 'bags',
      isCore: false,
      type: 'bags-belts',
      audience: ['youth', 'adult'],
      price: 110,
      priceIsEstimate: true,
      status: 'available',
      badges: ['Customizable'],
      description: 'Wheeled dugout roller bag with telescoping handle, side bat sleeves, vented cleat compartment, and custom player name embroidery.',
      details: [
        'Heavy-duty wheels + telescoping pull handle for park walks',
        'Dual side bat sleeves and multi-compartment organization',
        'Custom player name embroidered across the top front panel'
      ],
      colors: [
        {
          id: 'navy',
          name: 'Navy',
          swatch: '#0C2340',
          images: [
            { src: 'assets/merch/equip-bag-roller.webp', alt: 'Navy Multi-Compartment Baseball Roller Bag personalized with ROMAN', view: 'Roller Bag' },
            { src: 'assets/merch/equip-bag-all.webp', alt: 'Full lineup of Bed-Stuy Sluggers personalized baseball equipment bags', view: 'Bag Lineup' }
          ]
        }
      ],
      sizes: {
        adult: ['Standard Roller'],
        youth: ['Standard Roller']
      },
      personalization: {
        type: 'name',
        label: 'Embroidered Name on Bag (Optional)',
        placeholder: 'e.g. ROMAN',
        priceAdd: 0,
        maxNameLength: 12
      }
    },

    {
      id: 'equip-youth-backpack',
      name: 'Personalized Youth Bat Backpack',
      collections: ['equipment'],
      section: 'bags',
      isCore: false,
      type: 'bags-belts',
      audience: ['youth'],
      price: 54,
      priceIsEstimate: true,
      status: 'available',
      badges: ['Customizable', 'Youth Favorite'],
      description: 'Easy-to-carry youth baseball backpack with dual side bat holsters, helmet pocket, and personalized player name patch.',
      details: [
        'Sized specifically for Tee-Ball through 12U players',
        'Dual mesh side bat sleeves + front glove/helmet compartment',
        'Padded shoulder straps and optional player name embroidery'
      ],
      colors: [
        {
          id: 'navy',
          name: 'Navy',
          swatch: '#0C2340',
          images: [
            { src: 'assets/merch/equip-bag-backpack.webp', alt: 'Navy Personalized Youth Baseball Bat Backpack personalized with CHASE', view: 'Backpack' },
            { src: 'assets/merch/equip-bag-all.webp', alt: 'Full lineup of Bed-Stuy Sluggers personalized baseball equipment bags', view: 'Bag Lineup' }
          ]
        }
      ],
      sizes: {
        youth: ['Youth One Size']
      },
      personalization: {
        type: 'name',
        label: 'Embroidered Name on Bag (Optional)',
        placeholder: 'e.g. CHASE',
        priceAdd: 0,
        maxNameLength: 12
      }
    },

    {
      id: 'equip-belt',
      name: 'Adjustable Baseball Belt',
      collections: ['equipment'],
      section: 'belts',
      isCore: false,
      type: 'bags-belts',
      audience: ['youth', 'adult'],
      price: 18,
      priceIsEstimate: true,
      status: 'available',
      badges: ['Game Day'],
      description: 'Stretch-elastic navy baseball belt with stitched leather tab stamped "BS Sluggers" and brushed nickel hardware.',
      details: [
        'Heavy-duty navy elastic webbing with sliding adjuster',
        'Genuine leather tab printed with white "BS Sluggers" script',
        'Available in Youth (1.25") and Adult (1.5") widths'
      ],
      colors: [
        {
          id: 'navy',
          name: 'Navy',
          swatch: '#0C2340',
          images: [
            { src: 'assets/merch/equip-belt-navy.webp', alt: 'Youth and Adult Navy Adjustable Baseball Belts with BS Sluggers leather tab', view: 'Youth & Adult' }
          ]
        }
      ],
      sizes: {
        youth: ['Youth Adjustable (18"–30")'],
        adult: ['Adult Adjustable (30"–46")']
      },
      personalization: null
    },

    // =========================================================================
    // PAGE 12: HEART OF A CHAMPION CITY EDITION
    // =========================================================================
    {
      id: 'city-fitted-cap',
      name: 'City Edition Fitted Cap',
      collections: ['city-edition'],
      section: 'city-headwear-jersey',
      isCore: false,
      type: 'hats',
      audience: ['adult', 'youth'],
      price: 40,
      priceIsEstimate: true,
      status: 'available',
      badges: ['City Edition'],
      description: 'Royal blue crown with vivid orange brim and button—choose Bed Stuy Script or BS Monogram front embroidery, finished with white Sluggers script on the back.',
      details: [
        'Royal blue structured crown with contrasting orange visor',
        'Two front styles: Bed Stuy Script or BS Monogram',
        'White Sluggers script embroidered on the back'
      ],
      colors: [
        {
          id: 'royal-script',
          name: 'Royal / Orange (Bed Stuy Script)',
          swatch: '#1559ED',
          images: [
            { src: 'assets/merch/city-cap-script-front.webp', alt: 'Royal Blue and Orange City Edition fitted cap with Bed Stuy script, front view', view: 'Script Front' },
            { src: 'assets/merch/city-cap-back.webp', alt: 'Royal Blue City Edition fitted cap with white Sluggers back embroidery', view: 'Back' }
          ]
        },
        {
          id: 'royal-bs',
          name: 'Royal / Orange (BS Monogram)',
          swatch: '#F96302',
          images: [
            { src: 'assets/merch/city-cap-bs-front.webp', alt: 'Royal Blue and Orange City Edition fitted cap with BS monogram, front view', view: 'BS Front' },
            { src: 'assets/merch/city-cap-back.webp', alt: 'Royal Blue City Edition fitted cap with white Sluggers back embroidery', view: 'Back' }
          ]
        }
      ],
      sizes: {
        youth: ['6 5/8', '6 3/4', '6 7/8'],
        adult: ['7', '7 1/8', '7 1/4', '7 3/8', '7 1/2', '7 5/8', '7 3/4']
      },
      personalization: null
    },

    {
      id: 'city-pom-beanie',
      name: 'City Edition Pom Beanie',
      collections: ['city-edition'],
      section: 'city-headwear-jersey',
      isCore: false,
      type: 'hats',
      audience: ['adult', 'youth'],
      price: 28,
      priceIsEstimate: true,
      status: 'available',
      badges: ['City Edition'],
      description: 'Royal blue and orange striped pom knit beanie with orange-trimmed BS monogram on front and Sluggers script on the back cuff.',
      details: [
        'Two-tone royal blue & orange knit pom',
        'Embroidered BS monogram on front cuff, Sluggers on back cuff',
        'Warm stretch knit, one size fits most'
      ],
      colors: [
        {
          id: 'royal-orange',
          name: 'Royal Blue & Orange',
          swatch: '#1559ED',
          images: [
            { src: 'assets/merch/city-beanie-front.webp', alt: 'Royal Blue and Orange City Edition pom beanie with BS monogram, front view', view: 'Front' },
            { src: 'assets/merch/city-beanie-back.webp', alt: 'Royal Blue and Orange City Edition pom beanie with Sluggers embroidery, back view', view: 'Back' }
          ]
        }
      ],
      sizes: {
        adult: ['One Size'],
        youth: ['One Size']
      },
      personalization: null
    },

    {
      id: 'city-jersey-11',
      name: 'City Edition No. 11 Baseball Jersey',
      collections: ['city-edition'],
      section: 'city-headwear-jersey',
      isCore: false,
      type: 'jerseys',
      audience: ['adult', 'youth'],
      price: 74,
      priceIsEstimate: true,
      status: 'available',
      badges: ['City Edition', 'Limited'],
      description: 'Button-front cotton twill City Edition jersey in Brooklyn royal blue with orange & white piping and embroidered Bed Stuy script & No. 11.',
      details: [
        'Full button-front heavyweight cotton twill',
        'Orange & white contrast trim along placket, collar, and sleeves',
        'Embroidered Bed Stuy script + front & back No. 11'
      ],
      colors: [
        {
          id: 'royal-orange',
          name: 'Royal Blue & Orange',
          swatch: '#1559ED',
          images: [
            { src: 'assets/merch/city-jersey-front.webp', alt: 'Royal Blue and Orange City Edition No. 11 baseball jersey, front view', view: 'Front' },
            { src: 'assets/merch/city-jersey-back.webp', alt: 'Royal Blue and Orange City Edition No. 11 baseball jersey, back view', view: 'Back' }
          ]
        }
      ],
      sizes: {
        youth: ['YS', 'YM', 'YL', 'YXL'],
        adult: ['S', 'M', 'L', 'XL', '2XL', '3XL']
      },
      personalization: null
    },

    {
      id: 'city-tee-bs',
      name: 'City Edition BS Monogram Tee',
      collections: ['city-edition'],
      section: 'city-tees',
      isCore: false,
      type: 'tees',
      audience: ['adult', 'youth'],
      price: 30,
      priceIsEstimate: true,
      status: 'available',
      badges: ['City Edition'],
      description: 'City Edition BS Sluggers monogram tee—choose Royal Blue ("The Heart of Champions" heart back) or White ("Bed Stuy and Pride of it!" back).',
      details: [
        'Front: Orange & blue BS Sluggers monogram graphic',
        'Royal Blue back: "The Heart of Champions" graphic',
        'White back: "Bed Stuy and Pride of it!" graphic'
      ],
      colors: [
        {
          id: 'royal-blue',
          name: 'Royal Blue ("Heart of Champions")',
          swatch: '#1559ED',
          images: [
            { src: 'assets/merch/city-tee-royal-bs-front.webp', alt: 'Royal Blue City Edition BS Monogram Tee, front view', view: 'Front' },
            { src: 'assets/merch/city-tee-royal-bs-back.webp', alt: 'Royal Blue City Edition Tee back reading The Heart of Champions', view: 'Back' }
          ]
        },
        {
          id: 'white',
          name: 'White ("Bed Stuy and Pride of it!")',
          swatch: '#FFFFFF',
          images: [
            { src: 'assets/merch/city-tee-white-bs-front.webp', alt: 'White City Edition BS Monogram Tee, front view', view: 'Front' },
            { src: 'assets/merch/city-tee-white-bs-back.webp', alt: 'White City Edition Tee back reading Bed Stuy and Pride of it', view: 'Back' }
          ]
        }
      ],
      sizes: {
        youth: ['YS', 'YM', 'YL', 'YXL'],
        adult: ['S', 'M', 'L', 'XL', '2XL', '3XL']
      },
      personalization: null
    },

    {
      id: 'city-tee-script',
      name: 'City Edition Sleeve Script Tee',
      collections: ['city-edition'],
      section: 'city-tees',
      isCore: false,
      type: 'tees',
      audience: ['adult', 'youth'],
      price: 30,
      priceIsEstimate: true,
      status: 'available',
      badges: ['City Edition'],
      description: 'Royal blue City Edition tee with orange Bed Stuy chest & sleeve script and "Say it loud, I\'m from Bed Stuy and I\'m Proud" on the back.',
      details: [
        'Front: Orange Bed Stuy script + Sluggers sleeve print',
        'Back: "Say it loud, I\'m from Bed Stuy and I\'m Proud"',
        '100% soft combed cotton'
      ],
      colors: [
        {
          id: 'royal-blue',
          name: 'Royal Blue',
          swatch: '#1559ED',
          images: [
            { src: 'assets/merch/city-tee-royal-script-front.webp', alt: 'Royal Blue City Edition Bed Stuy Sleeve Script Tee, front view', view: 'Front' },
            { src: 'assets/merch/city-tee-royal-script-back.webp', alt: 'Royal Blue City Edition Tee back reading Say it loud I am from Bed Stuy and I am Proud', view: 'Back' }
          ]
        }
      ],
      sizes: {
        youth: ['YS', 'YM', 'YL', 'YXL'],
        adult: ['S', 'M', 'L', 'XL', '2XL', '3XL']
      },
      personalization: null
    },

    {
      id: 'city-hoodie-bs',
      name: 'City Edition BS Monogram Hoodie — "We Build Champions"',
      collections: ['city-edition'],
      section: 'city-hoodies',
      isCore: false,
      type: 'hoodies',
      audience: ['adult', 'youth'],
      price: 58,
      priceIsEstimate: true,
      status: 'available',
      badges: ['City Edition'],
      description: 'Royal blue City Edition pullover hoodie with orange BS Sluggers monogram on front and "We Build Champions" on the back.',
      details: [
        'Front: Orange-trimmed BS Sluggers monogram',
        'Back: "We Build Champions"',
        'Midweight brushed fleece with kangaroo pocket'
      ],
      colors: [
        {
          id: 'royal-blue',
          name: 'Royal Blue',
          swatch: '#1559ED',
          images: [
            { src: 'assets/merch/city-hoodie-bs-front.webp', alt: 'Royal Blue City Edition BS Monogram Hoodie, front view', view: 'Front' },
            { src: 'assets/merch/city-hoodie-bs-back.webp', alt: 'Royal Blue City Edition Hoodie back reading We Build Champions', view: 'Back' }
          ]
        }
      ],
      sizes: {
        youth: ['YS', 'YM', 'YL', 'YXL'],
        adult: ['S', 'M', 'L', 'XL', '2XL']
      },
      personalization: null
    },

    {
      id: 'city-hoodie-script',
      name: 'City Edition Sleeve Script Hoodie — "We Own This"',
      collections: ['city-edition'],
      section: 'city-hoodies',
      isCore: false,
      type: 'hoodies',
      audience: ['adult', 'youth'],
      price: 58,
      priceIsEstimate: true,
      status: 'available',
      badges: ['City Edition'],
      description: 'Royal blue City Edition fleece hoodie with orange Bed Stuy chest & sleeve script and bold "We Own This" back print.',
      details: [
        'Front: Orange Bed Stuy script + Sluggers sleeve print',
        'Back: "We Own This"',
        'Warm cotton-poly fleece for cool Brooklyn nights'
      ],
      colors: [
        {
          id: 'royal-blue',
          name: 'Royal Blue',
          swatch: '#1559ED',
          images: [
            { src: 'assets/merch/city-hoodie-script-front.webp', alt: 'Royal Blue City Edition Sleeve Script Hoodie, front view', view: 'Front' },
            { src: 'assets/merch/city-hoodie-script-back.webp', alt: 'Royal Blue City Edition Hoodie back reading We Own This', view: 'Back' }
          ]
        }
      ],
      sizes: {
        youth: ['YS', 'YM', 'YL', 'YXL'],
        adult: ['S', 'M', 'L', 'XL', '2XL']
      },
      personalization: null
    },

    // =========================================================================
    // PAGE 13: JACKIE ROBINSON COLLECTION (Special Edition)
    // =========================================================================
    {
      id: 'jr-tribute-jersey',
      name: 'Jackie Robinson #42 Tribute Jersey',
      collections: ['jackie-robinson'],
      section: 'jr-jersey-cap',
      isCore: false,
      type: 'jerseys',
      audience: ['adult', 'youth'],
      price: 78,
      priceIsEstimate: true,
      status: 'available',
      badges: ['Special Edition'],
      description: 'Brooklyn tribute baseball jersey honoring #42 with Bed Stuy Jackie Robinson Edition front script, Sluggers sleeve accents, and embroidered ROBINSON 42 on the back.',
      details: [
        'Available in Brooklyn Baby Blue and Vintage Heather Gray',
        'Front: Bed Stuy script + #42 + Jackie Robinson Edition detail',
        'Back: Sewn/embroidered ROBINSON and iconic #42',
        'Special Edition tribute preview'
      ],
      colors: [
        {
          id: 'baby-blue',
          name: 'Baby Blue',
          swatch: '#89BCE8',
          images: [
            { src: 'assets/merch/jr-jersey-blue-front.webp', alt: 'Baby Blue Jackie Robinson #42 Tribute Baseball Jersey, front view', view: 'Front' },
            { src: 'assets/merch/jr-jersey-blue-back.webp', alt: 'Baby Blue Jackie Robinson #42 Tribute Baseball Jersey back reading ROBINSON 42', view: 'Back' }
          ]
        },
        {
          id: 'heather-gray',
          name: 'Heather Gray',
          swatch: '#B4B7BC',
          images: [
            { src: 'assets/merch/jr-jersey-gray-front.webp', alt: 'Heather Gray Jackie Robinson #42 Tribute Baseball Jersey, front view', view: 'Front' },
            { src: 'assets/merch/jr-jersey-gray-back.webp', alt: 'Heather Gray Jackie Robinson #42 Tribute Baseball Jersey back reading ROBINSON 42', view: 'Back' }
          ]
        }
      ],
      sizes: {
        youth: ['YS', 'YM', 'YL', 'YXL'],
        adult: ['S', 'M', 'L', 'XL', '2XL', '3XL']
      },
      personalization: null
    },

    {
      id: 'jr-fitted-cap',
      name: 'Jackie Robinson #42 Tribute Fitted Cap',
      collections: ['jackie-robinson'],
      section: 'jr-jersey-cap',
      isCore: false,
      type: 'hats',
      audience: ['adult', 'youth'],
      price: 42,
      priceIsEstimate: true,
      status: 'available',
      badges: ['Special Edition'],
      description: 'Baby blue crown with contrasting navy brim, embroidered Bed Stuy Jackie Robinson Edition front script, and #42 stitched on the back.',
      details: [
        'Baby blue structured crown with deep navy flat brim',
        'Front: Navy Bed Stuy script + Jackie Robinson Edition',
        'Back: Embroidered navy #42'
      ],
      colors: [
        {
          id: 'baby-blue-navy',
          name: 'Baby Blue / Navy Brim',
          swatch: '#89BCE8',
          images: [
            { src: 'assets/merch/jr-cap-front.webp', alt: 'Baby Blue and Navy Jackie Robinson Tribute Fitted Cap, front view', view: 'Front' },
            { src: 'assets/merch/jr-cap-back.webp', alt: 'Baby Blue Jackie Robinson Tribute Fitted Cap back with embroidered 42', view: 'Back' }
          ]
        }
      ],
      sizes: {
        youth: ['6 5/8', '6 3/4', '6 7/8'],
        adult: ['7', '7 1/8', '7 1/4', '7 3/8', '7 1/2', '7 5/8', '7 3/4']
      },
      personalization: null
    },

    {
      id: 'jr-tee-blue',
      name: 'Jackie Robinson #42 Tribute Tee (Baby Blue)',
      collections: ['jackie-robinson'],
      section: 'jr-tees',
      isCore: false,
      type: 'tees',
      audience: ['adult', 'youth'],
      price: 32,
      priceIsEstimate: true,
      status: 'available',
      badges: ['Special Edition'],
      description: 'Baby blue #42 tribute tee in Sluggers Sleeve or Plain Sleeve style, featuring the quote "I did it so you would not have to go through that!" on the back.',
      details: [
        'Front: Bed Stuy Jackie Robinson Edition + #42',
        'Back: "I did it so you would not have to go through that!"',
        'Choose Sluggers Sleeve print or clean Plain Sleeve'
      ],
      colors: [
        {
          id: 'sluggers-sleeve',
          name: 'Baby Blue (Sluggers Sleeve)',
          swatch: '#89BCE8',
          images: [
            { src: 'assets/merch/jr-tee-blue-sleeve-front.webp', alt: 'Baby Blue Jackie Robinson #42 Tee with Sluggers sleeve print, front view', view: 'Front' },
            { src: 'assets/merch/jr-tee-blue-back.webp', alt: 'Baby Blue Jackie Robinson Tee back quote', view: 'Back' }
          ]
        },
        {
          id: 'plain-sleeve',
          name: 'Baby Blue (Plain Sleeve)',
          swatch: '#A7CEF0',
          images: [
            { src: 'assets/merch/jr-tee-blue-plain-front.webp', alt: 'Baby Blue Jackie Robinson #42 Tee with plain sleeve, front view', view: 'Front' },
            { src: 'assets/merch/jr-tee-blue-back.webp', alt: 'Baby Blue Jackie Robinson Tee back quote', view: 'Back' }
          ]
        }
      ],
      sizes: {
        youth: ['YS', 'YM', 'YL', 'YXL'],
        adult: ['S', 'M', 'L', 'XL', '2XL', '3XL']
      },
      personalization: null
    },

    {
      id: 'jr-tee-gray',
      name: 'Jackie Robinson #42 Legacy Tee (Heather Gray)',
      collections: ['jackie-robinson'],
      section: 'jr-tees',
      isCore: false,
      type: 'tees',
      audience: ['adult', 'youth'],
      price: 32,
      priceIsEstimate: true,
      status: 'available',
      badges: ['Special Edition'],
      description: 'Heather gray #42 tribute tee featuring Jackie Robinson\'s quote: "I don\'t think it matters what I believe, only what I do" on the back.',
      details: [
        'Front: Bed Stuy Jackie Robinson Edition + #42 + Sluggers sleeve',
        'Back: "I don\'t think it matters what I believe, only what I do" – Jackie Robinson',
        'Soft heather gray cotton-blend tee'
      ],
      colors: [
        {
          id: 'heather-gray',
          name: 'Heather Gray',
          swatch: '#B4B7BC',
          images: [
            { src: 'assets/merch/jr-tee-gray-front.webp', alt: 'Heather Gray Jackie Robinson #42 Legacy Tee, front view', view: 'Front' },
            { src: 'assets/merch/jr-tee-gray-back.webp', alt: 'Heather Gray Jackie Robinson Tee back quote', view: 'Back' }
          ]
        }
      ],
      sizes: {
        youth: ['YS', 'YM', 'YL', 'YXL'],
        adult: ['S', 'M', 'L', 'XL', '2XL', '3XL']
      },
      personalization: null
    },

    {
      id: 'jr-hoodie',
      name: 'Jackie Robinson #42 Tribute Hoodie',
      collections: ['jackie-robinson'],
      section: 'jr-hoodies',
      isCore: false,
      type: 'hoodies',
      audience: ['adult', 'youth'],
      price: 60,
      priceIsEstimate: true,
      status: 'available',
      badges: ['Special Edition'],
      description: 'Special Edition #42 fleece hoodie—Baby Blue features "All I ask is that you respect me as a human being" and Heather Gray features "A life isn\'t significant except for its impact on others\' lives."',
      details: [
        'Front: Bed Stuy Jackie Robinson Edition + #42 + Sluggers sleeve',
        'Baby Blue back: "All I ask is that you respect me as a human being" – Jackie Robinson',
        'Heather Gray back: "A life isn\'t significant except for its impact on others\' lives" – Jackie Robinson'
      ],
      colors: [
        {
          id: 'baby-blue',
          name: 'Baby Blue ("Respect me as a human being")',
          swatch: '#89BCE8',
          images: [
            { src: 'assets/merch/jr-hoodie-blue-front.webp', alt: 'Baby Blue Jackie Robinson #42 Tribute Hoodie, front view', view: 'Front' },
            { src: 'assets/merch/jr-hoodie-blue-back.webp', alt: 'Baby Blue Jackie Robinson Hoodie back quote', view: 'Back' }
          ]
        },
        {
          id: 'heather-gray',
          name: 'Heather Gray ("Impact on others\' lives")',
          swatch: '#B4B7BC',
          images: [
            { src: 'assets/merch/jr-hoodie-gray-front.webp', alt: 'Heather Gray Jackie Robinson #42 Tribute Hoodie, front view', view: 'Front' },
            { src: 'assets/merch/jr-hoodie-gray-back.webp', alt: 'Heather Gray Jackie Robinson Hoodie back quote', view: 'Back' }
          ]
        }
      ],
      sizes: {
        youth: ['YS', 'YM', 'YL', 'YXL'],
        adult: ['S', 'M', 'L', 'XL', '2XL']
      },
      personalization: null
    },

    // =========================================================================
    // PAGE 14: BABY BED STUY SLUGGERS EDITION
    // =========================================================================
    {
      id: 'baby-onesie',
      name: 'Bed Stuy Baby Graphic Onesie',
      collections: ['baby'],
      section: 'baby-onesies',
      isCore: false,
      type: 'baby',
      audience: ['baby'],
      price: 22,
      priceIsEstimate: true,
      status: 'available',
      badges: ['Baby Edition'],
      description: 'Ultra-soft combed cotton infant bodysuit with lap shoulders, three-snap bottom, BS Sluggers sleeve mark, and four playful Brooklyn baseball graphics.',
      details: [
        '100% combed ring-spun infant cotton with reinforced 3-snap closure',
        'White: "I\'m a Bed Stuy Baby" with red baseball stitch',
        'Navy: "I love baseball more than my pacifier"',
        'Blush Pink: "I hit dingers"',
        'Heather Gray: "All I want to be is a Bed Stuy Slugger when I Grow up"'
      ],
      colors: [
        {
          id: 'white-bedstuy-baby',
          name: 'White ("I\'m a Bed Stuy Baby")',
          swatch: '#FFFFFF',
          images: [
            { src: 'assets/merch/baby-onesie-white.webp', alt: 'White infant onesie reading I am a Bed Stuy Baby', view: 'White' }
          ]
        },
        {
          id: 'navy-pacifier',
          name: 'Navy ("More than my pacifier")',
          swatch: '#0C2340',
          images: [
            { src: 'assets/merch/baby-onesie-navy.webp', alt: 'Navy infant onesie reading I love baseball more than my pacifier', view: 'Navy' }
          ]
        },
        {
          id: 'pink-dingers',
          name: 'Blush Pink ("I hit dingers")',
          swatch: '#F2B8C6',
          images: [
            { src: 'assets/merch/baby-onesie-pink.webp', alt: 'Blush Pink infant onesie reading I hit dingers', view: 'Blush Pink' }
          ]
        },
        {
          id: 'gray-grow-up',
          name: 'Heather Gray ("When I Grow up")',
          swatch: '#B4B7BC',
          images: [
            { src: 'assets/merch/baby-onesie-gray.webp', alt: 'Heather Gray infant onesie reading All I want to be is a Bed Stuy Slugger when I Grow up', view: 'Heather Gray' }
          ]
        }
      ],
      sizes: {
        baby: ['0–3M', '3–6M', '6–12M', '12–18M', '18–24M']
      },
      personalization: null
    },

    {
      id: 'baby-bib',
      name: 'Bed Stuy Baby Baseball Bib',
      collections: ['baby'],
      section: 'baby-bibs',
      isCore: false,
      type: 'baby',
      audience: ['baby'],
      price: 16,
      priceIsEstimate: true,
      status: 'available',
      badges: ['Baby Edition'],
      description: 'Soft absorbent infant bib trimmed with BS Sluggers collar tape and red baseball stitch graphics—available in three designs.',
      details: [
        'Double-layer soft cotton interlock with gentle hook-and-loop closure',
        'Heather Gray: "I love baseball more than a pacifier"',
        'Blush Pink: "I love my parents and baseballs!"',
        'White / Navy Trim: "I was born in Bed Stuy... were you?"'
      ],
      colors: [
        {
          id: 'gray-pacifier',
          name: 'Heather Gray ("More than a pacifier")',
          swatch: '#B4B7BC',
          images: [
            { src: 'assets/merch/baby-bib-gray.webp', alt: 'Heather Gray baby bib reading I love baseball more than a pacifier', view: 'Heather Gray' }
          ]
        },
        {
          id: 'pink-parents',
          name: 'Blush Pink ("Parents and baseballs!")',
          swatch: '#F2B8C6',
          images: [
            { src: 'assets/merch/baby-bib-pink.webp', alt: 'Blush Pink baby bib reading I love my parents and baseballs', view: 'Blush Pink' }
          ]
        },
        {
          id: 'white-born-bedstuy',
          name: 'White / Navy ("Born in Bed Stuy")',
          swatch: '#FFFFFF',
          images: [
            { src: 'assets/merch/baby-bib-white.webp', alt: 'White and Navy baby bib reading I was born in Bed Stuy were you', view: 'White / Navy' }
          ]
        }
      ],
      sizes: {
        baby: ['One Size (Infant)']
      },
      personalization: null
    }
  ],

  // Existing 8 WooCommerce items preserved in "Current Fan Favorites" below the new collections
  legacyFavorites: [
    {
      id: 'hitters-tee',
      name: '"I Only Raise Hitters" Unisex Jersey Tee',
      price: 25,
      badge: 'Parent Favorite',
      category: 'Fan Gear',
      img: 'https://www.bedstuysluggers.org/wp-content/uploads/2024/06/18102-58-300x300.jpg',
      sizes: ['S', 'M', 'L', 'XL', '2XL'],
      checkoutUrl: 'https://www.bedstuysluggers.org/shop/'
    },
    {
      id: 'baseball-mom-crew',
      name: 'Bed-Stuy Sluggers "Baseball Mom" Crewneck Sweatshirt',
      price: 37,
      badge: 'Cozy Fleece',
      category: 'Fan Gear',
      img: 'https://www.bedstuysluggers.org/wp-content/uploads/2024/06/25456-300x300.jpg',
      sizes: ['S', 'M', 'L', 'XL', '2XL'],
      checkoutUrl: 'https://www.bedstuysluggers.org/shop/'
    },
    {
      id: 'baseball-dad-tee',
      name: 'Bed-Stuy Sluggers "Baseball Dad" Short Sleeve Tee',
      price: 25,
      badge: 'Sideline Classic',
      category: 'Fan Gear',
      img: 'https://www.bedstuysluggers.org/wp-content/uploads/2024/06/18086-58-300x300.jpg',
      sizes: ['S', 'M', 'L', 'XL', '2XL'],
      checkoutUrl: 'https://www.bedstuysluggers.org/shop/'
    },
    {
      id: 'aunty-tee',
      name: 'Bed-Stuy Sluggers "Baseball Aunty & Uncle" Tee',
      price: 25,
      badge: 'Family Pride',
      category: 'Fan Gear',
      img: 'https://www.bedstuysluggers.org/wp-content/uploads/2024/06/18086-116-300x300.jpg',
      sizes: ['S', 'M', 'L', 'XL', '2XL'],
      checkoutUrl: 'https://www.bedstuysluggers.org/shop/'
    },
    {
      id: 'classic-grey-tee',
      name: 'Bed-Stuy Sluggers Classic Grey Logo Tee',
      price: 25,
      badge: 'Official Logo',
      category: 'Fan Gear',
      img: 'https://www.bedstuysluggers.org/wp-content/uploads/2023/12/Bedstuy_sluggers_T_Shirt_Grey_Main-300x300.jpeg',
      sizes: ['YS', 'YM', 'YL', 'S', 'M', 'L', 'XL'],
      checkoutUrl: 'https://www.bedstuysluggers.org/shop/'
    },
    {
      id: 'icons-tee',
      name: 'Bed-Stuy Sluggers "Icons" Unisex Tee',
      price: 30,
      badge: 'Brooklyn Edition',
      category: 'Fan Gear',
      img: 'https://www.bedstuysluggers.org/wp-content/uploads/2024/06/18094-300x300.jpg',
      sizes: ['S', 'M', 'L', 'XL', '2XL'],
      checkoutUrl: 'https://www.bedstuysluggers.org/shop/'
    },
    {
      id: 'ceramic-mug',
      name: 'Bed-Stuy Sluggers 11oz Ceramic Coffee Mug',
      price: 15,
      badge: 'Morning Games',
      category: 'Mugs & Gear',
      img: 'https://www.bedstuysluggers.org/wp-content/uploads/2024/06/65216-300x300.jpg',
      sizes: ['11oz'],
      checkoutUrl: 'https://www.bedstuysluggers.org/shop/'
    },
    {
      id: 'kids-sunglasses',
      name: 'Youth Baseball Sunglasses (3-Pack • Ages 6–14)',
      price: 18,
      badge: 'Equipment List',
      category: 'Mugs & Gear',
      img: 'https://www.bedstuysluggers.org/wp-content/uploads/2025/04/3PACK-Kids-Sunglasses-for-6-14-Boys-Girls-300x300.jpg',
      sizes: ['Youth 3-Pack'],
      checkoutUrl: 'https://www.bedstuysluggers.org/shop/'
    }
  ]
};
