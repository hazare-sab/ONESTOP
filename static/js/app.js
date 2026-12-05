const MODE_BY_AGE_GROUP = {
  under18: "simple",
  child: "simple",
  teen: "advanced",
  "18-39": "advanced",
  "40-59": "advanced",
  "60+": "simple",
};

const AGE_LABELS = {
  under18: "Under 18",
  child: "Child (Under 13)",
  teen: "Teen (13–17)",
  "18-39": "18–39",
  "40-59": "40–59",
  "60+": "60+",
};

const DEMO_SESSION_KEY = "onestopDemoSession";

function isProtectedUserAgeGroup(ageGroup) {
  return ageGroup === "under18" || ageGroup === "child" || ageGroup === "teen";
}

function isChildAgeGroup(ageGroup) {
  return ageGroup === "under18" || ageGroup === "child";
}

const SAMPLE_ACTIVITY_ITEMS = [
  {
    id: "sample-1",
    risk: "HIGH",
    title: "Sample: Blocked lookalike sign-in address",
    detail: "paypal-security-verify.example · Brand impersonation pattern",
    time: "Sample · 2h ago",
    origin: "SAMPLE DATA",
    simulated: false,
  },
  {
    id: "sample-2",
    risk: "MEDIUM",
    title: "Sample: Flagged urgent parcel SMS",
    detail: "Message requested fee payment within 30 minutes",
    time: "Sample · Yesterday",
    origin: "SAMPLE DATA",
    simulated: false,
  },
  {
    id: "sample-3",
    risk: "LOW",
    title: "Sample: Checked community portal link",
    detail: "No obvious address warning signs found",
    time: "Sample · 3d ago",
    origin: "SAMPLE DATA",
    simulated: false,
  },
];

const BROWSER_SCENARIOS = {
  high: {
    id: "high",
    risk: "HIGH",
    score: "92 / 100",
    classification: "Suspected Fake Flash-Sale Storefront",
    url: "http://veloce-luxury-deals-outlet.shop/flash-sale",
    domain: "veloce-luxury-deals-outlet.shop",
    protocolLabel: "Not Secure · HTTP",
    protocolClass: "insecure",
    shieldText: "STOP · HIGH RISK",
    storeName: "Veloce Luxe Outlet",
    promoBar: "FLASH CLEARANCE · 85% OFF DESIGNER DROPS · ENDS IN 04:19",
    heroTitle: "Limited Warehouse Liquidation — Up to 85% Off",
    heroSubtitle: "Today only: flagship sneakers, watches & audio at factory closeout prices.",
    countdown: "04:19 LEFT",
    navLinks: ["Flash Drops", "Luxury Deals", "Track Order", "Express Pay"],
    products: [
      {
        icon: "👟",
        name: "AeroStride Carbon Runners",
        price: "$49.00",
        was: "$340.00",
        urgency: "Only 2 pairs left in your size!",
      },
      {
        icon: "⌚",
        name: "ChronoSteel Heritage Watch",
        price: "$79.00",
        was: "$620.00",
        urgency: "14 people viewing right now",
      },
      {
        icon: "🎧",
        name: "StudioPro ANC Headphones",
        price: "$39.00",
        was: "$299.00",
        urgency: "Offer expires in 4 minutes",
      },
    ],
    footerLeft: "© Veloce Luxe Outlet · Instant Card & Wire Checkout",
    footerRight: "Support: helpdesk@fast-pay-verify.xyz · No phone number listed",
    telemetry: [
      "Protocol: HTTP (Unencrypted)",
      "Domain age: 3 days (Simulated)",
      "Risk score: 92 / 100",
      "Support domain mismatch",
    ],
    simpleHeading: "STOP — This shopping website looks unsafe",
    simpleLeadUnder18:
      "ONESTOP paused this shopping page because it shows strong scam warning signs. Do not enter a card number or personal details without checking with a parent or guardian.",
    simpleLeadAdult:
      "ONESTOP paused this shopping page before you entered any details. It has several classic fake-store warning signs.",
    advancedHeading: "STOP · HIGH-RISK STOREFRONT INTERCEPTED",
    advancedLead:
      "Automated simulated checks detected high-risk fraud indicators: unencrypted HTTP checkout, newly registered domain, extreme discount lure, and mismatched support contact.",
    simpleReasons: [
      "The website address is not secure (it uses HTTP instead of HTTPS).",
      "The store promises massive 85% discounts with a ticking countdown timer to rush you.",
      "The website was registered only 3 days ago and uses an unrelated support email.",
      "No real company address or customer service phone number is listed.",
    ],
    indicators: [
      {
        title: "Unencrypted payment connection (HTTP)",
        detail: "This site does not use HTTPS, meaning card or password details could be exposed.",
      },
      {
        title: "Newly registered .shop domain (3 days old)",
        detail: "Scam storefronts frequently appear on freshly created domains for short-lived ad campaigns.",
      },
      {
        title: "Unrealistic pricing & high-pressure countdown",
        detail: "85% discounts paired with fake 'Only 2 left' and 4-minute timers pressure shoppers to skip verification.",
      },
      {
        title: "Mismatched contact & missing business identity",
        detail: "Support routes to fast-pay-verify.xyz with no verifiable street address or return policy.",
      },
      {
        title: "Risky checkout prompt",
        detail: "Simulated checkout asks for direct card details plus a one-time verification code.",
      },
    ],
    advice:
      "Return to safety. Never pay on an unencrypted site or trust extreme flash-sale ads without checking the brand's official website.",
  },
  medium: {
    id: "medium",
    risk: "MEDIUM",
    score: "54 / 100",
    classification: "Unverified Clearance Storefront",
    url: "https://nordichome-outlet-store.com/clearance",
    domain: "nordichome-outlet-store.com",
    protocolLabel: "HTTPS",
    protocolClass: "caution",
    shieldText: "CAUTION · MEDIUM RISK",
    storeName: "NordicHome Outlet",
    promoBar: "SEASONAL CLEARANCE · UP TO 60% OFF WHILE STOCK LASTS",
    heroTitle: "Minimalist Homeware Clearance",
    heroSubtitle: "Overstock kitchen, lighting, and ceramic pieces shipped direct.",
    countdown: "ENDS TONIGHT",
    navLinks: ["Kitchen", "Lighting", "Clearance", "Contact"],
    products: [
      {
        icon: "🛋️",
        name: "Linen Accent Throw Set",
        price: "$44.00",
        was: "$110.00",
        urgency: "Limited clearance batch",
      },
      {
        icon: "💡",
        name: "Matte Brass Desk Lamp",
        price: "$58.00",
        was: "$145.00",
        urgency: "Only 4 remaining",
      },
      {
        icon: "☕",
        name: "Stoneware Pour-Over Kit",
        price: "$36.00",
        was: "$88.00",
        urgency: "Clearance price",
      },
    ],
    footerLeft: "© NordicHome Outlet Store · Digital gift cards & cards accepted",
    footerRight: "Contact via web form only · Returns subject to 25% fee",
    telemetry: [
      "Protocol: HTTPS (Encrypted)",
      "Domain age: 21 days (Simulated)",
      "Risk score: 54 / 100",
      "Missing phone / street address",
    ],
    bannerTitle: "Pause & verify before buying from this outlet",
    bannerSummarySimple:
      "This site uses HTTPS, but it is very new and hides its contact details. Check reviews outside this website before paying.",
    bannerSummaryAdvanced:
      "Mixed signals: valid HTTPS transport, but 21-day domain age, hyphenated outlet pattern, and incomplete merchant identity.",
    indicators: [
      {
        title: "Recently created domain (21 days old)",
        detail: "New outlet domains lack an established track record of fulfilled orders.",
      },
      {
        title: "No phone number or physical business address",
        detail: "Customer support is limited to an anonymous contact form with restrictive return terms.",
      },
      {
        title: "Hyphenated outlet naming pattern",
        detail: "Domains ending in '-outlet-store.com' are commonly used to mimic better-known homeware brands.",
      },
    ],
    advice:
      "Search for independent reviews of the merchant or buy through a well-known marketplace with buyer protection instead.",
  },
  low: {
    id: "low",
    risk: "LOW",
    score: "8 / 100",
    classification: "No Obvious Warning Signs",
    url: "https://greenleafmarket.example/shop",
    domain: "greenleafmarket.example",
    protocolLabel: "HTTPS · Verified",
    protocolClass: "secure",
    shieldText: "NO OBVIOUS FLAGS · LOW",
    storeName: "GreenLeaf Market",
    promoBar: "SPRING PANTRY BUNDLES · 15% OFF ORDERS OVER $50 · FREE LOCAL PICKUP",
    heroTitle: "Everyday Pantry & Home Essentials",
    heroSubtitle: "Transparent pricing, 30-day returns, and verified neighborhood pickup.",
    countdown: "",
    navLinks: ["Pantry", "Household", "30-Day Returns", "Support (Mon–Fri)"],
    products: [
      {
        icon: "🫒",
        name: "Cold-Pressed Olive Oil (750ml)",
        price: "$18.50",
        was: "$21.00",
        urgency: "In stock · Ships in 2 days",
      },
      {
        icon: "🍵",
        name: "Organic Matcha Tin (100g)",
        price: "$24.00",
        was: "",
        urgency: "In stock · 4.8★ (142 local reviews)",
      },
      {
        icon: "🧺",
        name: "Refillable Soap Starter Bundle",
        price: "$32.00",
        was: "$37.00",
        urgency: "In stock · 30-day return eligible",
      },
    ],
    footerLeft: "© GreenLeaf Market Co. · 412 Cedar Ave · 30-Day Returns",
    footerRight: "Support: (555) 014-8820 · Mon–Fri 9am–5pm",
    telemetry: [
      "Protocol: HTTPS (Encrypted)",
      "Domain age: 9 years (Simulated)",
      "Risk score: 8 / 100",
      "Transparent merchant contact",
    ],
    bannerTitle: "No obvious warning signs found (Simulated check)",
    bannerSummarySimple:
      "This website uses a secure connection, realistic prices, and clear contact details. Still double-check before entering card info.",
    bannerSummaryAdvanced:
      "Simulated heuristic check found no obvious phishing or fake-store indicators. Remember: low risk does not guarantee merchant legitimacy.",
    indicators: [
      {
        title: "HTTPS encrypted connection",
        detail: "Traffic between the simulated browser and storefront is encrypted.",
      },
      {
        title: "Established domain & realistic pricing",
        detail: "No extreme countdown timers or unrealistic 80–90% liquidation pricing detected.",
      },
      {
        title: "Clear contact details & return policy",
        detail: "Physical address, phone hours, and standard 30-day return terms are visible.",
      },
    ],
    advice:
      "No obvious warning signs were found in this simulated check, but always verify unfamiliar sellers and never share one-time banking codes.",
  },
};

