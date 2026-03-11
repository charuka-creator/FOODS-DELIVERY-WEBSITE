// Common UI elements and Cart Drawer logic
const currentLang = localStorage.getItem('greenhut_lang') || 'en';

const translations = {
    en: {
        'nav.home': 'Home',
        'nav.menu': 'Menu',
        'nav.cakes': 'Cakes & Sweets',
        'nav.admin': 'Admin',
        'nav.lang_toggle': 'සිංහල',
        'shop.closed': '⚠️ The Shop is Currently Closed. All items are Sold Out. Check back later!',
        'footer.desc': 'Authentic Sri Lankan taste, fresh ingredients, and love in every bite. Your daily flavor stop.',
        'footer.links': 'Quick Links',
        'footer.order_food': 'Order Food',
        'footer.order_cakes': 'Order Cakes',
        'footer.contact': 'Contact Us',
        'cart.title': 'Your Order',
        'cart.total': 'Total Amount:',
        'cart.whatsapp': 'Order via WhatsApp',
        'cart.empty': 'Your cart is empty',
        'cart.browse': 'Browse Menu',
        'cart.order_type': 'Order Type',
        'cart.delivery': 'Delivery',
        'cart.takeaway': 'Takeaway',
        'cart.address': 'Your Delivery Address',
        'cart.whatsapp_delivery_msg': '_Please confirm if the above address is within your delivery area and let me know the delivery charge!_\n_කරුණාකර ඉහත ලිපිනයට ඩිලිවරි කළ හැකිද සහ ඩිලිවරි ගාස්තුව කීයද යන්න දැනුම් දෙන්න!_',
        'cart.whatsapp_pickup_msg': '_Please let me know when this will be ready for pickup._\n_කරුණාකර මෙය රැගෙන යාමට සූදානම් වූ පසු මට දැනුම් දෙන්න._',
        'word.rs': 'Rs.',
        'word.out': 'Out',
        'item.add': 'ADD ITEM',
        'item.select_size': 'ADD ITEMS',
        'modal.select_size': 'Select Size',
        'modal.choose': 'Choose your preferred portion size.',
        'modal.cancel': 'Cancel',
        'modal.portion': 'Portion',
        'modal.full': 'Full Portion',
        'modal.half': 'Half Portion',
        'toast.added': 'added to cart!',
        'home.subtitle': 'Taste the Tradition',
        'home.title_1': 'Authentic ',
        'home.title_2': 'Sri Lankan ',
        'home.title_3': 'Flavors.',
        'home.desc': 'From sizzling Kottu to rich Rice and Curry. Experience the ultimate comfort food right here at Green Hut.',
        'home.explore': 'Explore Menu',
        'home.specialBtn': "Today's Special",
        'home.specialTitle1': 'Special ',
        'home.specialTitle2': 'Offers',
        'home.fav1': 'Our ',
        'home.fav2': 'Favorites',
        'home.menu_view': 'View Full Menu',
        'menu.title1': 'Our ',
        'menu.title2': 'Menu',
        'menu.desc': 'Freshly prepared dishes crafted with authentic spices and love.',
        'cakes.subtitle': 'Sweet Treats & Celebrations',
        'cakes.title1': 'Cakes & ',
        'cakes.title2': 'Sweets',
        'cakes.desc': 'Pre-order our delicious Birthday Cakes, party treats, and traditional Avurudu Sweets for your special occasions.',
        'home.specialMenu': "Today's Special Menu",
        'home.rcTitle': "Green Hut Rice & Curry",
        'home.addOrder': "Add to Order",
        'home.notAvail': "Not Available Today",
        'home.notAvailDesc': "Sorry, our Rice and Curry is sold out or not prepared for today. Check back tomorrow!",
        'item.unavailable': 'Sold Out',
        'item.request': 'Request',
        'item.requested': 'Requested'
    },
    si: {
        'nav.home': 'මුල් පිටුව',
        'nav.menu': 'මෙනුව',
        'nav.cakes': 'කේක් සහ රසකැවිලි',
        'nav.admin': 'පරිපාලක',
        'nav.lang_toggle': 'English',
        'shop.closed': '⚠️ වෙළඳසැල දැනට වසා ඇත. අද දිනට ආහාර විකිණී අවසන්. පසුව පැමිණෙන්න!',
        'footer.desc': 'නියම ශ්‍රී ලාංකීය රසය, නැවුම් අමුද්‍රව්‍ය. ඔබේ දෛනික රස විඳීමේ නැවතුම.',
        'footer.links': 'ඉක්මන් සබැඳි',
        'footer.order_food': 'ආහාර ඇණවුම්',
        'footer.order_cakes': 'කේක් ඇණවුම්',
        'footer.contact': 'අපව අමතන්න',
        'cart.title': 'ඔබගේ ඇණවුම',
        'cart.total': 'මුළු මුදල:',
        'cart.whatsapp': 'WhatsApp හරහා ඇණවුම් කරන්න',
        'cart.empty': 'ඔබගේ කරත්තය හිස්ය',
        'cart.browse': 'මෙනුව බලන්න',
        'cart.order_type': 'ඇණවුම ලබාගන්නා ආකාරය',
        'cart.delivery': 'ඩිලිවරි (Delivery)',
        'cart.takeaway': 'රැගෙන යාම (Takeaway)',
        'cart.address': 'ඔබේ ලිපිනය',
        'cart.whatsapp_delivery_msg': '_Please confirm if the above address is within your delivery area and let me know the delivery charge!_\n_කරුණාකර ඉහත ලිපිනයට ඩිලිවරි කළ හැකිද සහ ඩිලිවරි ගාස්තුව කීයද යන්න දැනුම් දෙන්න!_',
        'cart.whatsapp_pickup_msg': '_Please let me know when this will be ready for pickup._\n_කරුණාකර මෙය රැගෙන යාමට සූදානම් වූ පසු මට දැනුම් දෙන්න._',
        'word.rs': 'රු.',
        'word.out': 'අවසන්',
        'item.unavailable': 'විකිණී අවසන්',
        'item.select_size': 'ADD ITEMS',
        'item.add': 'ADD ITEM',
        'item.preorder': 'පෙර ඇණවුම්',
        'modal.select_size': 'ප්‍රමාණය තෝරන්න',
        'modal.choose': 'ඔබට අවශ්‍ය ප්‍රමාණය තෝරන්න.',
        'modal.cancel': 'අවලංගු කරන්න',
        'modal.portion': 'ප්‍රමාණය',
        'modal.full': 'සම්පූර්ණ',
        'modal.half': 'අඩක්',
        'toast.added': 'කරත්තයට එක් කරන ලදී!',
        'home.subtitle': 'සාම්ප්‍රදායික රසය',
        'home.title_1': 'නියම ',
        'home.title_2': 'ශ්‍රී ලාංකීය ',
        'home.title_3': 'රසය.',
        'home.desc': 'උණුසුම් කොත්තු වල සිට රසවත් බත් පාර්සලය දක්වා. ග්‍රීන් හට් වෙතින් විශිෂ්ටතම ආහාර අත්දැකීම ලබාගන්න.',
        'home.explore': 'මෙනුව බලන්න',
        'home.specialBtn': 'අද විශේෂ ආහාර',
        'home.specialTitle1': 'විශේෂ ',
        'home.specialTitle2': 'දීමනා',
        'home.fav1': 'අපගේ ',
        'home.fav2': 'ජනප්‍රියතම',
        'home.menu_view': 'සම්පූර්ණ මෙනුව බලන්න',
        'menu.title1': 'අපගේ ',
        'menu.title2': 'මෙනුව',
        'menu.desc': 'සෑම ආහාර වේලක්ම නැවුම් අමුද්‍රව්‍ය වලින් සහ ආදරයෙන් සපිරියි.',
        'cakes.subtitle': 'මිහිරි රසවිඳීම්',
        'cakes.title1': 'කේක් සහ ',
        'cakes.title2': 'රසකැවිලි',
        'cakes.desc': 'උපන්දින කේක් මෙන්ම සාම්ප්‍රදායික අවුරුදු රසකැවිලි පෙර-ඇණවුම් කරන්න.',
        'home.specialMenu': "අද විශේෂ ආහාර මෙනුව",
        'home.rcTitle': "ග්‍රීන් හට් බත් පාර්සලය",
        'home.addOrder': "ඇණවුම් කරන්න",
        'home.notAvail': "අද දිනයට අවසන්",
        'home.notAvailDesc': "සමාවෙන්න, අපගේ බත් පාර්සලය අද දිනට විකිණී අවසන් හෝ අද දිනයේ සූදානම් කර නොමැත. හෙට නැවත පරීක්ෂා කරන්න!",
        'item.unavailable': 'විකිණී අවසන්',
        'item.request': 'ඉල්ලුම් කරන්න',
        'item.requested': 'ඉල්ලුම් කළ'
    }
};

