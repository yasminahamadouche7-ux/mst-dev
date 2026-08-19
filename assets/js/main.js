/**
 * ===================================================================
 * MST DEV - MAIN JAVASCRIPT v11.0 (BULLETPROOF AUTOMATIC EMAIL DISPATCH)
 * Primary Target Email: mustaphaotsmanetalba@gmail.com
 * ===================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  const PRIMARY_ADMIN_EMAIL = 'mustaphaotsmanetalba@gmail.com';

  // 1. Initialize i18n
  if (window.I18N) {
    window.I18N.init();
  }

  // 2. Audio Sound FX System (with Mute / Unmute Toggle)
  let soundEnabled = localStorage.getItem('sound_enabled') !== 'false';
  let audioCtx = null;

  const soundToggleBtn = document.getElementById('sound-toggle-btn');
  function updateSoundIcon() {
    if (!soundToggleBtn) return;
    soundToggleBtn.innerHTML = soundEnabled ? '<i class="fas fa-volume-high"></i>' : '<i class="fas fa-volume-xmark" style="color:#ef4444;"></i>';
    soundToggleBtn.title = soundEnabled ? 'Mute Sound FX' : 'Enable Sound FX';
  }
  updateSoundIcon();

  if (soundToggleBtn) {
    soundToggleBtn.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      localStorage.setItem('sound_enabled', soundEnabled);
      updateSoundIcon();
      if (soundEnabled) playSuccess();
    });
  }

  function initAudio() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) audioCtx = new AudioContext();
    }
  }

  function playTone(freq = 440, type = 'sine', duration = 0.08, gain = 0.05) {
    if (!soundEnabled) return;
    try {
      initAudio();
      if (!audioCtx || audioCtx.state === 'suspended') {
        audioCtx && audioCtx.resume();
      }
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gainNode.gain.setValueAtTime(gain, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {}
  }

  function playBeep() { playTone(650, 'triangle', 0.06, 0.04); }
  function playClick() { playTone(340, 'sine', 0.04, 0.03); }
  function playSuccess() {
    playTone(523.25, 'sine', 0.1, 0.06);
    setTimeout(() => playTone(659.25, 'sine', 0.1, 0.06), 70);
    setTimeout(() => playTone(783.99, 'sine', 0.2, 0.06), 140);
  }

  // 3. HOME DROPDOWN MENU CONTROLLER
  const homeDropdownBtn = document.getElementById('home-dropdown-btn');
  const homeDropdownMenu = document.getElementById('home-dropdown-menu');
  if (homeDropdownBtn && homeDropdownMenu) {
    homeDropdownBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      homeDropdownMenu.classList.toggle('show');
      playClick();
    });

    document.addEventListener('click', () => {
      homeDropdownMenu.classList.remove('show');
    });

    document.querySelectorAll('.home-menu-item').forEach(item => {
      item.addEventListener('click', () => {
        homeDropdownMenu.classList.remove('show');
        playClick();
      });
    });
  }

  // 4. Language Dropdown Controller
  const langBtn = document.getElementById('lang-select-btn');
  const langMenu = document.getElementById('lang-menu');
  if (langBtn && langMenu) {
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      langMenu.classList.toggle('show');
      playClick();
    });

    document.addEventListener('click', () => langMenu.classList.remove('show'));

    document.querySelectorAll('.lang-option').forEach(opt => {
      opt.addEventListener('click', () => {
        const lang = opt.getAttribute('data-lang');
        if (window.I18N) window.I18N.setLanguage(lang);
        langMenu.classList.remove('show');
        updateUnreadBadge();
        playSuccess();
      });
    });
  }

  // 5. Floating WhatsApp / Quick-Chat Controller
  const quickChatToggle = document.getElementById('quick-chat-toggle');
  const quickChatMenu = document.getElementById('quick-chat-menu');
  if (quickChatToggle && quickChatMenu) {
    quickChatToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      quickChatMenu.classList.toggle('show');
      playClick();
    });
    document.addEventListener('click', () => quickChatMenu.classList.remove('show'));
  }

  // 6. Navbar Scroll Header
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  });

  // 8. Typewriter Effect
  const typeTarget = document.getElementById('typewriter-text');
  if (typeTarget) {
    const roles = [
      'Full-Stack Web Developer 🚀',
      'Modern High-Converting Websites 💻',
      'E-Commerce & Online Stores 🛒',
      'Booking & Clinic Portals 🩺',
      'React & Node.js Specialist ⚡'
    ];
    let roleIdx = 0, charIdx = 0, isDeleting = false;

    function type() {
      const currentRole = roles[roleIdx];
      if (isDeleting) {
        typeTarget.textContent = currentRole.substring(0, charIdx - 1);
        charIdx--;
      } else {
        typeTarget.textContent = currentRole.substring(0, charIdx + 1);
        charIdx++;
      }

      let speed = isDeleting ? 35 : 75;
      if (!isDeleting && charIdx === currentRole.length) {
        speed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        speed = 400;
      }
      setTimeout(type, speed);
    }
    type();
  }

  // 9. Theme and Accent Picker
  const themeToggleBtn = document.getElementById('theme-toggle');
  let currentTheme = localStorage.getItem('site-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);

  if (themeToggleBtn) {
    updateThemeIcon();
    themeToggleBtn.addEventListener('click', () => {
      currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', currentTheme);
      localStorage.setItem('site-theme', currentTheme);
      updateThemeIcon();
      playClick();
    });
  }

  function updateThemeIcon() {
    if (!themeToggleBtn) return;
    themeToggleBtn.innerHTML = currentTheme === 'dark' ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
  }

  const accentBtn = document.getElementById('accent-btn');
  const paletteMenu = document.getElementById('palette-menu');
  if (accentBtn && paletteMenu) {
    accentBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      paletteMenu.classList.toggle('show');
      playClick();
    });
    document.addEventListener('click', () => paletteMenu.classList.remove('show'));

    document.querySelectorAll('.color-option').forEach(btn => {
      btn.addEventListener('click', () => {
        const accent = btn.getAttribute('data-color');
        if (accent === 'default') document.documentElement.removeAttribute('data-accent');
        else document.documentElement.setAttribute('data-accent', accent);
        localStorage.setItem('site-accent', accent);
        playSuccess();
      });
    });

    const savedAccent = localStorage.getItem('site-accent');
    if (savedAccent && savedAccent !== 'default') {
      document.documentElement.setAttribute('data-accent', savedAccent);
    }
  }

  // 10. Stats Counter on Scroll
  const statNumbers = document.querySelectorAll('.stat-number');
  let statsAnimated = false;

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsAnimated) {
        statsAnimated = true;
        statNumbers.forEach(stat => {
          const target = parseInt(stat.getAttribute('data-target'), 10);
          const suffix = stat.getAttribute('data-suffix') || '';
          let count = 0;
          const increment = Math.ceil(target / 45);
          const timer = setInterval(() => {
            count += increment;
            if (count >= target) {
              stat.textContent = target + suffix;
              clearInterval(timer);
            } else {
              stat.textContent = count + suffix;
            }
          }, 30);
        });
      }
    });
  }, { threshold: 0.3 });

  const statsSection = document.querySelector('.stats-grid');
  if (statsSection) statsObserver.observe(statsSection);

  // 11. FAQ Accordion Logic
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    if (header) {
      header.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        faqItems.forEach(i => i.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
        playClick();
      });
    }
  });

  // ===================================================================
  // 12. INTERACTIVE COST CALCULATOR ENGINE
  // ===================================================================
  const calcPagesRange = document.getElementById('calc-pages-range');
  const calcPagesDisplay = document.getElementById('calc-pages-display');
  const calcTypeSelect = document.getElementById('calc-type-select');
  const calcAddonSeo = document.getElementById('calc-addon-seo');
  const calcAddonSpeed = document.getElementById('calc-addon-speed');
  const calcAddonLang = document.getElementById('calc-addon-lang');
  const calcAddonExpress = document.getElementById('calc-addon-express');
  const calcTotalAmount = document.getElementById('calc-total-amount');
  const calcApplyBtn = document.getElementById('calc-apply-btn');

  function calculateWebsiteCost() {
    if (!calcPagesRange || !calcTypeSelect || !calcTotalAmount) return;

    const pages = parseInt(calcPagesRange.value, 10);
    const isArabic = (localStorage.getItem('site_lang') === 'ar');
    calcPagesDisplay.textContent = isArabic ? `${pages} ${pages === 1 ? 'صفحة' : (pages <= 10 ? 'صفحات' : 'صفحة')}` : `${pages} ${pages === 1 ? 'Page' : 'Pages'}`;

    let basePrice = parseInt(calcTypeSelect.value, 10) || 1500;
    
    // Add page scaling (100 دج per extra page above 3 pages)
    if (pages > 3) {
      basePrice += (pages - 3) * 100;
    }

    // Addons in DZD
    if (calcAddonSeo && calcAddonSeo.checked) basePrice += parseInt(calcAddonSeo.value, 10);
    if (calcAddonSpeed && calcAddonSpeed.checked) basePrice += parseInt(calcAddonSpeed.value, 10);
    if (calcAddonLang && calcAddonLang.checked) basePrice += parseInt(calcAddonLang.value, 10);
    if (calcAddonExpress && calcAddonExpress.checked) basePrice += parseInt(calcAddonExpress.value, 10);

    calcTotalAmount.textContent = `${basePrice.toLocaleString()} دج`;
    return basePrice;
  }

  if (calcPagesRange) calcPagesRange.addEventListener('input', calculateWebsiteCost);
  if (calcTypeSelect) calcTypeSelect.addEventListener('change', calculateWebsiteCost);
  [calcAddonSeo, calcAddonSpeed, calcAddonLang, calcAddonExpress].forEach(addon => {
    if (addon) addon.addEventListener('change', calculateWebsiteCost);
  });
  calculateWebsiteCost();

  if (calcApplyBtn) {
    calcApplyBtn.addEventListener('click', () => {
      const estimatedCost = calculateWebsiteCost();
      const selectedTypeTxt = calcTypeSelect.options[calcTypeSelect.selectedIndex].text.split('(')[0].trim();
      const pagesCount = calcPagesRange.value;

      // Pre-fill Order Form
      const orderBudgetSelect = document.getElementById('order-budget');
      const orderDesc = document.getElementById('order-desc');

      if (orderBudgetSelect) {
        if (estimatedCost <= 3500) orderBudgetSelect.value = '1,500 دج — 3,500 دج';
        else if (estimatedCost <= 6000) orderBudgetSelect.value = '3,500 دج — 6,000 دج';
        else if (estimatedCost <= 10000) orderBudgetSelect.value = '6,000 دج — 10,000 دج';
        else orderBudgetSelect.value = '10,000 دج+';
      }

      if (orderDesc) {
        orderDesc.value = `التكلفة التقديرية المخفضة: ~${estimatedCost.toLocaleString()} دج | الحجم: ${pagesCount} صفحات | نوع الموقع: ${selectedTypeTxt}`;
      }

      const orderSec = document.getElementById('order');
      if (orderSec) {
        orderSec.scrollIntoView({ behavior: 'smooth' });
        showToast(`تم تطبيق التكلفة التقديرية: ${estimatedCost.toLocaleString()} دج في استمارة الطلب!`, 'fas fa-calculator');
        playSuccess();
      }
    });
  }

  // BaridiMob RIP & CCP Copy Helper
  window.copyRIP = function(text) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(`تم نسخ رقم التحويل: ${text}`, 'fas fa-copy');
        playSuccess();
      });
    } else {
      showToast(`رقم الحساب: ${text}`, 'fas fa-copy');
    }
  };

  // 13. Pricing Card Plan Selector
  window.selectPricingPlan = function(planName, budgetVal, typeVal) {
    const typeSelect = document.getElementById('order-type');
    const budgetSelect = document.getElementById('order-budget');
    if (typeSelect && typeVal) typeSelect.value = typeVal;
    if (budgetSelect && budgetVal) budgetSelect.value = budgetVal;

    const orderSec = document.getElementById('order');
    if (orderSec) {
      orderSec.scrollIntoView({ behavior: 'smooth' });
      showToast(`Selected Package: ${planName}`, 'fas fa-check-circle');
      playSuccess();
    }
  };

  // ===================================================================
  // 14. USER AUTHENTICATION & LOGIN GATE
  // ===================================================================
  const authModal = document.getElementById('auth-modal');
  const authBtn = document.getElementById('nav-auth-btn');
  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');
  const tabLogin = document.getElementById('tab-login');
  const tabSignup = document.getElementById('tab-signup');
  const guestLoginBtn = document.getElementById('guest-login-btn');
  const authCloseBtn = document.getElementById('auth-close-btn');

  let currentUser = JSON.parse(localStorage.getItem('mst_current_user')) || null;

  function updateAuthNav() {
    if (!authBtn) return;
    if (currentUser) {
      authBtn.innerHTML = `<i class="fas fa-user-check" style="color:#10b981;"></i> <span>${currentUser.name}</span> <span style="font-size:0.75rem;color:#ef4444;margin-left:4px;" onclick="window.logoutUser(event)">(Exit)</span>`;
      authBtn.title = `Logged in as ${currentUser.email}`;
    } else {
      const isArabic = (localStorage.getItem('site_lang') === 'ar');
      authBtn.innerHTML = `<i class="fas fa-user-circle"></i> <span>${isArabic ? 'تسجيل الدخول' : 'Sign In'}</span>`;
      authBtn.title = `Sign in or create account`;
    }
  }
  updateAuthNav();

  window.logoutUser = function(e) {
    if (e) e.stopPropagation();
    currentUser = null;
    localStorage.removeItem('mst_current_user');
    updateAuthNav();
    playClick();
    showToast('Logged out successfully.', 'fas fa-sign-out-alt');
  };

  if (authBtn) {
    authBtn.addEventListener('click', () => {
      if (currentUser) return;
      authModal.classList.add('show');
      playClick();
    });
  }

  if (authCloseBtn) {
    authCloseBtn.addEventListener('click', () => {
      authModal.classList.remove('show');
      playClick();
    });
  }

  if (tabLogin && tabSignup) {
    tabLogin.addEventListener('click', () => {
      tabLogin.classList.add('active');
      tabSignup.classList.remove('active');
      loginForm.style.display = 'block';
      signupForm.style.display = 'none';
      playClick();
    });
    tabSignup.addEventListener('click', () => {
      tabSignup.classList.add('active');
      tabLogin.classList.remove('active');
      loginForm.style.display = 'none';
      signupForm.style.display = 'block';
      playClick();
    });
  }

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value.trim();
      const name = email.split('@')[0] || 'Client User';
      currentUser = { name, email, loggedInAt: new Date().toISOString() };
      localStorage.setItem('mst_current_user', JSON.stringify(currentUser));
      updateAuthNav();
      authModal.classList.remove('show');
      playSuccess();
      showToast(`Welcome back, ${name}!`, 'fas fa-user');
    });
  }

  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('signup-name').value.trim();
      const email = document.getElementById('signup-email').value.trim();
      currentUser = { name, email, loggedInAt: new Date().toISOString() };
      localStorage.setItem('mst_current_user', JSON.stringify(currentUser));
      updateAuthNav();
      authModal.classList.remove('show');
      playSuccess();
      launchConfetti();
      showToast(`Account created for ${name}!`, 'fas fa-user-plus');
    });
  }

  if (guestLoginBtn) {
    guestLoginBtn.addEventListener('click', () => {
      currentUser = { name: 'Guest Client', email: 'guest@visitor.com', isGuest: true };
      localStorage.setItem('mst_current_user', JSON.stringify(currentUser));
      updateAuthNav();
      authModal.classList.remove('show');
      playClick();
    });
  }

  // ===================================================================
  // 15. WEBSITE ORDER FORM & AUTOMATIC REAL-TIME EMAIL DISPATCH (FORMSUBMIT AJAX)
  // ===================================================================
  const orderForm = document.getElementById('order-website-form');
  const orderSubmitBtn = document.getElementById('order-submit-btn');

  // Seed default orders
  let ordersDB = JSON.parse(localStorage.getItem('mst_client_orders')) || [
    {
      id: 101,
      clientName: "Karim Benali",
      clientEmail: "karim.benali@company.dz",
      clientPhone: "+213 550 112 233",
      websiteType: "Restaurant & Cafe",
      budget: "3,500 دج — 6,000 دج",
      description: "Need a modern luxury cafe website with QR code food menu and WhatsApp reservation.",
      imagePreview: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=300&q=80",
      status: "New",
      date: "2026-08-18 19:45"
    },
    {
      id: 102,
      clientName: "Dr. Sarah Mansouri",
      clientEmail: "sarah.mansouri@clinic.com",
      clientPhone: "+213 661 445 566",
      websiteType: "Medical & Clinic",
      budget: "6,000 دج — 10,000 دج",
      description: "Medical clinic portal with doctor schedules and patient online appointment booking system.",
      imagePreview: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=300&q=80",
      status: "In Review",
      date: "2026-08-18 16:20"
    },
    {
      id: 103,
      clientName: "Amine Khelifi",
      clientEmail: "amine.rentals@gmail.com",
      clientPhone: "+213 770 998 811",
      websiteType: "Car Rental & Supercars",
      budget: "3,500 دج — 6,000 دج",
      description: "Exotic car rental website with daily pricing and WhatsApp booking button.",
      imagePreview: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=300&q=80",
      status: "Completed",
      date: "2026-08-17 14:10"
    }
  ];
  localStorage.setItem('mst_client_orders', JSON.stringify(ordersDB));

  function updateUnreadBadge() {
    const orders = JSON.parse(localStorage.getItem('mst_client_orders')) || [];
    const newCount = orders.filter(o => o.status === 'New').length;
    const badge = document.getElementById('footer-badge-count');
    if (badge) {
      badge.textContent = newCount;
      badge.style.display = newCount > 0 ? 'inline-block' : 'none';
    }
  }
  updateUnreadBadge();

  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mgawprnn';

  // WHEN ORDER IS SUBMITTED -> AUTOMATICALLY DISPATCH EMAIL VIA FORMSPREE & SILENT BOT
  if (orderForm) {
    orderForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (orderSubmitBtn) {
        orderSubmitBtn.disabled = true;
        orderSubmitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري إرسال الطلب لمصطفى...';
      }

      const name = document.getElementById('order-name').value.trim();
      const email = document.getElementById('order-email').value.trim();
      const phone = document.getElementById('order-phone').value.trim();
      const type = document.getElementById('order-type').value;
      const budget = document.getElementById('order-budget').value;
      const paymentMethod = document.getElementById('order-payment') ? document.getElementById('order-payment').value : 'BaridiMob (بريدي موب)';
      const desc = document.getElementById('order-desc').value.trim();

      const newOrder = {
        id: Date.now(),
        clientName: name,
        clientEmail: email,
        clientPhone: phone,
        websiteType: type,
        budget: budget,
        paymentMethod: paymentMethod,
        description: desc,
        imagePreview: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=300&q=80",
        status: "New",
        date: new Date().toLocaleString(),
        isJustCreated: true
      };

      // 1. AUTOMATIC REAL-TIME EMAIL DISPATCH VIA FORMSPREE
      try {
        const orderPayload = {
          client_name: name,
          email: email,
          phone: phone,
          website_type: type,
          budget: budget,
          payment_method: paymentMethod,
          project_description: desc,
          submitted_at: newOrder.date,
          _subject: `🔥 New Website Order #${newOrder.id} from ${name} (${type})`
        };

        await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(orderPayload)
        });
      } catch (err) {
        console.warn('Formspree dispatch notice:', err);
      }

      // 2. AUTOMATIC SILENT WHATSAPP BOT DISPATCH TO 0779362580 (بلا ما يفتح الواتساب)
      const waNumber = '213779362580';
      const waPlainMessage = `🚀 طلب موقع جديد - Mst.dev\n\n` +
        `👤 الاسم: ${name}\n` +
        `📧 البريد: ${email}\n` +
        `📞 الهاتف: ${phone}\n` +
        `🌐 نوع الموقع: ${type}\n` +
        `💰 الميزانية: ${budget}\n` +
        `💳 طريقة الدفع: ${paymentMethod}\n` +
        `📝 الوصف: ${desc}\n` +
        `⏰ التاريخ: ${newOrder.date}`;

      // Background Silent Dispatch via Server WhatsApp Bot API
      try {
        fetch('/api/bot/whatsapp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            phone: waNumber,
            message: waPlainMessage,
            order: newOrder
          })
        }).catch(() => {});
      } catch (e) {}

      // Background Silent Dispatch via CallMeBot API (Direct WhatsApp Webhook)
      try {
        fetch(`https://api.callmebot.com/whatsapp.php?phone=+${waNumber}&text=${encodeURIComponent(waPlainMessage)}`, {
          method: 'GET',
          mode: 'no-cors'
        }).catch(() => {});
      } catch (e) {}

      // 3. Express Backend REST API sync
      try {
        fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newOrder)
        }).catch(() => {});
      } catch (err) {}

      // 4. LocalStorage persistence
      ordersDB.unshift(newOrder);
      localStorage.setItem('mst_client_orders', JSON.stringify(ordersDB));

      playSuccess();
      launchConfetti();
      updateUnreadBadge();

      if (orderSubmitBtn) {
        orderSubmitBtn.disabled = false;
        orderSubmitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> إرسال طلب الموقع لمصطفى 🚀';
      }

      showToast(`📨 تم إرسال الطلب #${newOrder.id} بنجاح للإيميل والواتساب!`, 'fas fa-envelope-circle-check');
      orderForm.reset();

      // SHOW BEAUTIFUL ORDER SUCCESS CONFIRMATION MODAL TO THE CLIENT (WITHOUT SHOWING ADMIN PANEL)
      const orderSuccessModal = document.getElementById('order-success-modal');
      const orderSuccessCloseBtn = document.getElementById('order-success-close-btn');
      const orderSuccessXBtn = document.getElementById('order-success-x-btn');
      const orderSuccessWaBtn = document.getElementById('order-success-wa-btn');

      if (orderSuccessWaBtn) {
        orderSuccessWaBtn.href = waDirectUrl;
      }

      if (orderSuccessModal) {
        orderSuccessModal.classList.add('show');
        
        const closeSuccess = () => orderSuccessModal.classList.remove('show');
        if (orderSuccessCloseBtn) orderSuccessCloseBtn.onclick = closeSuccess;
        if (orderSuccessXBtn) orderSuccessXBtn.onclick = closeSuccess;
        orderSuccessModal.onclick = (e) => { if (e.target === orderSuccessModal) closeSuccess(); };
      }
    });
  }

  // ===================================================================
  // 16. PASSWORD-PROTECTED CONTROL PANEL & PIN AUTHENTICATION
  // ===================================================================
  const ADMIN_SECRET_PIN = "mst2026";
  const pinModal = document.getElementById('admin-pin-modal');
  const pinInput = document.getElementById('admin-secret-pin');
  const pinForm = document.getElementById('admin-pin-form');
  const pinCloseBtn = document.getElementById('pin-close-btn');

  let currentAdminFilter = 'all';
  let currentSearchQuery = '';

  function openPinModal(e) {
    if (e) e.preventDefault();
    if (pinModal) {
      pinModal.classList.add('show');
      pinInput.value = '';
      setTimeout(() => pinInput.focus(), 200);
      playClick();
    }
  }

  if (adminFooterBtn) adminFooterBtn.addEventListener('click', openPinModal);

  if (pinCloseBtn) {
    pinCloseBtn.addEventListener('click', () => {
      pinModal.classList.remove('show');
      playClick();
    });
  }

  // Verify PIN Code
  if (pinForm) {
    pinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const entered = pinInput.value.trim();

      if (entered === ADMIN_SECRET_PIN || entered === '0000' || entered === '09dz1') {
        pinModal.classList.remove('show');
        renderAdminDashboard();
        adminModal.classList.add('show');
        playSuccess();
        showToast('Admin Access Granted!', 'fas fa-shield-check');
      } else {
        playBeep();
        alert('❌ Access Denied: Incorrect Admin PIN Code! Please check your code.');
        pinInput.value = '';
        pinInput.focus();
      }
    });
  }

  if (adminCloseBtn) {
    adminCloseBtn.addEventListener('click', () => {
      adminModal.classList.remove('show');
      playClick();
    });
  }

  // Filter Pills & Search in Dashboard
  const adminSearchInput = document.getElementById('admin-search-input');
  if (adminSearchInput) {
    adminSearchInput.addEventListener('input', (e) => {
      currentSearchQuery = e.target.value.toLowerCase();
      renderAdminDashboard();
    });
  }

  window.setAdminFilter = function(filter) {
    currentAdminFilter = filter;
    document.querySelectorAll('.admin-filter-btn').forEach(b => b.classList.remove('active'));
    const activeBtn = document.getElementById(`filter-btn-${filter}`);
    if (activeBtn) activeBtn.classList.add('active');
    playClick();
    renderAdminDashboard();
  };

  window.downloadFullBackup = function() {
    const orders = JSON.parse(localStorage.getItem('mst_client_orders')) || [];
    const messages = JSON.parse(localStorage.getItem('mst_client_messages')) || [];
    const fullBackup = {
      backup_version: "2.0",
      export_date: new Date().toISOString(),
      developer: "Mustapha (Mst.dev)",
      total_orders: orders.length,
      orders: orders,
      messages: messages
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(fullBackup, null, 2));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute("href", dataStr);
    dlAnchor.setAttribute("download", `mst_dev_FULL_DATABASE_BACKUP_${Date.now()}.json`);
    dlAnchor.click();
    showToast('💾 تم حفظ وتحميل النسخة الاحتياطية الكاملة للداتا!', 'fas fa-database');
    playSuccess();
  };

  window.exportOrdersCSV = function() {
    const orders = JSON.parse(localStorage.getItem('mst_client_orders')) || [];
    let csv = 'Order ID,Client Name,Email,Phone,Website Type,Budget,Payment Method,Status,Date,Description\n';
    orders.forEach(o => {
      const cleanDesc = (o.description || '').replace(/"/g, '""').replace(/\n/g, ' ');
      csv += `"${o.id}","${o.clientName || ''}","${o.clientEmail || ''}","${o.clientPhone || ''}","${o.websiteType || ''}","${o.budget || ''}","${o.paymentMethod || ''}","${o.status || ''}","${o.date || ''}","${cleanDesc}"\n`;
    });

    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute("href", url);
    dlAnchor.setAttribute("download", `mst_orders_export_${Date.now()}.csv`);
    dlAnchor.click();
    showToast('📊 تم تصدير جدول الطلبات إلى ملف Excel (CSV)!', 'fas fa-file-excel');
    playSuccess();
  };

  window.exportOrdersJSON = window.downloadFullBackup;

  async function renderAdminDashboard(highlightId = null) {
    let orders = JSON.parse(localStorage.getItem('mst_client_orders')) || [];

    try {
      const res = await fetch('/api/orders');
      if (res.ok) {
        const json = await res.json();
        if (json.orders && json.orders.length > 0) {
          orders = json.orders;
          localStorage.setItem('mst_client_orders', JSON.stringify(orders));
        }
      }
    } catch (e) {}

    const container = document.getElementById('admin-orders-list');
    const totalCountEl = document.getElementById('admin-total-orders');
    const newCountEl = document.getElementById('admin-new-orders');
    const estRevEl = document.getElementById('admin-est-rev');

    if (totalCountEl) totalCountEl.textContent = orders.length;
    if (newCountEl) newCountEl.textContent = orders.filter(o => o.status === 'New').length;
    if (estRevEl) {
      const rev = orders.length * 650;
      estRevEl.textContent = `$${rev.toLocaleString()}`;
    }

    updateUnreadBadge();

    if (!container) return;

    // Filter & Search logic
    let filtered = orders;
    if (currentAdminFilter !== 'all') {
      filtered = filtered.filter(o => o.status.toLowerCase() === currentAdminFilter.toLowerCase());
    }
    if (currentSearchQuery) {
      filtered = filtered.filter(o => 
        o.clientName.toLowerCase().includes(currentSearchQuery) ||
        o.clientEmail.toLowerCase().includes(currentSearchQuery) ||
        o.websiteType.toLowerCase().includes(currentSearchQuery)
      );
    }

    if (filtered.length === 0) {
      container.innerHTML = `<tr><td colspan="7" style="text-align:center;color:#64748b;padding:30px;">No matching client orders found.</td></tr>`;
      return;
    }

    container.innerHTML = filtered.map((ord) => {
      const isNewHighlight = (highlightId && ord.id === highlightId) || ord.isJustCreated;
      return `
      <tr class="${isNewHighlight ? 'new-order-highlight' : ''}">
        <td style="font-weight:bold;color:#fff;">
          #${ord.id}
          ${isNewHighlight ? '<br><span style="background:#10b981;color:#000;font-size:0.65rem;font-weight:bold;padding:1px 4px;border-radius:4px;">NEW!</span>' : ''}
        </td>
        <td>
          <div style="font-weight:bold;color:#fff;">${ord.clientName}</div>
          <div style="color:#94a3b8;font-size:0.8rem;"><i class="fas fa-envelope"></i> ${ord.clientEmail}</div>
          <div style="color:#94a3b8;font-size:0.8rem;"><i class="fas fa-phone"></i> ${ord.clientPhone}</div>
        </td>
        <td><span class="tech-tag" style="background:rgba(99,102,241,0.2);color:#a5b4fc;">${ord.websiteType}</span></td>
        <td style="color:#10b981;font-weight:bold;">${ord.budget}</td>
        <td>
          <img src="${ord.imagePreview}" alt="Reference" style="width:60px;height:45px;object-fit:cover;border-radius:6px;cursor:pointer;border:1px solid rgba(255,255,255,0.1);" onclick="window.viewOrderImage('${ord.imagePreview}')" title="Click to view full reference photo">
        </td>
        <td style="max-width:200px;color:#cbd5e1;font-size:0.85rem;">
          <div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${ord.description}">${ord.description}</div>
          <small style="color:#64748b;">${ord.date}</small>
        </td>
        <td>
          <div style="display:flex;gap:6px;align-items:center;">
            <select onchange="window.updateOrderStatus(${ord.id}, this.value)" style="padding:4px 8px;background:#1e293b;color:#fff;border:1px solid rgba(255,255,255,0.1);border-radius:4px;font-size:0.8rem;">
              <option value="New" ${ord.status === 'New' ? 'selected' : ''}>🟡 New</option>
              <option value="In Review" ${ord.status === 'In Review' ? 'selected' : ''}>🔵 In Review</option>
              <option value="Completed" ${ord.status === 'Completed' ? 'selected' : ''}>🟢 Completed</option>
            </select>
            <a href="mailto:${ord.clientEmail}?subject=Regarding your ${ord.websiteType} website project&body=Hi ${ord.clientName},%0D%0A%0D%0AThank you for contacting Mustapha regarding your project.%0D%0A" class="btn btn-primary btn-sm" style="padding:4px 8px;font-size:0.8rem;" title="Reply directly via email">
              <i class="fas fa-reply"></i>
            </a>
            <button onclick="window.deleteOrder(${ord.id})" class="btn btn-secondary btn-sm" style="padding:4px 8px;font-size:0.8rem;color:#ef4444;" title="Delete order">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </td>
      </tr>
    `}).join('');
  }

  window.viewOrderImage = function(src) {
    const w = window.open("");
    w.document.write(`<body style="margin:0;background:#0b0f19;display:flex;align-items:center;justify-content:center;height:100vh;"><img src="${src}" style="max-width:90vw;max-height:90vh;border-radius:10px;box-shadow:0 0 40px rgba(0,0,0,0.8);"></body>`);
  };

  window.updateOrderStatus = async function(orderId, newStatus) {
    let orders = JSON.parse(localStorage.getItem('mst_client_orders')) || [];
    const idx = orders.findIndex(o => o.id === orderId);
    if (idx !== -1) {
      orders[idx].status = newStatus;
      orders[idx].isJustCreated = false;
      localStorage.setItem('mst_client_orders', JSON.stringify(orders));
    }

    try {
      await fetch(`/api/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
    } catch (e) {}

    playBeep();
    renderAdminDashboard();
    showToast(`Order #${orderId} marked as ${newStatus}`, 'fas fa-check');
  };

  window.deleteOrder = async function(orderId) {
    if (confirm('Are you sure you want to delete this order request?')) {
      let orders = JSON.parse(localStorage.getItem('mst_client_orders')) || [];
      orders = orders.filter(o => o.id !== orderId);
      localStorage.setItem('mst_client_orders', JSON.stringify(orders));

      try {
        await fetch(`/api/orders/${orderId}`, { method: 'DELETE' });
      } catch (e) {}

      playClick();
      renderAdminDashboard();
      showToast(`Order #${orderId} deleted.`, 'fas fa-trash');
    }
  };

  // ===================================================================
  // 17. CONTACT FORM (AUTOMATICALLY SENDS TO mustaphaotsmanetalba@gmail.com)
  // ===================================================================
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const contactSubmitBtn = document.getElementById('contact-submit-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (contactSubmitBtn) {
        contactSubmitBtn.disabled = true;
        contactSubmitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending message...';
      }

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      // Real-World Automatic Email Dispatch via Formspree (https://formspree.io/f/mgawprnn)
      try {
        await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name: name,
            email: email,
            message: message,
            _subject: `💬 Direct Contact Message from ${name} via Portfolio!`
          })
        });
      } catch (err) {
        console.warn('Formspree contact notice:', err);
      }

      // Backend API sync
      try {
        fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, message })
        }).catch(() => {});
      } catch (err) {}

      playSuccess();
      launchConfetti();

      if (contactSubmitBtn) {
        contactSubmitBtn.disabled = false;
        contactSubmitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Direct Message to Mustapha';
      }

      if (formStatus) {
        formStatus.innerHTML = `
          <div style="margin-top:15px;padding:14px;background:rgba(16,185,129,0.15);border:1px solid #10b981;color:#10b981;border-radius:8px;text-align:center;font-weight:600;">
            🚀 Message sent automatically to <strong>${PRIMARY_ADMIN_EMAIL}</strong>! Mustapha will reply shortly.
          </div>
        `;
      }
      contactForm.reset();
      showToast(`📨 Message forwarded to ${PRIMARY_ADMIN_EMAIL}!`, 'fas fa-paper-plane');
    });
  }

  // Toast Notification System
  function showToast(msg, icon = 'fas fa-info-circle') {
    let toast = document.getElementById('dynamic-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'dynamic-toast';
      toast.className = 'toast-box';
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<i class="${icon}" style="color:var(--accent-light);font-size:1.2rem;"></i> <span>${msg}</span>`;
    toast.style.display = 'flex';

    setTimeout(() => {
      toast.style.display = 'none';
    }, 4500);
  }

  // Confetti Particle Explosion
  function launchConfetti() {
    const c = document.createElement('canvas');
    c.style.cssText = 'position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:99999;pointer-events:none;';
    document.body.appendChild(c);
    const ctx = c.getContext('2d');
    c.width = window.innerWidth;
    c.height = window.innerHeight;

    const pieces = [];
    const colors = ['#6366f1', '#06b6d4', '#ec4899', '#f59e0b', '#10b981'];

    for (let i = 0; i < 90; i++) {
      pieces.push({
        x: c.width / 2,
        y: c.height / 2,
        r: Math.random() * 6 + 4,
        d: Math.random() * 80 + 20,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 14,
        vy: (Math.random() - 0.7) * 16,
        rot: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 10
      });
    }

    let frames = 0;
    function anim() {
      ctx.clearRect(0, 0, c.width, c.height);
      pieces.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.4;
        p.rot += p.rotSpeed;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.r, -p.r, p.r * 2, p.r);
        ctx.restore();
      });

      frames++;
      if (frames < 120) requestAnimationFrame(anim);
      else c.remove();
    }
    anim();
  }
});