// DOM references
const accountMain = document.getElementById("account-main");
const signInPanel = document.getElementById("sign-in-panel");
const profileSetup = document.getElementById("profile-setup");
const demoSetupPanel = document.getElementById("demo-setup-panel");
const demoGuardianSetup = document.getElementById("demo-guardian-setup");
const demoGuardianDashboard = document.getElementById("demo-guardian-dashboard");
const appMain = document.getElementById("app-main");
const browserDemoMain = document.getElementById("browser-demo-main");
const appFooter = document.getElementById("app-footer");

const demoNav = document.getElementById("demo-nav");
const navDashboard = document.getElementById("nav-dashboard");
const navBrowserDemo = document.getElementById("nav-browser-demo");
const navGuardian = document.getElementById("nav-guardian");
const navGuardianBadge = document.getElementById("nav-guardian-badge");

const signOutButton = document.getElementById("sign-out");
const accountIdentity = document.getElementById("account-identity");
const sidebarProfileBox = document.getElementById("sidebar-profile-box");
const profileAvatarInitial = document.getElementById("profile-avatar-initial");
const profileSummaryMeta = document.getElementById("profile-summary-meta");
const profileSummaryExtra = document.getElementById("profile-summary-extra");
const editProfileBtn = document.getElementById("edit-profile-btn");
const userProfileModal = document.getElementById("user-profile-modal");
const editProfileForm = document.getElementById("edit-profile-form");
const editProfileStatus = document.getElementById("edit-profile-status");
const authStatus = document.getElementById("auth-status");
const profileStatus = document.getElementById("profile-status");
const preferenceNotice = document.getElementById("preference-notice");
const demoNotice = document.getElementById("demo-notice");

const emailForm = document.getElementById("email-form");
const otpForm = document.getElementById("otp-form");
const signupFields = document.getElementById("signup-fields");
const accountModeToggle = document.getElementById("account-mode-toggle");
const accountAgeNotice = document.getElementById("account-age-notice");
const profileForm = document.getElementById("profile-form");
const profileAgeNotice = document.getElementById("profile-age-notice");

const demoSetupForm = document.getElementById("demo-setup-form");
const demoSetupStatus = document.getElementById("demo-setup-status");
const demoLinkGuardianCheckbox = document.getElementById("demo-link-guardian");
const demoGuardianFields = document.getElementById("demo-guardian-fields");
const demoGuardianHint = document.getElementById("demo-guardian-hint");
const demoGuardianNameInput = document.getElementById("demo-guardian-setup-name");
const demoHighRiskAlertsCheckbox = document.getElementById("demo-high-risk-alerts");

const demoGuardianForm = document.getElementById("demo-guardian-form");
const demoGuardianStatus = document.getElementById("demo-guardian-status");
const guardianDashboardStatus = document.getElementById("guardian-dashboard-status");
const guardianPreviewButton = document.getElementById("guardian-preview-button");
const guardianAlertsToggle = document.getElementById("guardian-alerts-toggle");
const guardianAlertRuleBadge = document.getElementById("guardian-alert-rule-badge");
const guardianAlertsEmpty = document.getElementById("guardian-alerts-empty");
const guardianAlertsList = document.getElementById("guardian-alerts-list");
const guardianClearAlerts = document.getElementById("guardian-clear-alerts");
const guardianSampleActivity = document.getElementById("guardian-sample-activity");

const dashboardActivityList = document.getElementById("dashboard-activity-list");
const dashboardGuardianControls = document.getElementById("dashboard-guardian-controls");
const dashboardGuardianToggle = document.getElementById("dashboard-guardian-toggle");
const dashboardGuardianNameLabel = document.getElementById("dashboard-guardian-name-label");

const browserStopOverlay = document.getElementById("browser-stop-overlay");
const browserSafeLanding = document.getElementById("browser-safe-landing");
const browserWarningBanner = document.getElementById("browser-warning-banner");
const browserIndicatorsDrawer = document.getElementById("browser-indicators-drawer");
const guardianAlertToast = document.getElementById("guardian-alert-toast");
const shopPage = document.getElementById("shop-page");

let supabaseClient;
let currentUser;
let currentProfile;
let emailForOtp;
let accountMode = "signup";
let pendingProfile;
let demoSession;
let isDemoSession = false;
let currentScenarioId = "high";
let lastAlertTriggerKey = "";

function showStatus(container, message, isError = false) {
  container.textContent = message;
  container.hidden = !message;
  container.classList.toggle("error-message", isError);
}

function addTextElement(parent, tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) {
    element.className = className;
  }
  parent.append(element);
  return element;
}

function formatNowTime() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

function normalizeDemoSession(raw) {
  if (!raw || typeof raw !== "object") {
    return undefined;
  }
  const ageGroup = raw.age_group === "under18" ? "child" : raw.age_group;
  if (!Object.prototype.hasOwnProperty.call(MODE_BY_AGE_GROUP, ageGroup)) {
    return undefined;
  }
  const displayName = typeof raw.display_name === "string" ? raw.display_name.trim() : "";
  if (!displayName || displayName.length > 80) {
    return undefined;
  }
  const experienceMode = ["simple", "advanced"].includes(raw.experience_mode)
    ? raw.experience_mode
    : MODE_BY_AGE_GROUP[ageGroup];
  const guardianName =
    typeof raw.guardian_display_name === "string" && raw.guardian_display_name.trim()
      ? raw.guardian_display_name.trim().slice(0, 80)
      : "Jordan (Guardian)";
  const guardianLinked = isProtectedUserAgeGroup(ageGroup)
    ? true
    : Boolean(raw.guardian_linked);
  const highRiskAlerts =
    typeof raw.guardian_high_risk_alerts === "boolean"
      ? raw.guardian_high_risk_alerts
      : true;
  const flow = ["demo-setup", "guardian", "guardian-dashboard", "dashboard", "browser-demo"].includes(
    raw.flow,
  )
    ? raw.flow
    : "dashboard";

  const contactNote =
    typeof raw.contact_note === "string" ? raw.contact_note.trim().slice(0, 120) : "";

  return {
    display_name: displayName.slice(0, 80),
    age_group: ageGroup,
    experience_mode: experienceMode,
    contact_note: contactNote,
    guardian_linked: guardianLinked,
    guardian_display_name: guardianName,
    guardian_high_risk_alerts: highRiskAlerts,
    alerts: Array.isArray(raw.alerts) ? raw.alerts.slice(0, 20) : [],
    simulated_events: Array.isArray(raw.simulated_events) ? raw.simulated_events.slice(0, 15) : [],
    flow,
  };
}

function readDemoSession() {
  try {
    const stored = sessionStorage.getItem(DEMO_SESSION_KEY);
    if (!stored) {
      return undefined;
    }
    const parsed = normalizeDemoSession(JSON.parse(stored));
    if (!parsed) {
      sessionStorage.removeItem(DEMO_SESSION_KEY);
    }
    return parsed;
  } catch {
    return undefined;
  }
}

function storeDemoSession(session) {
  const normalized = normalizeDemoSession(session);
  if (!normalized) {
    return false;
  }
  try {
    sessionStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(normalized));
  } catch {
    return false;
  }
  demoSession = normalized;
  isDemoSession = true;
  return true;
}

function removeDemoSession() {
  try {
    sessionStorage.removeItem(DEMO_SESSION_KEY);
  } catch {
    return false;
  }
  demoSession = undefined;
  isDemoSession = false;
  return true;
}

function hideAllMainViews() {
  accountMain.hidden = true;
  signInPanel.hidden = true;
  profileSetup.hidden = true;
  demoSetupPanel.hidden = true;
  demoGuardianSetup.hidden = true;
  demoGuardianDashboard.hidden = true;
  appMain.hidden = true;
  browserDemoMain.hidden = true;
  appFooter.hidden = true;
}

function updateTopNav(activeView) {
  const showNav = Boolean(isDemoSession && demoSession && activeView !== "demo-setup");
  demoNav.hidden = !showNav;
  if (!showNav) {
    return;
  }
  navDashboard.classList.toggle("active", activeView === "dashboard");
  navBrowserDemo.classList.toggle("active", activeView === "browser-demo");
  navGuardian.classList.toggle("active", activeView === "guardian-dashboard");

  const hasGuardian = Boolean(demoSession.guardian_linked);
  navGuardian.hidden = !hasGuardian;
  const unreadCount = (demoSession.alerts || []).filter((item) => !item.acknowledged).length;
  navGuardianBadge.textContent = String(unreadCount);
  navGuardianBadge.hidden = unreadCount === 0;
}