function t(key) {
    return translations[currentLang] && translations[currentLang][key] || translations['en'][key] || key;
}

function toggleLanguage() {
    let newLang = currentLang === 'en' ? 'si' : 'en';
    localStorage.setItem('greenhut_lang', newLang);
    window.location.reload();
}

document.addEventListener("DOMContentLoaded", () => {
    // Theme setup
    const savedTheme = localStorage.getItem('greenhut_theme') || 'light';
    if(savedTheme === 'dark') {
        document.documentElement.classList.add('dark');
    }

    // Hide loader
    const loader = document.getElementById('loader');
    if(loader) {
        document.body.style.overflow = 'hidden';
        setTimeout(() => {
            loader.style.opacity = '0';
            loader.style.transform = 'translateY(-100%)';
            document.body.style.overflow = '';
            setTimeout(() => loader.style.display = 'none', 800);
        }, 2500);
    }
    
    injectNavbar();
    injectFooter();
    injectCartDrawer();
    injectPortionModal();
    updateCartCount();

    window.addEventListener('cartUpdated', () => {
        updateCartCount();
        renderCartDrawer();
    });
});

function injectNavbar() {
    const isShopOpen = window.store.getShopStatus();
    const closedBanner = !isShopOpen ? `
        <div class="bg-red-600 text-white text-center py-2 px-4 shadow-md font-bold text-sm z-[60] relative top-0 w-full animate-pulse">
            ${t('shop.closed')}
        </div>
    ` : '';

    const navbarHTML = `
        ${closedBanner}
        <nav class="fixed w-full z-50 glass shadow-sm transition-all duration-300 ${!isShopOpen ? 'top-10' : 'top-0'} left-0" id="navbar">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between items-center h-20">
                    <div class="flex-shrink-0 flex items-center">
                        <a href="index.html" class="flex items-center gap-2">
                            <img src="images/logo.png" alt="Green Hut Logo" class="h-14 w-auto object-contain">
                        </a>
                    </div>
                    
                    <!-- Desktop Menu -->
                    <div class="hidden md:flex space-x-8 items-center">
                        <a href="index.html" class="text-gray-700 hover:text-primary font-medium transition-colors duration-200">${t('nav.home')}</a>
                        <a href="menu.html" class="text-gray-700 hover:text-primary font-medium transition-colors duration-200">${t('nav.menu')}</a>
                        <a href="cakes.html" class="text-gray-700 hover:text-primary font-medium transition-colors duration-200">${t('nav.cakes')}</a>
                        
                        <button onclick="toggleLanguage()" class="bg-primary/10 text-primary font-bold px-3 py-1.5 rounded-full text-xs hover:bg-primary hover:text-white transition-colors border border-primary/20">
                            ${t('nav.lang_toggle')}
                        </button>
                        <button onclick="toggleTheme()" class="relative p-2 text-gray-700 hover:text-primary transition-colors duration-200 group" id="theme-btn-desktop">
                            <svg class="w-6 h-6 sun-icon hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                            <svg class="w-6 h-6 moon-icon inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
                        </button>

                        <button onclick="toggleCart()" class="relative p-2 text-gray-700 hover:text-primary transition-colors duration-200 group">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                            <span id="cart-count" class="absolute top-0 right-0 bg-primary text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center transform scale-100 group-hover:scale-110 transition-transform">0</span>
                        </button>
                    </div>

                    <!-- Mobile menu button -->
                    <div class="md:hidden flex items-center gap-4">
                        <button onclick="toggleTheme()" class="relative p-2 text-gray-700" id="theme-btn-mobile">
                            <svg class="w-6 h-6 sun-icon hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                            <svg class="w-6 h-6 moon-icon inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
                        </button>
                        <button onclick="toggleCart()" class="relative p-2 text-gray-700">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                            <span id="mobile-cart-count" class="absolute top-0 right-0 bg-primary text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">0</span>
                        </button>
                        <button onclick="document.getElementById('mobile-menu').classList.toggle('hidden')" class="text-gray-700 p-2">
                            <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                        </button>
                    </div>
                </div>
            </div>
            <div id="mobile-menu" class="hidden md:hidden bg-white border-t border-gray-100">
                <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                    <a href="index.html" class="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-primary rounded-md">${t('nav.home')}</a>
                    <a href="menu.html" class="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-primary rounded-md">${t('nav.menu')}</a>
                    <a href="cakes.html" class="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-primary rounded-md">${t('nav.cakes')}</a>
                    <button onclick="toggleLanguage()" class="mt-2 ml-3 bg-primary/10 text-primary font-bold px-4 py-2 rounded-full text-sm hover:bg-primary hover:text-white transition-colors border border-primary/20">
                        ${t('nav.lang_toggle')}
                    </button>
                </div>
            </div>
        </nav>
        <div class="h-20"></div> <!-- Spacer for fixed nav -->
    `;
    document.body.insertAdjacentHTML('afterbegin', navbarHTML);

    // Add scroll effect
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('navbar');
        if (window.scrollY > 20) {
            nav.classList.add('shadow-md', 'bg-white/90');
            nav.classList.remove('shadow-sm');
        } else {
            nav.classList.remove('shadow-md', 'bg-white/90');
            nav.classList.add('shadow-sm');
        }
    });

    // Adjust spacer height based on banner
    if(!isShopOpen) {
        document.body.insertAdjacentHTML('afterbegin', '<div class="h-10 bg-red-600"></div>');
    }
}

