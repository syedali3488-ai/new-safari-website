/* ==========================================================================
   RED CAMEL DESERT SAFARI DUBAI - INTERACTIVE JAVASCRIPT ENGINE
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. CURRENCY CONVERSION CONFIGURATION
// --------------------------------------------------------------------------
const CURRENCIES = {
  AED: { symbol: 'AED', rate: 1.0, prefix: false, label: 'Dirham' },
  USD: { symbol: '$', rate: 0.272, prefix: true, label: 'US Dollar' },
  EUR: { symbol: '€', rate: 0.251, prefix: true, label: 'Euro' },
  GBP: { symbol: '£', rate: 0.215, prefix: true, label: 'British Pound' },
  SAR: { symbol: 'SAR', rate: 1.02, prefix: false, label: 'Saudi Riyal' },
  INR: { symbol: '₹', rate: 22.8, prefix: true, label: 'Indian Rupee' }
};

let currentCurrency = 'AED';

function formatPrice(aedPrice) {
  const curr = CURRENCIES[currentCurrency];
  const converted = Math.round(aedPrice * curr.rate);
  if (curr.prefix) {
    return `${curr.symbol}${converted.toLocaleString()}`;
  }
  return `${converted.toLocaleString()} ${curr.symbol}`;
}

// --------------------------------------------------------------------------
// 2. PACKAGES DATASET (Enriched Inclusions & Sorted Ascending by Price)
// --------------------------------------------------------------------------
const PACKAGES = [
  {
    id: 'selfdrive-standard',
    title: 'Self-Drive Standard Pass',
    category: 'selfdrive',
    badge: 'Self-Drive',
    featured: false,
    priceAED: 45,
    img: 'assets/images/pkg_bbq_show.jpg',
    subtitle: 'Direct Camp Entry with Your Own Vehicle',
    duration: 'Camp Access (6:00 PM - 9:00 PM)',
    pickup: 'Self Drive to Camp Location',
    inclusions: [
      'Direct entry pass to desert camp in your own vehicle (Sedan or 4x4 accessible)',
      'Free designated desert camp parking area with security',
      'Traditional Arabic welcome with dates & hot Gahwa (Arabic coffee)',
      '5-Star Bedouin BBQ Buffet Dinner (Separate Veg & Non-Veg sections)',
      'Unlimited soft drinks, chilled mineral water, tea & instant coffee',
      'Live Stage Performances: Tanoura Dance & Thrilling Fire Show',
      'Open access to central carpeted seating area & Bedouin lounge',
      'Traditional Henna hand tattoo painting station',
      'Sunset viewing point access over the desert dunes',
      'On-site camp washroom & prayer room facilities'
    ]
  },
  {
    id: 'selfdrive-premium',
    title: 'Self-Drive Premium Pass',
    category: 'selfdrive',
    badge: 'Self-Drive',
    featured: false,
    priceAED: 69,
    img: 'assets/images/itin_welcome.jpg',
    subtitle: 'Self-Drive Camp Entry + Priority Majlis Seating',
    duration: 'Camp Access (5:30 PM - 9:30 PM)',
    pickup: 'Self Drive to Camp Location',
    inclusions: [
      'Direct entry pass to premium desert camp in your own vehicle',
      'Reserved designated parking close to main camp entrance',
      'Priority Majlis cushion seating section with prime stage views',
      'Welcome Arabic Gahwa coffee, dates & fresh mint lemonade',
      'Full 5-Star Live Grill BBQ Buffet (Kebabs, Chicken Tikka, Hummus, Biryani & Sweets)',
      'Unlimited soft drinks, chilled mineral water, Arabic tea & coffee',
      'Live Stage Shows: Tanoura Dance, Belly Dance & Fire Show',
      'Complimentary short Camel Ride session inside camp perimeter',
      'Complimentary Henna tattoo painting for adults & children',
      'Traditional Arabic costume photography station (Kandura & Abaya)',
      'Open access to desert sandboarding slopes near camp'
    ]
  },
  {
    id: 'selfdrive-vip',
    title: 'Self-Drive VIP Pass',
    category: 'selfdrive',
    badge: 'Self-Drive VIP',
    featured: false,
    priceAED: 79,
    img: 'assets/images/gal_sandboarding.jpg',
    subtitle: 'Self-Drive Entry + Reserved Table & Waiter Service',
    duration: 'Camp Access (5:30 PM - 9:30 PM)',
    pickup: 'Self Drive to Camp Location',
    inclusions: [
      'Direct VIP entry pass with reserved priority parking',
      'Reserved VIP Elevated Carpeted Table with dedicated personal waiter service',
      'Exclusive VIP Live Grill & Gourmet Buffet served directly at your table',
      'Royal Falconry photo opportunity (Hold live falcon with traditional glove)',
      'Unlimited premium mocktails, soft drinks, Arabic tea & fresh juices',
      'Priority front-row table seating for all 3 Live Stage Shows (Tanoura, Fire, Belly Dance)',
      'Dedicated VIP Shisha table service (Multiple flavors available)',
      'Unlimited Camel Rides & Henna body art',
      'Traditional Arabic dress photo session',
      'Luxury carpeted Majlis lounge access with private washroom facilities'
    ]
  },
  {
    id: 'evening-standard',
    title: 'Evening Standard Desert Safari',
    category: 'evening',
    badge: 'Budget Choice',
    featured: false,
    priceAED: 89,
    img: 'assets/images/pkg_standard.jpg',
    subtitle: 'Essential Desert Safari & BBQ Dinner Pass',
    duration: '6.5 Hours (2:30 PM - 9:30 PM)',
    pickup: 'Pickup: 2:30–3:30 PM | Return: 9:00–9:30 PM',
    inclusions: [
      'Desert Pickup & Drop-off',
      '4×4 Dune Bashing',
      'Sunset Experience',
      'Camel Ride',
      'Sandboarding',
      'Desert Photography',
      'Traditional Desert Camp',
      'Traditional Costume Photography',
      'Henna for Ladies & Kids',
      'Shared Sheesha Area',
      'BBQ Dinner — Vegetarian & Non-Vegetarian',
      'Unlimited Soft Drinks & Mineral Water',
      'Tea & Coffee',
      'Tanoura Show',
      'Belly Dance Show',
      'Fire Show'
    ]
  },
  {
    id: 'evening-premium',
    title: 'Evening Premium Desert Safari',
    category: 'evening',
    badge: '★ Best Seller',
    featured: true,
    priceAED: 129,
    img: 'assets/images/hero_desert.jpg',
    subtitle: 'Full 6-Hour Lahbab Red Dune Experience & BBQ',
    duration: '6.5 Hours (2:30 PM - 9:30 PM)',
    pickup: 'Pickup: 2:30–3:30 PM | Return: 9:00–9:30 PM',
    inclusions: [
      'Desert Pickup & Drop-off',
      '4×4 Dune Bashing',
      'Sunset Experience',
      'Premium Desert safari Camp',
      'Premium Settings',
      'Camel Ride',
      'Sandboarding',
      'Desert Photography',
      'Traditional Desert Camp',
      'Traditional Costume Photography',
      'Henna for Ladies & Kids',
      'Shared Sheesha Area',
      'BBQ Dinner — Vegetarian & Non-Vegetarian',
      'Unlimited Soft Drinks & Mineral Water',
      'Tea & Coffee',
      'Tanoura Show',
      'Belly Dance Show',
      'Fire Show'
    ]
  },
  {
    id: 'evening-vip',
    title: 'Evening VIP Luxury Desert Safari',
    category: 'vip',
    badge: '👑 VIP Experience',
    featured: false,
    priceAED: 349,
    img: 'assets/images/pkg_vip.jpg',
    subtitle: 'VIP Reserved Table Service & Extended Dune Bashing',
    duration: '6 Hours (3:00 PM - 9:30 PM)',
    pickup: 'VIP 4x4 SUV Hotel Pickup',
    inclusions: [
      'VIP Door-to-Door Pickup in Luxury 4x4 SUV (Toyota Land Cruiser / Nissan Patrol)',
      '35+ Minutes Extended Thrill Red Dune Bashing across deep desert routes',
      'Reserved VIP Elevated Carpeted Table with dedicated personal waiter',
      'Gourmet 5-Star Live Grill & Seafood Upgrade served directly to your VIP table',
      'Royal Falconry experience (Photos holding live trained desert falcon)',
      'Unlimited premium mocktails, fresh juices, soft drinks, tea & coffee',
      'Dedicated VIP Shisha table service with customized tobacco flavors',
      'Priority front-row stage view for all Live Shows (Tanoura, Fire, Belly Dance)',
      'Extended Camel Rides & unlimited elaborate Henna tattoo art',
      'Arabic traditional royal costume photo session',
      'Luxury private VIP washrooms & air-conditioned lounge access'
    ]
  },
  {
    id: 'combo-quad-safari',
    title: 'Quad Bike + Evening Safari Combo',
    category: 'combos',
    badge: '🔥 Top Thrill',
    featured: false,
    priceAED: 299,
    img: 'assets/images/pkg_quad.jpg',
    subtitle: '30-Min Open Desert Quad Biking + Complete Evening Tour',
    duration: '6.5 Hours (3:00 PM - 9:30 PM)',
    pickup: 'Free Hotel Pickup Included',
    inclusions: [
      'Quad Biking Experience',
      'Desert Pickup & Drop-off',
      '4×4 Dune Bashing',
      'Sunset Experience',
      'Camel Ride',
      'Sandboarding',
      'Desert Photography',
      'Traditional Desert Camp',
      'Traditional Costume Photography',
      'Henna for Ladies & Kids',
      'Shared Sheesha Area',
      'BBQ Dinner — Vegetarian & Non-Vegetarian',
      'Unlimited Soft Drinks & Mineral Water',
      'Tea & Coffee',
      'Tanoura Show',
      'Belly Dance Show',
      'Fire Show'
    ]
  },
  {
    id: 'birthday-celebration',
    title: 'Birthday Celebration Desert Safari',
    category: 'birthday',
    badge: '🎉 Special Event',
    featured: false,
    priceAED: 699,
    pricingType: 'per_tour',
    priceUnit: '/ package (2 guests)',
    img: 'assets/images/vip_camp.jpg',
    subtitle: 'Customized Birthday Camp Setup, Fresh Cake & VIP Service',
    duration: '6 Hours (3:00 PM - 9:30 PM)',
    pickup: 'Free 4x4 SUV Hotel Pickup & Drop',
    inclusions: [
      'Desert Pickup & Drop-off',
      '4×4 Dune Bashing',
      'Sunset Experience',
      'Camel Ride',
      'Sandboarding',
      'Fresh Birthday Cake',
      'Celebration Balloons',
      'Desert Photography',
      'Traditional Desert Camp',
      'Traditional Costume Photography',
      'Henna for Ladies & Kids',
      'Shared Sheesha Area',
      'BBQ Dinner — Vegetarian & Non-Vegetarian',
      'Unlimited Soft Drinks & Mineral Water',
      'Tea & Coffee',
      'Tanoura Show',
      'Belly Dance Show',
      'Fire Show'
    ]
  },
  {
    id: 'sunrise-safari',
    title: 'Sunrise Private Desert Safari',
    category: 'morning',
    badge: 'Golden Hour',
    featured: false,
    priceAED: 419,
    pricingType: 'per_tour',
    priceUnit: '',
    img: 'assets/images/pkg_sunrise.jpg',
    subtitle: 'Watch Sunrise Over Desert Dunes & Light Breakfast',
    duration: '3.5 Hours (5:00 AM - 8:30 AM)',
    pickup: 'Private 4x4 SUV Pick Up',
    inclusions: [
      'Private Pickup & Drop-off',
      'Early Pickup',
      'Sunrise Photography',
      '4×4 Dune Bashing',
      'Sunrise Experience',
      'Camel Ride',
      'Sandboarding',
      'Desert Photography',
      'Scenic Desert Views',
      'Mineral Water & Soft Drinks'
    ]
  },
  {
    id: 'morning-short-private',
    title: 'Morning Short Safari (Private SUV)',
    category: 'morning',
    badge: 'Morning Fresh',
    featured: false,
    priceAED: 549,
    pricingType: 'per_tour',
    priceUnit: '',
    img: 'assets/images/pkg_camel_sunset.jpg',
    subtitle: 'Crisp Morning Sand Dunes & Sand Surfing',
    duration: '3 Hours (7:00 AM - 10:00 AM)',
    pickup: 'Private 4x4 SUV Pickup',
    inclusions: [
      'Private Pickup & Drop-off',
      '4×4 Dune Bashing',
      'Sunrise Experience',
      'Camel Ride',
      'Sandboarding',
      'Desert Photography',
      'Scenic Desert Views',
      'Mineral Water & Soft Drinks'
    ]
  },
  {
    id: 'evening-short-private',
    title: 'Evening Short Safari (Private SUV)',
    category: 'short',
    badge: 'Express Tour',
    featured: false,
    priceAED: 549,
    pricingType: 'per_tour',
    priceUnit: '',
    img: 'assets/images/pkg_express.jpg',
    subtitle: 'Focused Dune Bashing & Sunset without Camp Stay',
    duration: '3.5 Hours (3:30 PM - 7:00 PM)',
    pickup: 'Private 4x4 SUV (Up to 6 Passengers)',
    inclusions: [
      'Sunset Experience',
      'Camel Ride',
      'Sandboarding',
      'Desert Photography',
      '4x4 Dunebashing',
      'Hotel pickup at 3:30 PM & express return by 7:00 PM'
    ]
  },
  {
    id: 'evening-private',
    title: 'Evening Private Desert Safari',
    category: 'evening',
    badge: 'Private 4×4',
    featured: false,
    priceAED: 649,
    pricingType: 'per_tour',
    priceUnit: '/ private 4×4',
    img: 'assets/images/gal_landcruiser_drift.jpg',
    subtitle: 'Exclusive Private 4×4 Land Cruiser + Full Evening Camp & BBQ',
    duration: '6.5 Hours (2:30 PM - 9:30 PM)',
    pickup: 'Private 4x4 SUV Hotel Pickup (Up to 6 Guests)',
    inclusions: [
      'Exclusive Private Toyota Land Cruiser 4×4 Pickup & Drop-off',
      '30+ Minutes Private Red Dune Bashing in Lahbab Desert',
      'Private Sunset Photo Stop on High Red Dunes',
      'Camel Ride & Desert Sandboarding',
      'Priority Majlis Seating at Traditional Bedouin Camp',
      '5-Star BBQ Buffet Dinner (Veg & Non-Veg Sections)',
      'Unlimited Soft Drinks, Mineral Water, Tea & Coffee',
      'Live Tanoura Dance, Belly Dance & Fire Show'
    ]
  },
  {
    id: 'vip-traditional-arabic',
    title: 'VIP Traditional Arabic Safari (Private)',
    category: 'vip',
    badge: 'Luxury Heritage',
    featured: false,
    priceAED: 999,
    pricingType: 'per_tour',
    priceUnit: '',
    img: 'assets/images/pkg_heritage.jpg',
    subtitle: 'Heritage Bedouin Experience in Private Reserve',
    duration: '6.5 Hours (3:00 PM - 9:30 PM)',
    pickup: 'Private Luxury 4x4 SUV Pickup',
    inclusions: [
      'Door-to-door hotel transport in Private Luxury 4x4 (Land Cruiser / Nissan Patrol)',
      'Private Heritage Desert Reserve access with vintage/luxury 4x4 dune drive',
      'Exclusive Private Bedouin Pavilion setup with dedicated Majlis seating',
      'Interactive Arabic Cooking Demonstration (Fresh Saj bread making & Luqaimat)',
      'Royal Falconry Show & personal photo shoot with trained hunting falcons',
      'Gourmet 7-Course Royal Arabian Grill Feast (Lamb chops, prawns, kebabs, mezze)',
      'Private Shisha Butler service at your pavilion',
      'Live Private Cultural Performances (Traditional Oud musician & Tanoura artist)',
      'Sunset camel caravan trek with sunset champagne/mocktail toast',
      'Premium dates, Arabic Gahwa, unlimited beverages & luxury desserts'
    ]
  },
  {
    id: 'private-camp-setup',
    title: 'Private Desert Camp Setup',
    category: 'vip',
    badge: 'Exclusive Oasis',
    featured: false,
    priceAED: 2599,
    pricingType: 'per_tour',
    priceUnit: '',
    img: 'assets/images/pkg_private_camp.jpg',
    subtitle: 'Entire Private Desert Camp for Groups & Events',
    duration: 'Custom Duration',
    pickup: 'Private Luxury Fleet Transport',
    inclusions: [
      'Exclusive reservation of entire private desert camp venue for your event/group',
      'Luxury private fleet 4x4 transport for all guests (up to 15 guests included)',
      'Private red dune bashing convoy & dedicated open quad bike arena',
      'Customized 5-Star Gourmet Catering (International BBQ, Seafood, Vegan & Live Cooking)',
      'Dedicated DJ, Sound System, Stage Lighting & Live Performers (Fire, Tanoura, Belly Dancers)',
      'Private Shisha Lounge with personal servers & flavor station',
      'Unlimited camel rides, falconry photo station, sandboarding & Henna artists',
      'Customized branding, bonfire setup, stargazing telescope & luxury pavilion seating',
      'Dedicated event coordinator & private security team on site'
    ]
  }
];

// --------------------------------------------------------------------------
// 3. RENDER PACKAGES GRID
// --------------------------------------------------------------------------
function renderPackages(category = 'all') {
  const grid = document.getElementById('packagesGrid');
  if (!grid) return;

  const filtered = category === 'all' 
    ? PACKAGES 
    : PACKAGES.filter(p => p.category === category);

  const sorted = [...filtered].sort((a, b) => a.priceAED - b.priceAED);

  grid.innerHTML = sorted.map(pkg => `
    <div class="package-card ${pkg.featured ? 'featured' : ''}">
      ${pkg.badge ? `<div class="package-badge">${pkg.badge}</div>` : ''}
      <div class="package-img-wrapper">
        <img src="${pkg.img}" alt="${pkg.title}" class="package-img" loading="lazy">
        <div class="package-overlay"></div>
      </div>
      <div class="package-content">
        <div class="package-header">
          <h3 class="package-title">${pkg.title}</h3>
          <p class="package-subtitle">${pkg.subtitle}</p>
        </div>

        <div class="package-price-box">
          <span class="price-curr">${CURRENCIES[currentCurrency].symbol}</span>
          <span class="price-amount">${Math.round(pkg.priceAED * CURRENCIES[currentCurrency].rate).toLocaleString()}</span>
          <span class="price-label">${pkg.priceUnit !== undefined ? pkg.priceUnit : '/ person'}</span>
        </div>

        <ul class="package-inclusions">
          ${pkg.inclusions.map(inc => `
            <li class="package-inclusion-item">
              <span class="check-icon">✓</span>
              <span>${inc}</span>
            </li>
          `).join('')}
        </ul>

        <div class="package-actions">
          <button class="btn btn-outline-gold btn-sm" onclick="openPackageModal('${pkg.id}')">
            <span>Details</span>
          </button>
          <button class="btn btn-primary btn-sm" onclick="openBookingDrawer('${pkg.id}')">
            <span>Book Now</span>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// --------------------------------------------------------------------------
// 4. PACKAGE DETAILS MODAL
// --------------------------------------------------------------------------
function openPackageModal(pkgId) {
  const pkg = PACKAGES.find(p => p.id === pkgId);
  if (!pkg) return;

  const modal = document.getElementById('packageDetailModal');
  const body = document.getElementById('packageModalContent');

  body.innerHTML = `
    <div style="position: relative;">
      <img src="${pkg.img}" alt="${pkg.title}" style="width: 100%; height: 260px; object-fit: cover; border-radius: 12px; margin-bottom: 20px;">
      <span class="hero-badge" style="position: absolute; top: 12px; left: 12px;">${pkg.duration}</span>
    </div>
    <h2 style="font-family: var(--font-heading); font-size: 1.8rem; margin-bottom: 8px;">${pkg.title}</h2>
    <p style="color: var(--text-secondary); margin-bottom: 20px;">${pkg.subtitle}</p>
    
    <div class="package-price-box" style="margin-bottom: 24px;">
      <span class="price-curr">${CURRENCIES[currentCurrency].symbol}</span>
      <span class="price-amount">${Math.round(pkg.priceAED * CURRENCIES[currentCurrency].rate).toLocaleString()}</span>
      <span class="price-label">${pkg.priceUnit !== undefined ? pkg.priceUnit : `per guest (${pkg.pickup})`}</span>
    </div>

    <h4 style="font-family: var(--font-heading); color: var(--gold-light); margin-bottom: 12px;">Complete Tour Inclusions:</h4>
    <ul style="list-style: none; display: flex; flex-direction: column; gap: 10px; margin-bottom: 28px;">
      ${pkg.inclusions.map(inc => `
        <li style="display: flex; align-items: flex-start; gap: 10px; font-size: 0.92rem; color: var(--text-secondary);">
          <span style="color: var(--gold-primary); font-weight: 800;">✓</span>
          <span>${inc}</span>
        </li>
      `).join('')}
    </ul>

    <button class="btn btn-primary" style="width: 100%;" onclick="closePackageModal(); openBookingDrawer('${pkg.id}')">
      <span>Book This Tour • ${formatPrice(pkg.priceAED)}</span>
    </button>
  `;

  modal.classList.add('show');
}

function closePackageModal() {
  document.getElementById('packageDetailModal').classList.remove('show');
}

// --------------------------------------------------------------------------
// 5. UNIFIED BOOKING FLOW, CALCULATOR & CONFIRMATION ENGINE
// --------------------------------------------------------------------------
const bookingInstances = new Map();

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function toLocalISODate(dateObj) {
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const day = String(dateObj.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getTodayISO() {
  return toLocalISODate(new Date());
}

function getTomorrowISO() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return toLocalISODate(d);
}

function formatDisplayDate(isoDate) {
  if (!isoDate) return '—';
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  return d.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

function generateBookingReference() {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `RC-${num}`;
}

function getSortedPackages() {
  return [...PACKAGES].sort((a, b) => a.priceAED - b.priceAED);
}

function calculateBookingTotals(state, pkg) {
  const isPerTour = pkg.pricingType === 'per_tour';
  const isSelfDrive = pkg.category === 'selfdrive';
  const totalGuests = state.adults + state.children;
  const quadRateAED = state.quad === '30m' ? 150 : (state.quad === '60m' ? 250 : 0);
  const quadTotalAED = totalGuests * quadRateAED;

  if (isPerTour) {
    const baseTotalAED = state.tours * pkg.priceAED;
    const totalAED = baseTotalAED + quadTotalAED;
    return {
      isPerTour: true,
      isSelfDrive,
      unitPriceAED: pkg.priceAED,
      childPriceAED: pkg.priceAED,
      baseTotalAED,
      transportExtraAED: 0,
      quadRateAED,
      quadTotalAED,
      totalAED
    };
  }

  const unitPriceAED = pkg.priceAED;
  const childPriceAED = Math.round(pkg.priceAED * 0.75);
  const baseTotalAED = (state.adults * unitPriceAED) + (state.children * childPriceAED);
  const transportExtraAED = (!isSelfDrive && state.transport === 'private') ? 400 : 0;
  const totalAED = baseTotalAED + transportExtraAED + quadTotalAED;

  return {
    isPerTour: false,
    isSelfDrive,
    unitPriceAED,
    childPriceAED,
    baseTotalAED,
    transportExtraAED,
    quadRateAED,
    quadTotalAED,
    totalAED
  };
}

function buildBookingWhatsappUrl(booking) {
  const guestsSummary = booking.isPerTour
    ? `${booking.tours} Tour(s) • ${booking.adults} Adults, ${booking.children} Children`
    : `${booking.adults} Adults, ${booking.children} Children`;

  const message =
`🐪 *RED CAMEL DESERT SAFARI RESERVATION* 🐪
-------------------------------------------
🔖 *Booking Ref:* ${booking.reference}
📦 *Selected Package:* ${booking.packageTitle}
📅 *Date:* ${booking.displayDate}
👥 *Guests / Tours:* ${guestsSummary}
🚗 *Transport:* ${booking.transportLabel}
🏍️ *Quad Add-on:* ${booking.quadLabel}

📍 *Pickup Location:* ${booking.pickup}
👤 *Lead Guest:* ${booking.name}
📞 *Phone / WhatsApp:* ${booking.phone}
✉️ *Email:* ${booking.email}${booking.notes ? `\n📝 *Notes:* ${booking.notes}` : ''}

💰 *Total Payable on Arrival:* AED ${booking.totalAED.toLocaleString()}
-------------------------------------------
Please confirm pickup timing for my reservation!`;

  return `https://wa.me/971544508581?text=${encodeURIComponent(message)}`;
}

function openGeneralWhatsapp() {
  const message = 'Hello Red Camel Desert Safari! I would like to inquire about booking a Dubai desert safari.';
  window.open(`https://wa.me/971544508581?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
}

function createBookingState(defaultPackageId) {
  return {
    packageId: defaultPackageId || 'evening-premium',
    date: getTomorrowISO(),
    adults: 2,
    children: 0,
    tours: 1,
    transport: 'sharing',
    quad: 'none',
    pickup: '',
    name: '',
    phone: '',
    email: '',
    notes: '',
    error: '',
    confirmedBooking: null
  };
}

function syncQuickPickButtons(packageId) {
  document.querySelectorAll('.quick-pkg-btn').forEach(btn => {
    if (btn.dataset.pkgId === packageId) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

function renderBookingMount(mountEl) {
  const instanceId = mountEl.dataset.bookingInstance;
  const state = bookingInstances.get(instanceId);
  if (!state) return;

  if (state.confirmedBooking) {
    renderBookingConfirmation(mountEl, state);
    return;
  }

  const layout = mountEl.dataset.bookingLayout || 'inline';
  const pkg = PACKAGES.find(p => p.id === state.packageId) || PACKAGES[0];
  const calc = calculateBookingTotals(state, pkg);
  const sortedPkgs = getSortedPackages();
  const isContact = layout === 'contact';
  const showConverted = currentCurrency !== 'AED';

  const packageOptionsHtml = sortedPkgs.map(p => {
    const unitLabel = p.pricingType === 'per_tour' ? ' / tour' : ' / person';
    const selected = p.id === pkg.id ? 'selected' : '';
    return `<option value="${p.id}" ${selected}>${escapeHtml(p.title)} (AED ${p.priceAED.toLocaleString()}${unitLabel})</option>`;
  }).join('');

  let transportFieldHtml = '';
  if (calc.isSelfDrive) {
    transportFieldHtml = `
      <select class="form-control" data-field="transport" disabled>
        <option value="selfdrive">Self-Drive (Your Own Vehicle — Included)</option>
      </select>`;
  } else if (calc.isPerTour) {
    transportFieldHtml = `
      <select class="form-control" data-field="transport" disabled>
        <option value="private_included">Private 4×4 SUV (Included in Tour)</option>
      </select>`;
  } else {
    transportFieldHtml = `
      <select class="form-control" data-field="transport">
        <option value="sharing" ${state.transport === 'sharing' ? 'selected' : ''}>Sharing 4×4 SUV (Included Free)</option>
        <option value="private" ${state.transport === 'private' ? 'selected' : ''}>Private 4×4 Land Cruiser (+400 AED Flat)</option>
      </select>`;
  }

  const breakdownRowsHtml = calc.isPerTour
    ? `
      <div class="breakdown-row">
        <span>Tours / Vehicles</span>
        <span>${state.tours} × AED ${calc.unitPriceAED.toLocaleString()}</span>
      </div>
      <div class="breakdown-row">
        <span>Guests Included</span>
        <span>${state.adults} Adults${state.children > 0 ? `, ${state.children} Children` : ''}</span>
      </div>
      <div class="breakdown-row">
        <span>Transport</span>
        <span>Private 4×4 Included</span>
      </div>`
    : `
      <div class="breakdown-row">
        <span>Adults Subtotal</span>
        <span>${state.adults} × AED ${calc.unitPriceAED.toLocaleString()}</span>
      </div>
      <div class="breakdown-row">
        <span>Children Subtotal</span>
        <span>${state.children} × AED ${calc.childPriceAED.toLocaleString()}</span>
      </div>
      <div class="breakdown-row">
        <span>Transport</span>
        <span>${calc.isSelfDrive ? 'Self-Drive' : (calc.transportExtraAED > 0 ? `AED ${calc.transportExtraAED}` : 'Free Included')}</span>
      </div>`;

  const quadRowHtml = calc.quadTotalAED > 0
    ? `<div class="breakdown-row">
         <span>Quad Bike Add-on (${state.adults + state.children} × AED ${calc.quadRateAED})</span>
         <span>AED ${calc.quadTotalAED.toLocaleString()}</span>
       </div>`
    : '';

  mountEl.innerHTML = `
    <form class="booking-flow-form" novalidate>
      ${state.error ? `<div class="booking-error" role="alert">${escapeHtml(state.error)}</div>` : ''}

      <div class="form-group">
        <label class="form-label">Select Safari Package</label>
        <select class="form-control" data-field="packageId" required>
          ${packageOptionsHtml}
        </select>
      </div>

      <div class="form-grid-2">
        <div class="form-group">
          <label class="form-label">Safari Date</label>
          <input type="date" class="form-control" data-field="date" min="${getTodayISO()}" value="${escapeHtml(state.date)}" required>
        </div>
        <div class="form-group">
          <label class="form-label">Hotel / Pick-Up Location</label>
          <input type="text" class="form-control" data-field="pickup" value="${escapeHtml(state.pickup)}" placeholder="${calc.isSelfDrive ? 'Self-Drive or Area in Dubai' : 'e.g. Atlantis The Palm / Downtown'}" required>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">${calc.isPerTour ? 'Number of Guests & Tours' : 'Number of Guests'}</label>
        <div class="form-grid-2">
          <div class="counter-wrap">
            <span>Adults</span>
            <div style="display: flex; align-items: center; gap: 10px;">
              <button type="button" class="counter-btn" data-counter="adults" data-delta="-1" aria-label="Decrease adults">-</button>
              <span style="font-weight: 800; font-size: 1rem;">${state.adults}</span>
              <button type="button" class="counter-btn" data-counter="adults" data-delta="1" aria-label="Increase adults">+</button>
            </div>
          </div>
          <div class="counter-wrap">
            <span>${calc.isPerTour ? 'Children (3-11y)' : 'Kids (3-11y, 25% Off)'}</span>
            <div style="display: flex; align-items: center; gap: 10px;">
              <button type="button" class="counter-btn" data-counter="children" data-delta="-1" aria-label="Decrease children">-</button>
              <span style="font-weight: 800; font-size: 1rem;">${state.children}</span>
              <button type="button" class="counter-btn" data-counter="children" data-delta="1" aria-label="Increase children">+</button>
            </div>
          </div>
        </div>
        ${calc.isPerTour ? `
          <div class="counter-wrap" style="margin-top: 10px;">
            <span>Number of Tours / Private Vehicles</span>
            <div style="display: flex; align-items: center; gap: 10px;">
              <button type="button" class="counter-btn" data-counter="tours" data-delta="-1" aria-label="Decrease tours">-</button>
              <span style="font-weight: 800; font-size: 1rem;">${state.tours}</span>
              <button type="button" class="counter-btn" data-counter="tours" data-delta="1" aria-label="Increase tours">+</button>
            </div>
          </div>
          <p class="booking-hint">Priced per private tour/vehicle (${escapeHtml(pkg.pickup)}).</p>
        ` : ''}
      </div>

      <div class="form-grid-2">
        <div class="form-group">
          <label class="form-label">Transport Choice</label>
          ${transportFieldHtml}
        </div>
        <div class="form-group">
          <label class="form-label">Add-on Quad Bike Ride</label>
          <select class="form-control" data-field="quad">
            <option value="none" ${state.quad === 'none' ? 'selected' : ''}>No Quad Bike</option>
            <option value="30m" ${state.quad === '30m' ? 'selected' : ''}>30 Min Quad Bike (+150 AED / guest)</option>
            <option value="60m" ${state.quad === '60m' ? 'selected' : ''}>60 Min Quad Bike (+250 AED / guest)</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Lead Guest Full Name</label>
        <input type="text" class="form-control" data-field="name" value="${escapeHtml(state.name)}" placeholder="e.g. John Smith" required>
      </div>

      <div class="form-grid-2">
        <div class="form-group">
          <label class="form-label">Phone / WhatsApp</label>
          <input type="tel" class="form-control" data-field="phone" value="${escapeHtml(state.phone)}" placeholder="e.g. +971 50 123 4567" required>
        </div>
        <div class="form-group">
          <label class="form-label">Email Address</label>
          <input type="email" class="form-control" data-field="email" value="${escapeHtml(state.email)}" placeholder="e.g. name@example.com" required>
        </div>
      </div>

      ${isContact ? `
        <div class="form-group">
          <label class="form-label">Special Requests (Optional)</label>
          <textarea class="form-control" rows="3" data-field="notes" placeholder="Any dietary notes, child seat needs, or special occasion requests...">${escapeHtml(state.notes)}</textarea>
        </div>
      ` : ''}

      <div class="price-breakdown">
        ${breakdownRowsHtml}
        ${quadRowHtml}
        <div class="breakdown-total">
          <span>Total Price (AED)</span>
          <span style="color: var(--gold-primary);">
            AED ${calc.totalAED.toLocaleString()}${showConverted ? ` <small style="font-size: 0.78rem; color: var(--text-secondary); font-weight: 600;">(${formatPrice(calc.totalAED)})</small>` : ''}
          </span>
        </div>
      </div>

      <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 18px;">
        <span>Confirm Booking • AED ${calc.totalAED.toLocaleString()}</span>
      </button>
      <p class="booking-hint" style="text-align: center;">Zero advance payment required. Pay cash or card on arrival.</p>
    </form>
  `;

  if (layout === 'inline') {
    syncQuickPickButtons(pkg.id);
  }
  bindBookingFormEvents(mountEl, state);
}

function bindBookingFormEvents(mountEl, state) {
  const form = mountEl.querySelector('.booking-flow-form');
  if (!form) return;

  form.querySelectorAll('[data-field]').forEach(el => {
    const field = el.dataset.field;
    const eventName = el.tagName === 'SELECT' || el.type === 'date' ? 'change' : 'input';
    el.addEventListener(eventName, (e) => {
      state[field] = e.target.value;
      state.error = '';
      if (field === 'packageId' || field === 'transport' || field === 'quad') {
        renderBookingMount(mountEl);
      }
    });
  });

  form.querySelectorAll('[data-counter]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.counter;
      const delta = Number(btn.dataset.delta);
      if (target === 'adults') {
        state.adults = Math.max(1, state.adults + delta);
      } else if (target === 'children') {
        state.children = Math.max(0, state.children + delta);
      } else if (target === 'tours') {
        state.tours = Math.max(1, state.tours + delta);
      }
      renderBookingMount(mountEl);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    handleBookingSubmit(mountEl, state);
  });
}

function handleBookingSubmit(mountEl, state) {
  const name = state.name.trim();
  const phone = state.phone.trim();
  const email = state.email.trim();
  const pickup = state.pickup.trim();
  const date = state.date;

  if (!date) {
    state.error = 'Please select your preferred safari date.';
    renderBookingMount(mountEl);
    return;
  }
  if (!pickup) {
    state.error = 'Please enter your hotel or pick-up location.';
    renderBookingMount(mountEl);
    return;
  }
  if (!name) {
    state.error = 'Please enter the lead guest full name.';
    renderBookingMount(mountEl);
    return;
  }
  if (!phone || phone.replace(/\D/g, '').length < 6) {
    state.error = 'Please enter a valid phone or WhatsApp number.';
    renderBookingMount(mountEl);
    return;
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    state.error = 'Please enter a valid email address.';
    renderBookingMount(mountEl);
    return;
  }

  const pkg = PACKAGES.find(p => p.id === state.packageId) || PACKAGES[0];
  const calc = calculateBookingTotals(state, pkg);
  const transportLabel = calc.isSelfDrive
    ? 'Self-Drive (Own Vehicle)'
    : (calc.isPerTour
      ? 'Private 4×4 Land Cruiser (Included)'
      : (state.transport === 'private' ? 'Private 4×4 Land Cruiser (+AED 400)' : 'Sharing 4×4 SUV (Included Free)'));
  const quadLabel = state.quad === '30m'
    ? '30 Min Quad Bike'
    : (state.quad === '60m' ? '60 Min Quad Bike' : 'None');

  const booking = {
    reference: generateBookingReference(),
    packageId: pkg.id,
    packageTitle: pkg.title,
    date,
    displayDate: formatDisplayDate(date),
    adults: state.adults,
    children: state.children,
    tours: state.tours,
    isPerTour: calc.isPerTour,
    pickup,
    name,
    phone,
    email,
    notes: state.notes.trim(),
    transportLabel,
    quadLabel,
    totalAED: calc.totalAED,
    createdAt: new Date().toISOString()
  };

  try {
    const existing = JSON.parse(localStorage.getItem('redCamelBookings') || '[]');
    existing.unshift(booking);
    localStorage.setItem('redCamelBookings', JSON.stringify(existing.slice(0, 20)));
    localStorage.setItem('redCamelLastBooking', JSON.stringify(booking));
  } catch (_) {
    // Ignore storage errors in restricted browsing modes
  }

  state.error = '';
  state.confirmedBooking = booking;
  if (mountEl.dataset.bookingLayout !== 'drawer' && window.history && window.history.replaceState) {
    window.history.replaceState(null, '', '#booking-confirmed');
  }
  renderBookingMount(mountEl);

  if (mountEl.dataset.bookingLayout !== 'drawer') {
    mountEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

function renderBookingConfirmation(mountEl, state) {
  const b = state.confirmedBooking;
  const layout = mountEl.dataset.bookingLayout || 'inline';
  const guestsLabel = b.isPerTour
    ? `${b.tours} ${b.tours === 1 ? 'Tour' : 'Tours'} (${b.adults} ${b.adults === 1 ? 'Adult' : 'Adults'}${b.children > 0 ? `, ${b.children} ${b.children === 1 ? 'Child' : 'Children'}` : ''})`
    : `${b.adults} ${b.adults === 1 ? 'Adult' : 'Adults'}${b.children > 0 ? `, ${b.children} ${b.children === 1 ? 'Child' : 'Children'}` : ''}`;

  const waUrl = buildBookingWhatsappUrl(b);

  mountEl.innerHTML = `
    <div class="booking-confirmation" role="status" aria-live="polite">
      <div class="confirmation-header">
        <div class="confirmation-badge">✓</div>
        <h3 class="confirmation-title">Booking Confirmed!</h3>
        <p class="confirmation-subtitle">Your desert safari reservation is logged. Pay cash or card on arrival.</p>
      </div>

      <div class="confirmation-ref-box">
        <div>
          <span class="confirmation-ref-label">Booking Reference</span>
          <span class="confirmation-ref-code">${escapeHtml(b.reference)}</span>
        </div>
        <button type="button" class="copy-ref-btn" data-copy-ref="${escapeHtml(b.reference)}">Copy Ref</button>
      </div>

      <div class="confirmation-summary">
        <div class="confirmation-row">
          <span class="confirmation-key">Selected Package</span>
          <span class="confirmation-val">${escapeHtml(b.packageTitle)}</span>
        </div>
        <div class="confirmation-row">
          <span class="confirmation-key">Safari Date</span>
          <span class="confirmation-val">${escapeHtml(b.displayDate)}</span>
        </div>
        <div class="confirmation-row">
          <span class="confirmation-key">Guests / Tours</span>
          <span class="confirmation-val">${escapeHtml(guestsLabel)}</span>
        </div>
        <div class="confirmation-row">
          <span class="confirmation-key">Pickup Location</span>
          <span class="confirmation-val">${escapeHtml(b.pickup)}</span>
        </div>
        <div class="confirmation-row">
          <span class="confirmation-key">Lead Guest</span>
          <span class="confirmation-val">${escapeHtml(b.name)}</span>
        </div>
        <div class="confirmation-row">
          <span class="confirmation-key">Phone / WhatsApp</span>
          <span class="confirmation-val">${escapeHtml(b.phone)}</span>
        </div>
        <div class="confirmation-row">
          <span class="confirmation-key">Email</span>
          <span class="confirmation-val">${escapeHtml(b.email)}</span>
        </div>
        <div class="confirmation-row confirmation-total-row">
          <span class="confirmation-key">Total Price (AED)</span>
          <span class="confirmation-val">AED ${b.totalAED.toLocaleString()}</span>
        </div>
      </div>

      <div class="confirmation-actions">
        <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-whatsapp" style="width: 100%;">
          <span>💬 Send Confirmation to WhatsApp</span>
        </a>
        <button type="button" class="btn btn-outline-gold js-reset-booking" style="width: 100%;">
          <span>Book Another Safari</span>
        </button>
        ${layout === 'drawer' ? `
          <button type="button" class="btn btn-outline-gold js-close-drawer-btn" style="width: 100%; border-color: var(--border-light); color: var(--text-secondary);">
            <span>Close</span>
          </button>` : ''}
      </div>
    </div>
  `;

  const copyBtn = mountEl.querySelector('[data-copy-ref]');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const refCode = copyBtn.dataset.copyRef;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(refCode).catch(() => {});
      }
      copyBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyBtn.textContent = 'Copy Ref';
      }, 1800);
    });
  }

  const resetBtn = mountEl.querySelector('.js-reset-booking');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.confirmedBooking = null;
      state.error = '';
      if (layout !== 'drawer' && window.location.hash === '#booking-confirmed' && window.history && window.history.replaceState) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      renderBookingMount(mountEl);
    });
  }

  const closeBtn = mountEl.querySelector('.js-close-drawer-btn');
  if (closeBtn) {
    closeBtn.addEventListener('click', closeBookingDrawer);
  }
}

function initBookingFlows() {
  const mounts = document.querySelectorAll('.js-booking-mount');
  mounts.forEach((mountEl, idx) => {
    const instanceId = mountEl.id || `booking-mount-${idx}`;
    mountEl.dataset.bookingInstance = instanceId;
    if (!bookingInstances.has(instanceId)) {
      const defaultPkg = mountEl.dataset.defaultPackage || 'evening-premium';
      bookingInstances.set(instanceId, createBookingState(defaultPkg));
    }
    renderBookingMount(mountEl);
  });
}

function refreshAllBookingMounts() {
  document.querySelectorAll('.js-booking-mount').forEach(mountEl => {
    renderBookingMount(mountEl);
  });
}

function selectInlinePackage(pkgId) {
  const inlineMount = document.getElementById('inlineBookingMount');
  if (!inlineMount) {
    openBookingDrawer(pkgId);
    return;
  }
  const instanceId = inlineMount.dataset.bookingInstance;
  const state = bookingInstances.get(instanceId);
  if (state) {
    state.packageId = pkgId;
    state.confirmedBooking = null;
    state.error = '';
    renderBookingMount(inlineMount);
  }
}

function openBookingDrawer(pkgId = 'evening-premium') {
  const drawerMount = document.querySelector('#bookingDrawer .js-booking-mount');
  if (drawerMount) {
    const instanceId = drawerMount.dataset.bookingInstance;
    const state = bookingInstances.get(instanceId);
    if (state) {
      state.packageId = pkgId;
      state.confirmedBooking = null;
      state.error = '';
      renderBookingMount(drawerMount);
    }
  }

  const modal = document.getElementById('bookingModal');
  const drawer = document.getElementById('bookingDrawer');
  if (modal) modal.classList.add('show');
  if (drawer) drawer.classList.add('show');
}

function closeBookingDrawer() {
  const modal = document.getElementById('bookingModal');
  const drawer = document.getElementById('bookingDrawer');
  if (modal) modal.classList.remove('show');
  if (drawer) drawer.classList.remove('show');
}

// --------------------------------------------------------------------------
// 6. GALLERY LIGHTBOX & ACCORDION SEARCH
// --------------------------------------------------------------------------
function openLightbox(imgSrc, captionStr) {
  document.getElementById('lightboxImg').src = imgSrc;
  document.getElementById('lightboxCaption').innerText = captionStr;
  document.getElementById('lightboxModal').classList.add('show');
}

function closeLightbox() {
  document.getElementById('lightboxModal').classList.remove('show');
}

// --------------------------------------------------------------------------
// 7. INITIALIZATION & EVENT LISTENERS
// --------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  // Highlight active nav link based on current page URL path
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Render Packages
  renderPackages('all');
  initBookingFlows();

  // Sticky Header
  window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (header) {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  });

  // Category Tabs (Packages)
  const tabBtns = document.querySelectorAll('.tab-btn:not(.gallery-tab)');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      tabBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      renderPackages(e.target.dataset.category);
    });
  });

  // Gallery Filter Tabs
  const galTabBtns = document.querySelectorAll('.gallery-tab');
  const galItems = document.querySelectorAll('.gallery-item');
  if (galTabBtns.length > 0 && galItems.length > 0) {
    galTabBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        galTabBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        const cat = e.target.dataset.gcat;
        galItems.forEach(item => {
          if (cat === 'all' || item.dataset.gcat === cat) {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  // Currency Dropdown Selector
  const currencyBtn = document.getElementById('currencyBtn');
  const currencyDropdown = document.getElementById('currencyDropdown');

  if (currencyBtn && currencyDropdown) {
    currencyBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      currencyDropdown.classList.toggle('show');
    });

    document.addEventListener('click', () => {
      currencyDropdown.classList.remove('show');
    });

    const currOpts = document.querySelectorAll('.currency-opt');
    currOpts.forEach(opt => {
      opt.addEventListener('click', (e) => {
        const selectedCurr = e.currentTarget.dataset.curr;
        currentCurrency = selectedCurr;
        
        document.querySelector('.curr-code').innerText = selectedCurr;
        currOpts.forEach(o => o.classList.remove('selected'));
        e.currentTarget.classList.add('selected');

        // Re-render package grid & calculation
        const activeTab = document.querySelector('.tab-btn.active');
        renderPackages(activeTab ? activeTab.dataset.category : 'all');
        refreshAllBookingMounts();
      });
    });
  }

  // FAQ Accordion Toggle
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const q = item.querySelector('.faq-question');
    if (q) {
      q.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach(i => i.classList.remove('active'));
        if (!isActive) item.classList.add('active');
      });
    }
  });

  // FAQ Search
  const faqInput = document.getElementById('faqSearch');
  if (faqInput) {
    faqInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      faqItems.forEach(item => {
        const text = item.innerText.toLowerCase();
        if (text.includes(query)) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  }

  // Mobile Menu Toggle
  const burgerBtn = document.getElementById('burgerBtn');
  const navMenu = document.getElementById('navMenu');
  if (burgerBtn && navMenu) {
    burgerBtn.addEventListener('click', () => {
      navMenu.classList.toggle('show');
    });

    // Close menu when link clicked
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('show');
      });
    });
  }
});