function setAccountMode(mode) {
  accountMode = mode;
  const isSignUp = mode === "signup";
  signupFields.hidden = !isSignUp;
  for (const field of signupFields.querySelectorAll("input")) {
    field.required = isSignUp;
  }
  document.getElementById("account-heading").textContent = isSignUp
    ? "Create your ONESTOP account"
    : "Sign in to ONESTOP";
  document.getElementById("account-copy").textContent = isSignUp
    ? "Enter your details to choose your starting experience. We’ll verify your email with an ONESTOP sign-in code."
    : "Enter your email and we’ll send you an ONESTOP sign-in code.";
  document.getElementById("send-code-button").textContent = isSignUp
    ? "Create account and send code"
    : "Send my sign-in code";
  accountModeToggle.textContent = isSignUp
    ? "Already have an account? Sign in"
    : "New to ONESTOP? Create an account";
  showStatus(accountAgeNotice, "");
  if (!isSignUp) {
    pendingProfile = undefined;
  }
}

function updateSidebarProfileBox(profile, isDemo, subtitleOverride = "") {
  if (!profile) {
    sidebarProfileBox.hidden = true;
    return;
  }
  sidebarProfileBox.hidden = false;
  signOutButton.hidden = false;
  accountIdentity.hidden = false;

  const displayName = profile.display_name || "User";
  profileAvatarInitial.textContent = displayName.charAt(0).toUpperCase() || "U";
  accountIdentity.textContent = isDemo ? `${displayName} (Demo)` : displayName;

  if (subtitleOverride) {
    profileSummaryMeta.textContent = subtitleOverride;
  } else {
    const ageLabel = AGE_LABELS[profile.age_group] || profile.age_group || "";
    const modeLabel = profile.experience_mode === "simple" ? "Simple" : "Advanced";
    profileSummaryMeta.textContent = ageLabel ? `${ageLabel} · ${modeLabel}` : modeLabel;
  }

  const extraParts = [];
  if (profile.contact_note) {
    extraParts.push(profile.contact_note);
  } else if (isDemo && profile.guardian_linked) {
    extraParts.push(`Guardian: ${profile.guardian_display_name}`);
  }
  if (extraParts.length > 0) {
    profileSummaryExtra.textContent = extraParts.join(" · ");
    profileSummaryExtra.hidden = false;
  } else {
    profileSummaryExtra.textContent = "";
    profileSummaryExtra.hidden = true;
  }
  editProfileBtn.hidden = false;
}

function openUserProfileModal() {
  const active = isDemoSession && demoSession ? demoSession : currentProfile;
  if (!active) {
    return;
  }
  document.getElementById("edit-profile-name").value = active.display_name || "";
  document.getElementById("edit-profile-age").value = active.age_group || "18-39";
  document.getElementById("edit-profile-mode").value = active.experience_mode || "simple";
  document.getElementById("edit-profile-contact").value = active.contact_note || "";

  const guardianGroup = document.getElementById("edit-profile-guardian-group");
  guardianGroup.hidden = !isDemoSession;
  if (isDemoSession && demoSession) {
    const isUnder18 = isProtectedUserAgeGroup(demoSession.age_group);
    const linkedCheckbox = document.getElementById("edit-profile-guardian-linked");
    linkedCheckbox.checked = isUnder18 ? true : Boolean(demoSession.guardian_linked);
    linkedCheckbox.disabled = isUnder18;
    document.getElementById("edit-profile-guardian-name").value =
      demoSession.guardian_display_name || "Jordan (Guardian)";
    document.getElementById("edit-profile-alerts").checked = Boolean(
      demoSession.guardian_high_risk_alerts,
    );
  }
  showStatus(editProfileStatus, "");
  userProfileModal.hidden = false;
  document.getElementById("edit-profile-name").focus();
}

function showSignIn() {
  hideAllMainViews();
  accountMain.hidden = false;
  signInPanel.hidden = false;
  demoNav.hidden = true;
  demoNotice.hidden = true;
  guardianPreviewButton.hidden = true;
  sidebarProfileBox.hidden = true;
  userProfileModal.hidden = true;
  signOutButton.hidden = true;
  signOutButton.disabled = false;
  accountIdentity.hidden = true;
  document.body.classList.remove("authenticated", "mode-simple", "mode-advanced");
  currentUser = undefined;
  currentProfile = undefined;
  demoSession = undefined;
  isDemoSession = false;
  emailForOtp = undefined;
  pendingProfile = undefined;
  setAccountMode("signup");
  emailForm.hidden = false;
  otpForm.hidden = true;
  document.getElementById("send-code-button").disabled = !supabaseClient;
  document.getElementById("email-input").value = "";
  document.getElementById("otp-input").value = "";
  document.getElementById("display-name").value = "";
  for (const ageInput of signupFields.querySelectorAll('input[name="age-group"]')) {
    ageInput.checked = false;
  }
  showStatus(authStatus, "");
  if (typeof window !== "undefined" && typeof window.scrollTo === "function") {
    window.scrollTo(0, 0);
  }
}

function syncDemoSetupGuardianUI() {
  const selectedAge =
    demoSetupForm.querySelector('input[name="demo-age-group"]:checked')?.value || "18-39";
  const isUnder18 = isProtectedUserAgeGroup(selectedAge);
  if (isUnder18) {
    demoLinkGuardianCheckbox.checked = true;
    demoLinkGuardianCheckbox.disabled = true;
    demoGuardianHint.textContent =
      "Required for child and teen demo profiles so family alerts can be demonstrated.";
  } else {
    demoLinkGuardianCheckbox.disabled = false;
    demoGuardianHint.textContent =
      "Optional for adults: link a demo guardian to preview HIGH-risk family alerts.";
  }
  demoGuardianFields.hidden = !demoLinkGuardianCheckbox.checked;
  demoGuardianNameInput.required = demoLinkGuardianCheckbox.checked;
}

function showDemoSetup(prefillName = "") {
  hideAllMainViews();
  accountMain.hidden = false;
  demoSetupPanel.hidden = false;
  demoNav.hidden = true;
  sidebarProfileBox.hidden = true;
  userProfileModal.hidden = true;
  signOutButton.hidden = true;
  accountIdentity.hidden = true;
  document.body.classList.remove("authenticated", "mode-simple", "mode-advanced");
  const nameField = document.getElementById("demo-display-name");
  if (prefillName) {
    nameField.value = prefillName;
  } else if (!nameField.value.trim()) {
    nameField.value = "Alex";
  }
  if (demoSession) {
    nameField.value = demoSession.display_name;
    const ageRadio = demoSetupForm.querySelector(
      `input[name="demo-age-group"][value="${demoSession.age_group}"]`,
    );
    if (ageRadio) {
      ageRadio.checked = true;
    }
    const modeRadio = demoSetupForm.querySelector(
      `input[name="demo-experience-mode"][value="${demoSession.experience_mode}"]`,
    );
    if (modeRadio) {
      modeRadio.checked = true;
    }
    demoLinkGuardianCheckbox.checked = demoSession.guardian_linked;
    demoGuardianNameInput.value = demoSession.guardian_display_name;
    demoHighRiskAlertsCheckbox.checked = demoSession.guardian_high_risk_alerts;
  }
  syncDemoSetupGuardianUI();
  showStatus(demoSetupStatus, "");
  nameField.focus();
}

function applyMode(mode) {
  document.body.classList.toggle("mode-simple", mode === "simple");
  document.body.classList.toggle("mode-advanced", mode === "advanced");
  document.getElementById("mode-label").textContent =
    mode === "simple" ? "Simple Protection Mode" : "Advanced Protection Mode";
  document.getElementById("intro-heading").textContent =
    mode === "simple" ? "Pause. Check. Stay safe." : "Digital safety & scam protection";
  document.getElementById("intro-copy").textContent =
    mode === "simple"
      ? "Try our simulated browser protection to see how ONESTOP stops unsafe shopping websites, or check a link or message below."
      : "Launch the simulated browser protection demo to inspect STOP interventions, suspicious indicators, and guardian alerts.";
  document.getElementById("snapshot-mode").textContent =
    mode === "simple" ? "Simple" : "Advanced";
  document.getElementById("switch-mode-simple").classList.toggle("active", mode === "simple");
  document.getElementById("switch-mode-advanced").classList.toggle("active", mode === "advanced");
  document.getElementById("browser-mode-simple").classList.toggle("active", mode === "simple");
  document.getElementById("browser-mode-advanced").classList.toggle("active", mode === "advanced");
}

function renderActivityList(container, simulatedEvents = []) {
  container.replaceChildren();
  const combined = [...simulatedEvents, ...SAMPLE_ACTIVITY_ITEMS];
  for (const item of combined) {
    const li = document.createElement("li");
    li.className = "activity-item";

    const left = document.createElement("div");
    left.className = "activity-item-main";
    addTextElement(left, "span", item.risk, `risk-badge risk-${item.risk.toLowerCase()}`);

    const textWrap = document.createElement("div");
    textWrap.className = "activity-item-text";
    addTextElement(textWrap, "strong", item.title);
    addTextElement(textWrap, "small", `${item.detail} · ${item.time}`);
    left.append(textWrap);

    addTextElement(
      li,
      "span",
      item.origin,
      item.simulated ? "activity-origin-tag simulated" : "activity-origin-tag",
    );
    li.prepend(left);
    container.append(li);
  }
}