function injectFooter() {
    const footerHTML = `
        <footer class="bg-dark text-white pt-16 pb-8 border-t-4 border-primary">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
                    <div>
                        <img src="images/logo.png" alt="Green Hut Food Cabin" class="h-auto w-48 mb-4 object-contain mx-auto md:mx-0 bg-white/90 p-3 rounded-2xl">
                        <p class="text-gray-400">${t('footer.desc')}</p>
                    </div>
                    <div>
                        <h4 class="font-display text-xl font-semibold mb-4">${t('footer.links')}</h4>
                        <ul class="space-y-2 text-gray-400">
                            <li><a href="index.html" class="hover:text-primary transition-colors">${t('nav.home')}</a></li>
                            <li><a href="menu.html" class="hover:text-primary transition-colors">${t('footer.order_food')}</a></li>
                            <li><a href="cakes.html" class="hover:text-primary transition-colors">${t('footer.order_cakes')}</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 class="font-display text-xl font-semibold mb-4">${t('footer.contact')}</h4>
                        <ul class="space-y-2 text-gray-400 text-sm">
                            <li class="flex items-start gap-2 justify-center md:justify-start"><span class="text-lg">📞</span> <span class="pt-1">0743809590</span></li>
                            <li class="flex items-start gap-2 justify-center md:justify-start text-left"><span class="text-lg">📍</span> <span class="pt-1">Green Hut,<br>Ranajayapura piwisum margaya,<br>Gulupethawa, Ippalogama.</span></li>
                            <li class="flex items-start gap-2 justify-center md:justify-start"><span class="text-lg">✉️</span> <span class="pt-1">hello@greenhut.lk</span></li>
                        </ul>
                    </div>
                </div>
                <div class="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
                    &copy; ${new Date().getFullYear()} Green Hut. All rights reserved.
                </div>
            </div>
        </footer>
    `;
    document.body.insertAdjacentHTML('beforeend', footerHTML);
}