function updateDashboardSnapshot(profile, isDemo) {
  const ageBadge = document.getElementById("age-badge");
  const demoPill = document.getElementById("demo-pill");
  const checksCountEl = document.getElementById("snapshot-checks-count");
  const guardianStatusEl = document.getElementById("snapshot-guardian-status");
  const guardianSubEl = document.getElementById("snapshot-guardian-sub");
  const alertsCountEl = document.getElementById("snapshot-alerts-count");
  const alertsSubEl = document.getElementById("snapshot-alerts-sub");

  ageBadge.textContent = `Age ${AGE_LABELS[profile.age_group] || profile.age_group}`;
  ageBadge.hidden = false;
  demoPill.hidden = !isDemo;

  const simulatedCount = isDemo && demoSession ? demoSession.simulated_events.length : 0;
  checksCountEl.textContent = String(14 + simulatedCount);

  if (isDemo && demoSession) {
    const alertsCount = demoSession.alerts.length;
    alertsCountEl.textContent = String(alertsCount);
    alertsSubEl.textContent = alertsCount
      ? "Simulated HIGH-risk alerts generated"
      : "No alerts triggered yet";

    if (demoSession.guardian_linked) {
      guardianStatusEl.textContent = demoSession.guardian_high_risk_alerts
        ? "Linked · Alerts ON"
        : "Linked · Alerts OFF";
      guardianSubEl.textContent = `Guardian: ${demoSession.guardian_display_name}`;
    } else {
      guardianStatusEl.textContent = "Not linked";
      guardianSubEl.textContent = "Enable below to preview guardian alerts";
    }

    dashboardGuardianControls.hidden = isProtectedUserAgeGroup(profile.age_group);
    dashboardGuardianToggle.checked = Boolean(
      demoSession.guardian_linked && demoSession.guardian_high_risk_alerts,
    );
    dashboardGuardianNameLabel.textContent = demoSession.guardian_display_name;
    guardianPreviewButton.hidden = !demoSession.guardian_linked;
    renderActivityList(dashboardActivityList, demoSession.simulated_events);
  } else {
    alertsCountEl.textContent = "0";
    guardianStatusEl.textContent = "Not linked";
    guardianSubEl.textContent = "Account guardian sync coming soon";
    dashboardGuardianControls.hidden = true;
    guardianPreviewButton.hidden = true;
    renderActivityList(dashboardActivityList, []);
  }
}

function showApp(profile, user, isDemo = false) {
  currentProfile = profile;
  currentUser = user;
  isDemoSession = isDemo;
  if (!isDemo) {
    demoSession = undefined;
  } else if (demoSession) {
    demoSession.flow = "dashboard";
    storeDemoSession(demoSession);
  }

  hideAllMainViews();
  appMain.hidden = false;
  appFooter.hidden = false;

  demoNotice.hidden = !isDemo;
  if (isDemo) {
    demoNotice.textContent =
      isProtectedUserAgeGroup(profile.age_group)
        ? "Protected-user demo: simulated guardian alerts are active inside this browser session. Checks are not persisted to a server."
        : "Demo mode: sample metrics are clearly labelled. Browser protection runs as an interactive simulation inside ONESTOP.";
  }

  signOutButton.hidden = false;
  document.body.classList.add("authenticated");
  updateSidebarProfileBox(profile, isDemo);

  applyMode(profile.experience_mode);
  updateDashboardSnapshot(profile, isDemo);
  updateTopNav("dashboard");
}

function showProfileSetup(user, draft) {
  currentUser = user;
  hideAllMainViews();
  accountMain.hidden = false;
  profileSetup.hidden = false;
  demoNav.hidden = true;
  signOutButton.hidden = false;
  document.body.classList.add("authenticated");
  updateSidebarProfileBox(
    { display_name: user.email, experience_mode: "simple" },
    false,
    "Finish profile setup",
  );
  editProfileBtn.hidden = true;
  document.getElementById("profile-email").textContent =
    `Signed in as ${user.email}. Your email is managed by ONESTOP sign-in.`;
  if (draft) {
    document.getElementById("profile-display-name").value = draft.display_name;
    const ageInput = profileForm.querySelector(
      `input[name="age-group"][value="${draft.age_group}"]`,
    );
    if (ageInput) {
      ageInput.checked = true;
      ageInput.dispatchEvent(new Event("change", { bubbles: true }));
    }
  }
}

function showDemoGuardianSetup(session) {
  hideAllMainViews();
  accountMain.hidden = false;
  demoGuardianSetup.hidden = false;
  demoNav.hidden = true;
  signOutButton.hidden = false;
  document.body.classList.add("authenticated");
  updateSidebarProfileBox(session, true, "Protected user · Setup");
  editProfileBtn.hidden = true;
  document.getElementById("demo-protected-user").textContent =
    `${session.display_name} is under 18 and will start in Simple Protection mode.`;
  document.getElementById("demo-guardian-name").value =
    session.guardian_display_name || "Jordan (Guardian)";
  showStatus(demoGuardianStatus, "");
}

function renderGuardianDashboardAlerts(session) {
  const alerts = session.alerts || [];
  guardianClearAlerts.hidden = alerts.length === 0;
  guardianAlertsEmpty.hidden = alerts.length > 0;
  guardianAlertsList.hidden = alerts.length === 0;
  guardianAlertsList.replaceChildren();

  for (const alert of alerts) {
    const li = document.createElement("li");
    li.className = alert.acknowledged
      ? "guardian-alert-card acknowledged"
      : "guardian-alert-card";

    const top = document.createElement("div");
    top.className = "guardian-alert-top";

    const badges = document.createElement("div");
    badges.className = "guardian-alert-badges";
    addTextElement(badges, "span", "HIGH RISK", "risk-badge risk-high");
    addTextElement(badges, "span", "SIMULATED ALERT", "sample-pill");
    if (alert.acknowledged) {
      addTextElement(badges, "span", "Acknowledged", "meta-pill");
    }
    top.append(badges);
    addTextElement(top, "span", alert.timestamp, "guardian-alert-time");
    li.append(top);

    addTextElement(
      li,
      "p",
      `${alert.protectedUser} encountered a blocked shopping website: ${alert.domain}`,
      "guardian-alert-meta",
    );

    const reasons = document.createElement("ul");
    reasons.className = "guardian-alert-reasons";
    for (const reason of alert.indicators) {
      addTextElement(reasons, "li", reason);
    }
    li.append(reasons);

    if (!alert.acknowledged) {
      const ackBtn = addTextElement(
        li,
        "button",
        "Acknowledge simulated alert",
        "secondary-button compact-btn",
      );
      ackBtn.type = "button";
      ackBtn.addEventListener("click", () => {
        if (!demoSession) {
          return;
        }
        demoSession.alerts = demoSession.alerts.map((entry) =>
          entry.id === alert.id ? { ...entry, acknowledged: true } : entry,
        );
        storeDemoSession(demoSession);
        renderGuardianDashboardAlerts(demoSession);
        updateTopNav("guardian-dashboard");
      });
    }

    guardianAlertsList.append(li);
  }
}

function showDemoGuardianDashboard(session) {
  session.flow = "guardian-dashboard";
  storeDemoSession(session);
  hideAllMainViews();
  demoGuardianDashboard.hidden = false;
  appFooter.hidden = false;
  signOutButton.hidden = false;
  document.body.classList.add("authenticated");
  document.body.classList.remove("mode-simple", "mode-advanced");
  updateSidebarProfileBox(
    session,
    true,
    `Guardian view: ${session.guardian_display_name}`,
  );

  document.getElementById("guardian-dashboard-copy").textContent =
    `${session.guardian_display_name}'s simulated family view for ${session.display_name}.`;
  document.getElementById("guardian-child-name").textContent = session.display_name;
  document.getElementById("guardian-child-details").textContent =
    `${AGE_LABELS[session.age_group] || session.age_group} · ${
      session.experience_mode === "simple" ? "Simple" : "Advanced"
    } Protection`;

  guardianAlertsToggle.checked = Boolean(session.guardian_high_risk_alerts);
  guardianAlertRuleBadge.textContent = session.guardian_high_risk_alerts ? "ENABLED" : "PAUSED";
  guardianAlertRuleBadge.className = session.guardian_high_risk_alerts
    ? "risk-badge risk-low"
    : "risk-badge risk-medium";

  renderGuardianDashboardAlerts(session);
  renderActivityList(guardianSampleActivity, session.simulated_events || []);
  showStatus(guardianDashboardStatus, "");
  updateTopNav("guardian-dashboard");
}

function recordSimulatedEvent(scenario) {
  if (!isDemoSession || !demoSession) {
    return;
  }
  const eventEntry = {
    id: `sim-${Date.now()}`,
    risk: scenario.risk,
    title: `Simulated: ${scenario.risk === "HIGH" ? "STOP blocked" : "Inspected"} ${scenario.storeName}`,
    detail: scenario.domain,
    time: `Simulated · ${formatNowTime()}`,
    origin: "SIMULATED",
    simulated: true,
  };
  const filtered = (demoSession.simulated_events || []).filter(
    (entry) => entry.detail !== scenario.domain || entry.risk !== scenario.risk,
  );
  demoSession.simulated_events = [eventEntry, ...filtered].slice(0, 8);
  storeDemoSession(demoSession);
}

function maybeTriggerGuardianHighRiskAlert(scenario) {
  if (
    scenario.risk !== "HIGH" ||
    !isDemoSession ||
    !demoSession ||
    !demoSession.guardian_linked ||
    !demoSession.guardian_high_risk_alerts
  ) {
    return null;
  }

  const triggerKey = `${scenario.domain}:${demoSession.guardian_display_name}`;
  const alreadyHasRecent = (demoSession.alerts || []).some(
    (entry) => entry.domain === scenario.domain && !entry.acknowledged,
  );
  if (alreadyHasRecent && lastAlertTriggerKey === triggerKey) {
    return demoSession.alerts[0];
  }

  const newAlert = {
    id: `alert-${Date.now()}`,
    timestamp: formatNowTime(),
    protectedUser: demoSession.display_name,
    guardianName: demoSession.guardian_display_name,
    domain: scenario.domain,
    risk: "HIGH",
    indicators: scenario.simpleReasons.slice(0, 3),
    acknowledged: false,
  };
  demoSession.alerts = [newAlert, ...(demoSession.alerts || [])].slice(0, 10);
  lastAlertTriggerKey = triggerKey;
  storeDemoSession(demoSession);
  return newAlert;
}

function renderShoppingStorefront(scenario) {
  shopPage.replaceChildren();

  addTextElement(
    shopPage,
    "div",
    scenario.promoBar,
    `shop-promo-bar ${scenario.risk.toLowerCase()}`,
  );

  const header = document.createElement("header");
  header.className = "shop-header";
  addTextElement(header, "div", scenario.storeName, "shop-brand");
  const nav = document.createElement("div");
  nav.className = "shop-nav-links";
  for (const label of scenario.navLinks) {
    addTextElement(nav, "span", label);
  }
  header.append(nav);
  shopPage.append(header);

  const hero = document.createElement("section");
  hero.className = `shop-hero ${scenario.risk.toLowerCase()}`;
  const heroText = document.createElement("div");
  addTextElement(heroText, "h3", scenario.heroTitle);
  addTextElement(heroText, "p", scenario.heroSubtitle);
  hero.append(heroText);
  if (scenario.countdown) {
    addTextElement(hero, "div", scenario.countdown, "shop-countdown");
  }
  shopPage.append(hero);

  const feedbackBox = document.createElement("div");
  feedbackBox.className = "shop-checkout-feedback";
  feedbackBox.hidden = true;

  const productsGrid = document.createElement("section");
  productsGrid.className = "shop-products";
  for (const product of scenario.products) {
    const card = document.createElement("div");
    card.className = "shop-product-card";
    addTextElement(card, "div", product.icon, "shop-product-thumb");
    addTextElement(card, "strong", product.name);

    const priceRow = document.createElement("div");
    priceRow.className = "shop-price-row";
    addTextElement(priceRow, "span", product.price, "shop-price-now");
    if (product.was) {
      addTextElement(priceRow, "span", product.was, "shop-price-was");
    }
    card.append(priceRow);

    addTextElement(card, "span", product.urgency, "shop-stock-urgent");

    const buyBtn = addTextElement(
      card,
      "button",
      scenario.risk === "HIGH" ? "Instant Checkout Now" : "Add to Cart (Demo)",
      "shop-buy-btn",
    );
    buyBtn.type = "button";
    buyBtn.addEventListener("click", () => {
      feedbackBox.hidden = false;
      if (scenario.risk === "HIGH") {
        feedbackBox.className = "shop-checkout-feedback";
        feedbackBox.textContent =
          "ONESTOP Checkout Guard (Simulated): This HIGH-risk store asks for card details over an unencrypted HTTP form. Return to safety before entering any payment info.";
      } else if (scenario.risk === "MEDIUM") {
        feedbackBox.className = "shop-checkout-feedback";
        feedbackBox.textContent =
          "Simulated Cart Notice: Verify independent reviews and return address before completing checkout on a new outlet domain.";
      } else {
        feedbackBox.className = "shop-checkout-feedback safe";
        feedbackBox.textContent =
          `Demo Cart: Added "${product.name}". Always confirm the final payment domain before paying.`;
      }
    });
    productsGrid.append(card);
  }
  shopPage.append(productsGrid);
  shopPage.append(feedbackBox);

  const footer = document.createElement("footer");
  footer.className = "shop-footer";
  addTextElement(footer, "span", scenario.footerLeft);
  addTextElement(footer, "span", scenario.footerRight);
  shopPage.append(footer);
}

function renderIndicatorsDrawer(scenario, mode) {
  const drawerHeading = document.getElementById("drawer-heading");
  const drawerTelemetry = document.getElementById("drawer-telemetry");
  const drawerList = document.getElementById("drawer-indicators-list");
  const drawerAdvice = document.getElementById("drawer-advice");

  drawerHeading.textContent = `${scenario.storeName} (${scenario.risk} RISK)`;
  drawerTelemetry.replaceChildren();
  drawerTelemetry.hidden = mode !== "advanced";
  if (mode === "advanced") {
    for (const chip of scenario.telemetry) {
      addTextElement(drawerTelemetry, "span", chip, "telemetry-chip");
    }
  }

  drawerList.replaceChildren();
  for (const item of scenario.indicators) {
    const li = document.createElement("li");
    addTextElement(li, "strong", item.title);
    addTextElement(li, "span", item.detail);
    drawerList.append(li);
  }

  drawerAdvice.textContent = scenario.advice;
}

function loadBrowserScenario(scenarioId) {
  currentScenarioId = Object.prototype.hasOwnProperty.call(BROWSER_SCENARIOS, scenarioId)
    ? scenarioId
    : "high";
  const scenario = BROWSER_SCENARIOS[currentScenarioId];
  const activeProfile = isDemoSession && demoSession ? demoSession : currentProfile;
  const mode = activeProfile?.experience_mode || "simple";
  const ageGroup = activeProfile?.age_group || "18-39";

  // Scenario button states
  for (const btn of document.querySelectorAll(".scenario-btn")) {
    btn.classList.toggle("active", btn.dataset.scenario === currentScenarioId);
  }

  // Browser chrome
  const protocolBadge = document.getElementById("browser-protocol-badge");
  protocolBadge.textContent = scenario.protocolLabel;
  protocolBadge.className = `protocol-badge ${scenario.protocolClass}`;
  document.getElementById("browser-url-text").textContent = scenario.url;

  const shieldPill = document.getElementById("browser-shield-pill");
  shieldPill.textContent = scenario.shieldText;
  shieldPill.className = `onestop-shield-pill risk-${scenario.risk.toLowerCase()}`;

  // Reset sub-panels
  browserSafeLanding.hidden = true;
  browserIndicatorsDrawer.hidden = true;
  guardianAlertToast.hidden = true;
  document.getElementById("stop-why-details").hidden = true;

  renderShoppingStorefront(scenario);
  renderIndicatorsDrawer(scenario, mode);
  recordSimulatedEvent(scenario);

  if (scenario.risk === "HIGH") {
    browserWarningBanner.hidden = true;
    browserStopOverlay.hidden = false;

    const isUnder18 = isProtectedUserAgeGroup(ageGroup);
    const isChild = isChildAgeGroup(ageGroup);
    const isTeen = ageGroup === "teen";
    const isSimple = mode === "simple";
    const guardianName = activeProfile?.guardian_display_name || "your parent or guardian";
    const kidsCartoon = document.getElementById("stop-kids-cartoon");
    const reasonsBox = document.getElementById("stop-reasons-box");
    const toggleWhyBtn = document.getElementById("stop-toggle-why");
    const contactGuardianBtn = document.getElementById("stop-contact-guardian");
    const telemetryStrip = document.getElementById("stop-telemetry-strip");

    kidsCartoon.hidden = !isChild;
    reasonsBox.hidden = isChild;
    toggleWhyBtn.hidden = isChild;
    contactGuardianBtn.hidden = !(isUnder18 && isDemoSession && demoSession?.guardian_linked);

    if (isChild) {
      document.getElementById("stop-mode-tag").textContent = "Kid-Safe Shield · Under 18";
      document.getElementById("stop-overlay-heading").textContent =
        "Whoa! Do Not Enter This Website!";
      document.getElementById("stop-overlay-lead").textContent =
        "This shopping site is unsafe for kids and teens. Keep your info private and ask a grown-up for help.";
      document.getElementById("kids-guardian-title").textContent =
        `Contact ${guardianName}!`;
      document.getElementById("kids-guardian-copy").textContent =
        `Do not enter or click anything here. Go ask ${guardianName} right away!`;
      contactGuardianBtn.textContent = `Show ${guardianName}'s Alert`;
      document.getElementById("stop-return-safety").textContent = "Go Back to Safety";
      telemetryStrip.replaceChildren();
      telemetryStrip.hidden = true;
      document.getElementById("stop-proceed-demo").hidden = true;
    } else {
      document.getElementById("stop-return-safety").textContent = "Return to safety";
      document.getElementById("stop-mode-tag").textContent = isTeen
        ? `Teen Protection · ${isSimple ? "Simple" : scenario.score}`
        : isSimple
          ? `Simple Protection · ${AGE_LABELS[ageGroup] || "Guided"}`
          : `Advanced Protection · ${scenario.score}`;
      document.getElementById("stop-overlay-heading").textContent =
        isTeen && isSimple
          ? "Pause — this shopping website looks risky"
          : isSimple
            ? scenario.simpleHeading
            : scenario.advancedHeading;
      document.getElementById("stop-overlay-lead").textContent = isTeen
        ? `This store has warning signs. Review them and ask ${guardianName} before paying.`
        : isSimple
          ? scenario.simpleLeadAdult
          : scenario.advancedLead;

      telemetryStrip.replaceChildren();
      telemetryStrip.hidden = isSimple;
      if (!isSimple) {
        for (const chip of scenario.telemetry) {
          addTextElement(telemetryStrip, "span", chip, "telemetry-chip");
        }
      }

      const reasonsList = document.getElementById("stop-reasons-list");
      reasonsList.replaceChildren();
      const primaryReasons = isSimple
        ? scenario.simpleReasons
        : scenario.indicators.slice(0, 3).map((item) => `${item.title} — ${item.detail}`);
      for (const reason of primaryReasons) {
        addTextElement(reasonsList, "li", reason);
      }

      const detailsList = document.getElementById("stop-why-details-list");
      detailsList.replaceChildren();
      for (const indicator of scenario.indicators) {
        addTextElement(detailsList, "li", `${indicator.title}: ${indicator.detail}`);
      }

      document.getElementById("stop-proceed-demo").hidden =
        isSimple || isUnder18;
    }

    // Trigger guardian alert if linked and enabled
    const alert = maybeTriggerGuardianHighRiskAlert(scenario);
    const guardianBanner = document.getElementById("stop-guardian-status");
    const guardianBannerText = document.getElementById("stop-guardian-status-text");
    if (alert) {
      guardianBanner.hidden = false;
      guardianBannerText.textContent = `Simulated HIGH-risk alert generated for ${demoSession.guardian_display_name}'s Guardian Dashboard.`;
      guardianAlertToast.hidden = false;
      document.getElementById("guardian-alert-toast-text").textContent =
        `${demoSession.guardian_display_name} was notified of ${scenario.domain}.`;
    } else if (isDemoSession && demoSession && demoSession.guardian_linked) {
      guardianBanner.hidden = false;
      guardianBannerText.textContent =
        "Guardian is linked, but HIGH-risk alerts are paused in Guardian settings.";
    } else {
      guardianBanner.hidden = true;
    }
  } else {
    browserStopOverlay.hidden = true;
    browserWarningBanner.hidden = false;
    browserWarningBanner.className = `browser-warning-banner banner-${scenario.risk.toLowerCase()}`;

    const isUnder18 = isProtectedUserAgeGroup(ageGroup);
    const isChild = isChildAgeGroup(ageGroup);
    const guardianName = activeProfile?.guardian_display_name || "your parent or guardian";
    const badge = document.getElementById("banner-risk-badge");
    badge.textContent = `${scenario.risk} RISK`;
    badge.className = `risk-badge risk-${scenario.risk.toLowerCase()}`;
    document.getElementById("banner-title").textContent =
      isUnder18 && scenario.risk === "MEDIUM"
        ? `Ask ${guardianName} before shopping here`
        : scenario.bannerTitle;
    document.getElementById("banner-summary").textContent =
      isUnder18 && scenario.risk === "MEDIUM"
        ? `This store is not verified. Talk to ${guardianName} before clicking or buying anything.`
        : mode === "simple"
          ? scenario.bannerSummarySimple
          : scenario.bannerSummaryAdvanced;
    document.getElementById("banner-inspect-btn").hidden = isChild;
  }

  updateTopNav("browser-demo");
}