function injectCartDrawer() {
    const drawerHTML = `
        <!-- Overlay -->
        <div id="cart-overlay" class="fixed inset-0 bg-black bg-opacity-50 z-[100] hidden transition-opacity duration-300" onclick="toggleCart()"></div>
        
        <!-- Drawer -->
        <div id="cart-drawer" class="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white z-[101] transform translate-x-full transition-transform duration-300 ease-in-out shadow-2xl flex flex-col">
            <div class="p-4 border-b flex justify-between items-center bg-gray-50">
                <h2 class="text-xl font-display font-bold text-gray-800 flex items-center gap-2">
                    <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                    ${t('cart.title')}
                </h2>
                <button onclick="toggleCart()" class="text-gray-500 hover:text-red-500 p-2 rounded-full hover:bg-red-50 transition-colors">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
            </div>
            
            <div id="cart-items" class="flex-1 overflow-y-auto p-4 space-y-4">
                <!-- Cart items will be rendered here -->
            </div>
            
            <div class="p-6 border-t bg-white drop-shadow-[0_-4px_6px_rgba(0,0,0,0.05)]">
                <div class="mb-5">
                    <label class="block text-sm font-bold text-gray-700 mb-2">${t('cart.order_type')}</label>
                    <div class="grid grid-cols-2 gap-3 mb-3" id="delivery-options-container">
                        <!-- Populated by JS based on availability -->
                    </div>
                    <div id="address-container" class="hidden transition-all duration-300">
                        <label class="block text-sm font-bold text-gray-700 mb-1">${t('cart.address')}</label>
                        <textarea id="delivery-address" rows="2" class="w-full px-3 py-2 text-sm rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary outline-none transition-all resize-none" placeholder="123 Road, City..."></textarea>
                    </div>
                </div>
                <div class="flex justify-between items-center mb-4 text-lg font-bold font-display text-gray-800 border-t pt-4">
                    <span>${t('cart.total')}</span>
                    <span id="cart-total" class="text-primary">${t('word.rs')} 0</span>
                </div>
                <button onclick="checkoutWhatsApp()" class="w-full bg-green-500 hover:bg-green-600 text-white py-4 rounded-xl font-bold text-lg flex justify-center items-center gap-2 btn-add-animated shadow-md hover:shadow-xl">
                    <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
                    ${t('cart.whatsapp')}
                </button>
            </div>
        </div>
        
        <!-- Toast Notification -->
        <div id="toast" class="toast flex items-center gap-2">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
            <span id="toast-message">Item added to cart!</span>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', drawerHTML);
    renderCartDrawer();
}

function injectPortionModal() {
    const modalHTML = `
        <div id="portion-modal-overlay" class="fixed inset-0 bg-black/60 hidden items-center justify-center z-[150] p-4 backdrop-blur-sm transition-opacity duration-300 opacity-0" onclick="closePortionModal()">
            <div id="portion-modal-inner" class="bg-white rounded-[2rem] p-6 w-full max-w-sm shadow-2xl flex flex-col items-center text-center opacity-0" onclick="event.stopPropagation()">
                <div class="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 text-primary">
                    <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                </div>
                <h3 id="portion-modal-title" class="text-2xl font-display font-bold text-gray-900 mb-1">${t('modal.select_size')}</h3>
                <p id="portion-modal-subtitle" class="text-gray-500 text-sm mb-6">${t('modal.choose')}</p>
                
                <div class="w-full space-y-3 relative">
                    <!-- Options injected here -->
                    <div id="portion-modal-options" class="flex flex-col gap-3"></div>
                </div>
                
                <button onclick="closePortionModal()" class="mt-6 text-gray-400 hover:text-gray-600 font-medium text-sm">${t('modal.cancel')}</button>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function openPortionModal(id, name, fullPrice, halfPrice, image, fullLabel="Full", halfLabel="Half", isRequest=false) {
    const overlay = document.getElementById('portion-modal-overlay');
    const modalInner = document.getElementById('portion-modal-inner');
    document.getElementById('portion-modal-title').textContent = name;
    
    // Inject options
    const optionsContainer = document.getElementById('portion-modal-options');
    optionsContainer.innerHTML = `
        <button onclick="addWithPortionDirect('${id}', '${name.replace(/'/g, "\\'")}', ${fullPrice}, '${image}', '${fullLabel}', ${isRequest})" class="w-full p-4 border-2 border-gray-100 hover:border-primary hover:bg-primary/5 rounded-2xl flex justify-between items-center transition-all group overflow-hidden relative btn-add-animated shadow-sm hover:shadow-md">
            <span class="font-bold text-gray-700 group-hover:text-primary relative z-10">${fullLabel === 'Full' ? t('modal.full') || 'Full Portion' : fullLabel + ' ' + t('modal.portion')}</span>
            <span class="font-bold text-primary relative z-10 text-lg">${t('word.rs')} ${fullPrice}</span>
        </button>
        <button onclick="addWithPortionDirect('${id}', '${name.replace(/'/g, "\\'")}', ${halfPrice}, '${image}', '${halfLabel}', ${isRequest})" class="w-full p-4 border-2 border-gray-100 hover:border-primary hover:bg-primary/5 rounded-2xl flex justify-between items-center transition-all group overflow-hidden relative btn-add-animated shadow-sm hover:shadow-md">
            <span class="font-bold text-gray-700 group-hover:text-primary relative z-10">${halfLabel === 'Half' ? t('modal.half') || 'Half Portion' : halfLabel + ' ' + t('modal.portion')}</span>
            <span class="font-bold text-primary relative z-10 text-lg">${t('word.rs')} ${halfPrice}</span>
        </button>
    `;
    
    overlay.classList.remove('hidden');
    modalInner.classList.remove('animate-popup-out');
    
    // small delay for transition
    setTimeout(() => {
        overlay.classList.remove('opacity-0');
        overlay.classList.add('opacity-100');
        modalInner.classList.add('animate-popup');
    }, 10);
}

function closePortionModal() {
    const overlay = document.getElementById('portion-modal-overlay');
    const modalInner = document.getElementById('portion-modal-inner');
    
    overlay.classList.remove('opacity-100');
    overlay.classList.add('opacity-0');
    
    modalInner.classList.remove('animate-popup');
    modalInner.classList.add('animate-popup-out');
    
    setTimeout(() => {
        overlay.classList.add('hidden');
    }, 300);
}

function addWithPortionDirect(id, name, price, image, portion, isRequest = false) {
    addToCartWithToast(id, name, price, image, portion, isRequest);
    closePortionModal();
}

function toggleCart() {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    
    if (drawer.classList.contains('translate-x-full')) {
        drawer.classList.remove('translate-x-full');
        overlay.classList.remove('hidden');
        renderCartDrawer();
    } else {
        drawer.classList.add('translate-x-full');
        overlay.classList.add('hidden');
    }
}

function updateCartCount() {
    const cart = window.store.getCart();
    const count = cart.reduce((acc, item) => acc + item.quantity, 0);
    document.getElementById('cart-count').textContent = count;
    const mobileCount = document.getElementById('mobile-cart-count');
    if(mobileCount) mobileCount.textContent = count;
}

function renderCartDrawer() {
    const cart = window.store.getCart();
    const itemsContainer = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    
    if (cart.length === 0) {
        itemsContainer.innerHTML = `
            <div class="flex flex-col items-center justify-center h-full text-gray-400 space-y-4 pt-12">
                <svg class="w-20 h-20 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                <p class="text-lg font-medium">${t('cart.empty')}</p>
                <button onclick="toggleCart(); window.location.href='menu.html'" class="px-6 py-2 bg-primary/10 text-primary rounded-full hover:bg-primary/20 transition-colors">${t('cart.browse')}</button>
            </div>
        `;
        totalEl.textContent = `${t('word.rs')} 0`;
        return;
    }

    itemsContainer.innerHTML = cart.map(item => `
        <div class="flex items-center gap-4 bg-white p-3 rounded-xl border border-gray-100 shadow-sm relative group overflow-hidden fade-in">
            <img src="${item.image}" alt="${item.name}" class="w-20 h-20 object-cover rounded-lg">
            <div class="flex-1">
                <h4 class="font-bold text-gray-800 leading-tight mb-1">${item.name} ${item.isRequest ? '<span class="text-[10px] text-yellow-600 font-bold ml-1 bg-yellow-100 px-1.5 py-0.5 rounded-full whitespace-nowrap">(' + (t('item.requested') || 'Requested') + ')</span>' : ''}</h4>
                <p class="text-primary font-semibold text-sm mb-2">${t('word.rs')} ${item.price}</p>
                
                <div class="flex items-center gap-3">
                    <button onclick="window.store.updateCartQuantity('${item.cartId || item.id}', ${item.quantity - 1})" class="w-7 h-7 flex justify-center items-center bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 transition-colors">-</button>
                    <span class="font-medium w-4 text-center text-sm">${item.quantity}</span>
                    <button onclick="window.store.updateCartQuantity('${item.cartId || item.id}', ${item.quantity + 1})" class="w-7 h-7 flex justify-center items-center bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 transition-colors">+</button>
                </div>
            </div>
            <button onclick="window.store.removeFromCart('${item.cartId || item.id}')" class="absolute top-2 right-2 text-gray-300 hover:text-red-500 transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
            </button>
        </div>
    `).join('');

    const isDeliveryAvailable = window.store.getDeliveryStatus();
    const deliveryContainer = document.getElementById('delivery-options-container');
    
    // Check if delivery element currently exists, if so keep its value. Default to Takeaway.
    const currentSelection = document.querySelector('input[name="orderType"]:checked')?.value || 'Takeaway';

    if (deliveryContainer) {
        let optionsHTML = `
            <label class="cursor-pointer">
                <input type="radio" name="orderType" value="Takeaway" class="sr-only peer" ${currentSelection === 'Takeaway' || !isDeliveryAvailable ? 'checked' : ''} onchange="toggleAddressField()">
                <div class="p-3 border-2 border-gray-200 rounded-xl text-center peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:text-primary transition-all font-semibold">
                    ${t('cart.takeaway')}
                </div>
            </label>
        `;
        
        if (isDeliveryAvailable) {
            optionsHTML += `
                <label class="cursor-pointer">
                    <input type="radio" name="orderType" value="Delivery" class="sr-only peer" ${currentSelection === 'Delivery' ? 'checked' : ''} onchange="toggleAddressField()">
                    <div class="p-3 border-2 border-gray-200 rounded-xl text-center peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:text-primary transition-all font-semibold flex items-center justify-center gap-1">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path></svg>
                        ${t('cart.delivery')}
                    </div>
                </label>
            `;
        } else {
             optionsHTML += `
                <label class="cursor-not-allowed opacity-50">
                    <input type="radio" name="orderType" value="Delivery" class="sr-only peer" disabled>
                    <div class="p-3 border-2 border-gray-200 rounded-xl text-center transition-all font-semibold  bg-gray-50 flex flex-col items-center justify-center gap-0.5">
                         <span class="text-xs line-through block">${t('cart.delivery')}</span>
                         <span class="text-[10px] text-red-500 font-bold leading-none block">${t('word.out') || 'Unavailable'}</span>
                    </div>
                </label>
             `;
        }
        
        deliveryContainer.innerHTML = optionsHTML;
        
        // Setup initial state for address toggle
        const addressContainer = document.getElementById('address-container');
        if (addressContainer) {
            if (currentSelection === 'Delivery' && isDeliveryAvailable) {
                addressContainer.classList.remove('hidden');
            } else {
                addressContainer.classList.add('hidden');
            }
        }
    }

    totalEl.textContent = `${t('word.rs')} ${window.store.getCartTotal()}`;
}

// Helper to toggle address field visibility inline
window.toggleAddressField = function() {
    const isDelivery = document.querySelector('input[name="orderType"]:checked')?.value === 'Delivery';
    const addressContainer = document.getElementById('address-container');
    if (addressContainer) {
        if (isDelivery) {
            addressContainer.classList.remove('hidden');
        } else {
            addressContainer.classList.add('hidden');
        }
    }
};

function addToCartWithToast(id, name, price, image, portion = null, isRequest = false) {
    if(!window.store.getShopStatus()) {
        alert("Sorry, the shop is currently closed. We are not accepting orders at this time.");
        return;
    }

    if (portion && typeof portion === 'object' && portion.type) {
        portion = null;
    }
    
    window.store.addToCart({ id, name, price, image, isRequest }, 1, portion);
    
    // Show toast
    const toast = document.getElementById('toast');
    const msg = document.getElementById('toast-message');
    msg.textContent = `${name}${portion ? ` (${portion})` : ''} ${t('toast.added')}`;
    
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function addWithPortion(id, name, fullPrice, halfPrice, image, isRequest = false) {
    const select = document.getElementById(`portion-${id}`);
    const portion = select.value;
    const price = portion === 'Full' ? fullPrice : halfPrice;
    addToCartWithToast(id, name, price, image, portion, isRequest);
}

function checkoutWhatsApp() {
    const cart = window.store.getCart();
    if (cart.length === 0) return;

    const orderTypeEl = document.querySelector('input[name="orderType"]:checked');
    const orderType = orderTypeEl ? orderTypeEl.value : 'Takeaway';
    const isDelivery = orderType === 'Delivery';

    const addressEl = document.getElementById('delivery-address');
    
    if (isDelivery && (!addressEl || !addressEl.value.trim())) {
        alert("Please enter your delivery address before placing the order.");
        addressEl?.focus();
        return;
    }

    let message = "*New/Online Order from Green Hut Food Cabin*\n";
    message += `*Mode:* ${isDelivery ? '🚚 Delivery' : '🥡 Takeaway'}\n`;
    if (isDelivery) {
        message += `*Address:* ${addressEl.value.trim()}\n`;
    }
    message += `\n`;
    
    const availableItems = cart.filter(item => !item.isRequest);
    const requestedItems = cart.filter(item => item.isRequest);
    
    if (availableItems.length > 0) {
        message += `*✅ Available Items:*\n`;
        availableItems.forEach(item => {
            message += `🍽️ ${item.name} (x${item.quantity}) - Rs. ${item.price * item.quantity}\n`;
        });
        message += `\n`;
    }
    
    if (requestedItems.length > 0) {
        message += `*📝 Requested Items:*\n`;
        requestedItems.forEach(item => {
            message += `🍽️ ${item.name} (x${item.quantity}) - Rs. ${item.price * item.quantity} _(පැය 1කින් ලබා දිය හැකිද?)_\n`;
        });
        message += `\n`;
    }
    
    message += `*Total: Rs. ${window.store.getCartTotal()}*\n\n`;
    
    if (isDelivery) {
        message += t('cart.whatsapp_delivery_msg');
    } else {
        message += t('cart.whatsapp_pickup_msg');
    }
    
    const encodedMessage = encodeURIComponent(message);
    
    // The business owner's number
    const phoneNumber = "94743809590"; 
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
    
    window.store.clearCart();
    toggleCart();
}

function toggleTheme() {
    const html = document.documentElement;
    html.classList.toggle('dark');
    
    const isDark = html.classList.contains('dark');
    localStorage.setItem('greenhut_theme', isDark ? 'dark' : 'light');
    
    // Additional logic if needed can be dispatched
    window.dispatchEvent(new Event('themeUpdated'));
}