function showBrowserDemo(scenarioId = "high") {
  if (isDemoSession && demoSession) {
    demoSession.flow = "browser-demo";
    storeDemoSession(demoSession);
  }
  hideAllMainViews();
  browserDemoMain.hidden = false;
  appFooter.hidden = false;
  signOutButton.hidden = false;
  document.body.classList.add("authenticated");
  const activeProfile = isDemoSession && demoSession ? demoSession : currentProfile;
  if (activeProfile) {
    applyMode(activeProfile.experience_mode);
    updateSidebarProfileBox(activeProfile, isDemoSession);
  }
  loadBrowserScenario(scenarioId);
}

function returnToSafetyFromBrowser() {
  const scenario = BROWSER_SCENARIOS[currentScenarioId];
  browserStopOverlay.hidden = true;
  browserWarningBanner.hidden = true;
  browserIndicatorsDrawer.hidden = true;
  browserSafeLanding.hidden = false;
  document.getElementById("safe-landing-copy").textContent =
    `ONESTOP blocked ${scenario.domain} before any payment or personal details were entered.`;
  const safeGuardianBtn = document.getElementById("safe-open-guardian");
  safeGuardianBtn.hidden = !(
    isDemoSession &&
    demoSession &&
    demoSession.guardian_linked &&
    (demoSession.alerts || []).length > 0
  );
}

function switchActiveExperienceMode(newMode) {
  if (!["simple", "advanced"].includes(newMode)) {
    return;
  }
  if (isDemoSession && demoSession) {
    demoSession.experience_mode = newMode;
    storeDemoSession(demoSession);
    currentProfile = demoSession;
  } else if (currentProfile) {
    currentProfile.experience_mode = newMode;
  }
  applyMode(newMode);
  const active = isDemoSession && demoSession ? demoSession : currentProfile;
  if (active) {
    updateSidebarProfileBox(active, isDemoSession);
  }
  if (!browserDemoMain.hidden) {
    loadBrowserScenario(currentScenarioId);
  }
}

async function loadProfileOrSetup(user) {
  let profile;
  try {
    const result = await supabaseClient
      .from("profiles")
      .select("id, display_name, age_group, experience_mode")
      .eq("id", user.id)
      .maybeSingle();
    if (result.error) {
      throw result.error;
    }
    profile = result.data;
  } catch {
    showSignIn();
    showStatus(
      authStatus,
      "We couldn't load your profile. Check the Supabase profile-table setup and try again.",
      true,
    );
    return;
  }

  if (!profile) {
    if (pendingProfile) {
      try {
        const { data: createdProfile, error: createError } = await supabaseClient
          .from("profiles")
          .insert({
            id: user.id,
            ...pendingProfile,
          })
          .select("id, display_name, age_group, experience_mode")
          .single();
        if (createError) {
          throw createError;
        }
        pendingProfile = undefined;
        showApp(createdProfile, user);
      } catch {
        showProfileSetup(user, pendingProfile);
        showStatus(
          profileStatus,
          "Your sign-in worked, but we couldn't save your profile. Check the Supabase profile-table setup and try again.",
          true,
        );
      }
      return;
    }
    showProfileSetup(user);
    return;
  }
  pendingProfile = undefined;
  showApp(profile, user);
}

async function initializeAuth() {
  const storedDemoSession = readDemoSession();
  if (storedDemoSession) {
    demoSession = storedDemoSession;
    isDemoSession = true;
    if (storedDemoSession.flow === "guardian") {
      showDemoGuardianSetup(storedDemoSession);
    } else if (storedDemoSession.flow === "guardian-dashboard") {
      showDemoGuardianDashboard(storedDemoSession);
    } else if (storedDemoSession.flow === "browser-demo") {
      showBrowserDemo("high");
    } else {
      showApp(storedDemoSession, null, true);
    }
    return;
  }

  if (supabaseClient) {
    return;
  }

  try {
    const response = await fetch("/api/auth/config");
    const config = await response.json();
    if (isDemoSession) {
      return;
    }
    if (!response.ok) {
      throw new Error(config.error || "Account sign-in settings could not be loaded.");
    }
    if (!config.configured) {
      showStatus(authStatus, "");
      document.getElementById("send-code-button").disabled = true;
      return;
    }

    const { createClient } = await import(
      "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/+esm"
    );
    if (isDemoSession) {
      return;
    }
    supabaseClient = createClient(config.url, config.anonKey);
    document.getElementById("send-code-button").disabled = false;
    const { data, error } = await supabaseClient.auth.getSession();
    if (error) {
      throw error;
    }
    if (isDemoSession) {
      return;
    }
    if (data.session) {
      await loadProfileOrSetup(data.session.user);
    }
  } catch {
    showStatus(
      authStatus,
      "We couldn't connect to the sign-in service. Check your connection and account settings, then try again.",
      true,
    );
    document.getElementById("send-code-button").disabled = true;
  }
}

// Event Listeners: Account & Auth
emailForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!supabaseClient) {
    return;
  }

  const button = document.getElementById("send-code-button");
  const email = document.getElementById("email-input").value.trim();
  if (accountMode === "signup") {
    const formData = new FormData(emailForm);
    const ageGroup = formData.get("age-group");
    if (ageGroup === "under18") {
      showStatus(
        accountAgeNotice,
        "A parent or guardian must create a child profile. Guardian setup is the next account feature.",
        true,
      );
      return;
    }
    const mode = MODE_BY_AGE_GROUP[ageGroup];
    if (!mode) {
      showStatus(accountAgeNotice, "Choose an age group to continue.", true);
      return;
    }
    pendingProfile = {
      display_name: formData.get("display-name").trim(),
      age_group: ageGroup,
      experience_mode: mode,
    };
  }
  button.disabled = true;
  showStatus(authStatus, "");
  try {
    const { error } = await supabaseClient.auth.signInWithOtp({
      email,
      options: { shouldCreateUser: accountMode === "signup" },
    });
    if (error) {
      throw error;
    }
    emailForOtp = email;
    document.getElementById("otp-instructions").textContent =
      `Enter the ONESTOP sign-in code sent to ${email}.`;
    emailForm.hidden = true;
    otpForm.hidden = false;
    document.getElementById("otp-input").focus();
    showStatus(authStatus, "Code sent. Check your inbox and spam folder.");
  } catch {
    showStatus(
      authStatus,
      "We couldn't send a sign-in code. Check the email address or try again later.",
      true,
    );
  } finally {
    button.disabled = false;
  }
});

accountModeToggle.addEventListener("click", () => {
  setAccountMode(accountMode === "signup" ? "signin" : "signup");
});

document.getElementById("demo-button").addEventListener("click", () => {
  const typedName = document.getElementById("display-name").value.trim();
  const checkedAge = signupFields.querySelector('input[name="age-group"]:checked')?.value;
  if (checkedAge) {
    const demoAgeGroup = checkedAge === "under18" ? "child" : checkedAge;
    const demoAgeRadio = demoSetupForm.querySelector(
      `input[name="demo-age-group"][value="${demoAgeGroup}"]`,
    );
    if (demoAgeRadio) {
      demoAgeRadio.checked = true;
      const recommendedMode = MODE_BY_AGE_GROUP[demoAgeGroup];
      const modeRadio = demoSetupForm.querySelector(
        `input[name="demo-experience-mode"][value="${recommendedMode}"]`,
      );
      if (modeRadio) {
        modeRadio.checked = true;
      }
    }
  }
  showDemoSetup(typedName);
});

demoSetupForm.addEventListener("change", (event) => {
  if (event.target.name === "demo-age-group") {
    const recommendedMode = MODE_BY_AGE_GROUP[event.target.value];
    const modeRadio = demoSetupForm.querySelector(
      `input[name="demo-experience-mode"][value="${recommendedMode}"]`,
    );
    if (modeRadio) {
      modeRadio.checked = true;
    }
    syncDemoSetupGuardianUI();
  } else if (event.target === demoLinkGuardianCheckbox) {
    syncDemoSetupGuardianUI();
  }
});

demoSetupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const displayName = document.getElementById("demo-display-name").value.trim();
  const ageGroup = demoSetupForm.querySelector('input[name="demo-age-group"]:checked')?.value;
  const experienceMode = demoSetupForm.querySelector(
    'input[name="demo-experience-mode"]:checked',
  )?.value;
  const guardianLinked = isProtectedUserAgeGroup(ageGroup)
    ? true
    : demoLinkGuardianCheckbox.checked;
  const guardianName = demoGuardianNameInput.value.trim() || "Jordan (Guardian)";
  const highRiskAlerts = demoHighRiskAlertsCheckbox.checked;

  if (!displayName) {
    showStatus(demoSetupStatus, "Enter a display name to continue.", true);
    return;
  }
  if (!ageGroup || !MODE_BY_AGE_GROUP[ageGroup]) {
    showStatus(demoSetupStatus, "Select an age group to continue.", true);
    return;
  }

  const session = {
    display_name: displayName,
    age_group: ageGroup,
    experience_mode: experienceMode || MODE_BY_AGE_GROUP[ageGroup],
    guardian_linked: guardianLinked,
    guardian_display_name: guardianName,
    guardian_high_risk_alerts: highRiskAlerts,
    alerts: [],
    simulated_events: [],
    flow: "dashboard",
  };

  if (!storeDemoSession(session)) {
    showStatus(
      demoSetupStatus,
      "We couldn't save the demo session in this browser. Check browser storage and try again.",
      true,
    );
    return;
  }
  showApp(session, null, true);
});

document.getElementById("demo-setup-back").addEventListener("click", () => {
  showSignIn();
});

signupFields.addEventListener("change", (event) => {
  if (event.target.name === "age-group" && event.target.value === "under18") {
    showStatus(
      accountAgeNotice,
      "A parent or guardian must create a child profile. Guardian setup is the next account feature.",
      true,
    );
  } else if (event.target.name === "age-group") {
    showStatus(accountAgeNotice, "");
  }
});

otpForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!supabaseClient || !emailForOtp) {
    return;
  }

  const button = document.getElementById("verify-code-button");
  const token = document.getElementById("otp-input").value.trim();
  button.disabled = true;
  showStatus(authStatus, "");
  try {
    const { data, error } = await supabaseClient.auth.verifyOtp({
      email: emailForOtp,
      token,
      type: "email",
    });
    if (error) {
      throw error;
    }
    if (!data.user) {
      throw new Error("The sign-in service did not return an account.");
    }
    await loadProfileOrSetup(data.user);
  } catch {
    showStatus(
      authStatus,
      "That code could not be verified. Check it and try again, or request a new code.",
      true,
    );
  } finally {
    button.disabled = false;
  }
});

document.getElementById("change-email-button").addEventListener("click", () => {
  emailForOtp = undefined;
  otpForm.hidden = true;
  emailForm.hidden = false;
  document.getElementById("otp-input").value = "";
  showStatus(authStatus, "");
  document.getElementById("email-input").focus();
});

demoGuardianForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!isDemoSession || !demoSession) {
    return;
  }

  const guardianName = document.getElementById("demo-guardian-name").value.trim();
  if (!guardianName) {
    showStatus(
      demoGuardianStatus,
      "Enter a parent or guardian's name to continue.",
      true,
    );
    return;
  }

  const updatedSession = {
    ...demoSession,
    guardian_linked: true,
    guardian_display_name: guardianName,
    flow: "guardian-dashboard",
  };
  if (!storeDemoSession(updatedSession)) {
    showStatus(
      demoGuardianStatus,
      "We couldn't save this demo step in the browser. Check browser storage and try again.",
      true,
    );
    return;
  }
  showDemoGuardianDashboard(updatedSession);
});

document.getElementById("guardian-open-user-dashboard").addEventListener("click", () => {
  if (!isDemoSession || !demoSession) {
    return;
  }
  showApp(demoSession, null, true);
});

document.getElementById("guardian-launch-browser-demo").addEventListener("click", () => {
  showBrowserDemo("high");
});

document.getElementById("guardian-edit-button").addEventListener("click", () => {
  if (!isDemoSession || !demoSession) {
    return;
  }
  showDemoSetup();
});

guardianAlertsToggle.addEventListener("change", () => {
  if (!isDemoSession || !demoSession) {
    return;
  }
  demoSession.guardian_high_risk_alerts = guardianAlertsToggle.checked;
  storeDemoSession(demoSession);
  showDemoGuardianDashboard(demoSession);
});

guardianClearAlerts.addEventListener("click", () => {
  if (!isDemoSession || !demoSession) {
    return;
  }
  demoSession.alerts = [];
  lastAlertTriggerKey = "";
  storeDemoSession(demoSession);
  showDemoGuardianDashboard(demoSession);
});

guardianPreviewButton.addEventListener("click", () => {
  if (!isDemoSession || !demoSession || !demoSession.guardian_linked) {
    return;
  }
  showDemoGuardianDashboard(demoSession);
});

document.getElementById("demo-back-button").addEventListener("click", () => {
  showDemoSetup();
});

// Top Navigation & Dashboard Events
navDashboard.addEventListener("click", () => {
  if (isDemoSession && demoSession) {
    showApp(demoSession, null, true);
  }
});

navBrowserDemo.addEventListener("click", () => {
  showBrowserDemo(currentScenarioId || "high");
});

navGuardian.addEventListener("click", () => {
  if (isDemoSession && demoSession && demoSession.guardian_linked) {
    showDemoGuardianDashboard(demoSession);
  }
});

document.getElementById("try-browser-protection").addEventListener("click", () => {
  showBrowserDemo("high");
});

document.getElementById("switch-mode-simple").addEventListener("click", () => {
  switchActiveExperienceMode("simple");
});

document.getElementById("switch-mode-advanced").addEventListener("click", () => {
  switchActiveExperienceMode("advanced");
});

document.getElementById("browser-mode-simple").addEventListener("click", () => {
  switchActiveExperienceMode("simple");
});

document.getElementById("browser-mode-advanced").addEventListener("click", () => {
  switchActiveExperienceMode("advanced");
});

dashboardGuardianToggle.addEventListener("change", () => {
  if (!isDemoSession || !demoSession) {
    return;
  }
  demoSession.guardian_linked = dashboardGuardianToggle.checked;
  demoSession.guardian_high_risk_alerts = dashboardGuardianToggle.checked;
  storeDemoSession(demoSession);
  updateDashboardSnapshot(demoSession, true);
  updateTopNav("dashboard");
});

// Browser Demo Controls
document.getElementById("browser-back-dashboard").addEventListener("click", () => {
  if (isDemoSession && demoSession) {
    showApp(demoSession, null, true);
  } else if (currentProfile) {
    showApp(currentProfile, currentUser, false);
  }
});

for (const btn of document.querySelectorAll(".scenario-btn")) {
  btn.addEventListener("click", () => {
    loadBrowserScenario(btn.dataset.scenario);
  });
}

document.getElementById("browser-shield-pill").addEventListener("click", () => {
  const scenario = BROWSER_SCENARIOS[currentScenarioId];
  if (scenario.risk === "HIGH" && browserSafeLanding.hidden) {
    browserStopOverlay.hidden = !browserStopOverlay.hidden;
  } else {
    browserIndicatorsDrawer.hidden = !browserIndicatorsDrawer.hidden;
  }
});

document.getElementById("stop-toggle-why").addEventListener("click", () => {
  const detailsBox = document.getElementById("stop-why-details");
  detailsBox.hidden = !detailsBox.hidden;
});

document.getElementById("stop-return-safety").addEventListener("click", () => {
  returnToSafetyFromBrowser();
});

document.getElementById("stop-contact-guardian").addEventListener("click", () => {
  if (isDemoSession && demoSession && demoSession.guardian_linked) {
    showDemoGuardianDashboard(demoSession);
  }
});

document.getElementById("stop-proceed-demo").addEventListener("click", () => {
  browserStopOverlay.hidden = true;
  browserWarningBanner.hidden = false;
  browserWarningBanner.className = "browser-warning-banner banner-high";
  const badge = document.getElementById("banner-risk-badge");
  badge.textContent = "HIGH RISK";
  badge.className = "risk-badge risk-high";
  document.getElementById("banner-title").textContent =
    "Proceeding in Demo Inspection Mode — Do not enter real details";
  document.getElementById("banner-summary").textContent =
    "Simulated unsafe storefront visible for inspection.";
});

document.getElementById("banner-inspect-btn").addEventListener("click", () => {
  browserIndicatorsDrawer.hidden = !browserIndicatorsDrawer.hidden;
});

document.getElementById("banner-safe-btn").addEventListener("click", () => {
  returnToSafetyFromBrowser();
});

document.getElementById("drawer-close-btn").addEventListener("click", () => {
  browserIndicatorsDrawer.hidden = true;
});

document.getElementById("toast-open-guardian").addEventListener("click", () => {
  if (isDemoSession && demoSession && demoSession.guardian_linked) {
    showDemoGuardianDashboard(demoSession);
  }
});

document.getElementById("safe-back-dashboard").addEventListener("click", () => {
  if (isDemoSession && demoSession) {
    showApp(demoSession, null, true);
  } else if (currentProfile) {
    showApp(currentProfile, currentUser, false);
  }
});

document.getElementById("safe-try-another").addEventListener("click", () => {
  loadBrowserScenario("low");
});

document.getElementById("safe-open-guardian").addEventListener("click", () => {
  if (isDemoSession && demoSession && demoSession.guardian_linked) {
    showDemoGuardianDashboard(demoSession);
  }
});

// Profile setup & Sign out
profileForm.addEventListener("change", (event) => {
  if (event.target.name !== "age-group") {
    return;
  }

  const isUnder18 = isProtectedUserAgeGroup(event.target.value);
  const createButton = document.getElementById("create-profile-button");
  createButton.disabled = isUnder18;
  showStatus(
    profileAgeNotice,
    isUnder18
      ? "A parent or guardian must create a child profile. Guardian setup is the next account feature."
      : "",
    isUnder18,
  );

  const mode = MODE_BY_AGE_GROUP[event.target.value];
  if (mode) {
    document.getElementById("profile-mode-preview").textContent =
      `Your starting mode will be ${mode === "simple" ? "Simple" : "Advanced"} Protection.`;
  }
});

profileForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!supabaseClient || !currentUser) {
    return;
  }

  const formData = new FormData(profileForm);
  const ageGroup = formData.get("age-group");
  const mode = MODE_BY_AGE_GROUP[ageGroup];
  if (!mode) {
    showStatus(
      profileAgeNotice,
      "A parent or guardian must create a child profile before an under-18 user can continue.",
      true,
    );
    return;
  }

  const button = document.getElementById("create-profile-button");
  button.disabled = true;
  showStatus(profileStatus, "");
  try {
    const { data: profile, error } = await supabaseClient
      .from("profiles")
      .insert({
        id: currentUser.id,
        display_name: formData.get("display-name").trim(),
        age_group: ageGroup,
        experience_mode: mode,
      })
      .select("id, display_name, age_group, experience_mode")
      .single();
    if (error) {
      throw error;
    }
    showApp(profile, currentUser);
  } catch {
    showStatus(
      profileStatus,
      "We couldn't save your profile. Check the Supabase profile-table setup and try again.",
      true,
    );
  } finally {
    button.disabled = false;
  }
});

editProfileBtn.addEventListener("click", () => {
  openUserProfileModal();
});

document.getElementById("close-profile-modal").addEventListener("click", () => {
  userProfileModal.hidden = true;
});

userProfileModal.addEventListener("click", (event) => {
  if (event.target === userProfileModal) {
    userProfileModal.hidden = true;
  }
});

document.getElementById("edit-profile-age").addEventListener("change", (event) => {
  const isUnder18 = isProtectedUserAgeGroup(event.target.value);
  const linkedCheckbox = document.getElementById("edit-profile-guardian-linked");
  if (isUnder18) {
    linkedCheckbox.checked = true;
    linkedCheckbox.disabled = true;
    document.getElementById("edit-profile-mode").value =
      MODE_BY_AGE_GROUP[event.target.value];
  } else {
    linkedCheckbox.disabled = false;
  }
});

editProfileForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const displayName = document.getElementById("edit-profile-name").value.trim();
  const ageGroup = document.getElementById("edit-profile-age").value;
  const experienceMode = document.getElementById("edit-profile-mode").value;
  const contactNote = document.getElementById("edit-profile-contact").value.trim();

  if (!displayName) {
    showStatus(editProfileStatus, "Please enter a display name.", true);
    return;
  }

  if (isDemoSession && demoSession) {
    const guardianLinked =
      isProtectedUserAgeGroup(ageGroup)
        ? true
        : document.getElementById("edit-profile-guardian-linked").checked;
    const guardianName =
      document.getElementById("edit-profile-guardian-name").value.trim() || "Jordan (Guardian)";
    const highRiskAlerts = document.getElementById("edit-profile-alerts").checked;

    const updated = {
      ...demoSession,
      display_name: displayName,
      age_group: ageGroup,
      experience_mode: experienceMode,
      contact_note: contactNote,
      guardian_linked: guardianLinked,
      guardian_display_name: guardianName,
      guardian_high_risk_alerts: highRiskAlerts,
    };
    if (!storeDemoSession(updated)) {
      showStatus(editProfileStatus, "Could not save profile changes in this browser.", true);
      return;
    }
    currentProfile = demoSession;
    userProfileModal.hidden = true;

    if (!demoGuardianDashboard.hidden && demoSession.guardian_linked) {
      showDemoGuardianDashboard(demoSession);
    } else if (!browserDemoMain.hidden) {
      showBrowserDemo(currentScenarioId);
    } else {
      showApp(demoSession, null, true);
    }
    return;
  }

  if (supabaseClient && currentUser && currentProfile) {
    const saveBtn = document.getElementById("save-profile-modal");
    saveBtn.disabled = true;
    try {
      const { data: updatedProfile, error } = await supabaseClient
        .from("profiles")
        .update({
          display_name: displayName,
          age_group: ageGroup,
          experience_mode: experienceMode,
        })
        .eq("id", currentUser.id)
        .select("id, display_name, age_group, experience_mode")
        .single();
      if (error) {
        throw error;
      }
      currentProfile = { ...updatedProfile, contact_note: contactNote };
      userProfileModal.hidden = true;
      showApp(currentProfile, currentUser, false);
    } catch {
      showStatus(editProfileStatus, "Could not update profile right now.", true);
    } finally {
      saveBtn.disabled = false;
    }
  }
});

async function performSignOut() {
  const wasDemo = isDemoSession || Boolean(demoSession);
  removeDemoSession();

  if (!wasDemo && supabaseClient) {
    signOutButton.disabled = true;
    try {
      await supabaseClient.auth.signOut();
    } catch {
      // Still return to the sign-in view cleanly if the provider request fails.
    } finally {
      signOutButton.disabled = false;
    }
  }

  showSignIn();
}

document.getElementById("modal-sign-out").addEventListener("click", () => {
  userProfileModal.hidden = true;
  void performSignOut();
});

signOutButton.addEventListener("click", () => {
  void performSignOut();
});

// Real URL & Message Scanners
function showError(container, message) {
  container.replaceChildren();
  container.hidden = false;
  addTextElement(container, "p", message, "error-message");
}

function renderResult(container, result, isUrlResult) {
  container.replaceChildren();
  container.hidden = false;

  const heading = document.createElement("div");
  heading.className = "result-heading";
  addTextElement(heading, "span", result.risk, `risk-badge risk-${result.risk.toLowerCase()}`);
  addTextElement(heading, "h3", "What we found");
  container.append(heading);

  const list = document.createElement("ul");
  for (const finding of result.findings) {
    addTextElement(list, "li", finding.message);
  }
  container.append(list);

  addTextElement(container, "p", result.advice, "result-advice");

  if (isUrlResult && result.reputation) {
    addTextElement(container, "p", result.reputation.message, "reputation-note");
  }
  addTextElement(container, "p", result.disclaimer, "result-note");
}

async function submitCheck(form, endpoint, inputName, resultId, isUrlResult) {
  const button = form.querySelector("button");
  const container = document.getElementById(resultId);
  const input = form.elements.namedItem(inputName);
  button.disabled = true;
  button.textContent = "Checking…";
  container.hidden = true;

  try {
    const headers = { "Content-Type": "application/json" };
    if (isDemoSession && demoSession) {
      headers["X-Onestop-Demo"] = "true";
    } else {
      if (!supabaseClient) {
        throw new Error("Please sign in again before checking.");
      }
      const { data, error } = await supabaseClient.auth.getSession();
      if (error) {
        throw error;
      }
      if (!data.session) {
        throw new Error("Please sign in again before checking.");
      }
      headers.Authorization = `Bearer ${data.session.access_token}`;
    }

    const response = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify({ [inputName]: input.value }),
    });
    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.error || "We could not check that. Please try again.");
    }
    renderResult(container, result, isUrlResult);
  } catch (error) {
    showError(
      container,
      error instanceof Error ? error.message : "We could not complete the check. Please try again.",
    );
  } finally {
    button.disabled = false;
    button.textContent = isUrlResult ? "Check this website" : "Check this message";
  }
}

document.getElementById("url-form").addEventListener("submit", (event) => {
  event.preventDefault();
  submitCheck(event.currentTarget, "/api/scan-url", "url", "url-result", true);
});

document.getElementById("message-form").addEventListener("submit", (event) => {
  event.preventDefault();
  submitCheck(event.currentTarget, "/api/check-message", "message", "message-result", false);
});

initializeAuth();
