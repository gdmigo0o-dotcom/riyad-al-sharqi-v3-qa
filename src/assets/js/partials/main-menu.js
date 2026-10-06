class NavigationMenu extends HTMLElement {
    connectedCallback() {
        // Seed a skeleton placeholder shown until the menu data is fetched
        // and render() replaces this innerHTML with the real menu.
        this.innerHTML = `
            <div class="main-menu-skel" aria-hidden="true">
                <span class="header-skel-item header-skel-item--menu" style="width:80px"></span>
                <span class="header-skel-item header-skel-item--menu" style="width:60px"></span>
                <span class="header-skel-item header-skel-item--menu" style="width:90px"></span>
                <span class="header-skel-item header-skel-item--menu" style="width:70px"></span>
                <span class="header-skel-item header-skel-item--menu" style="width:80px"></span>
            </div>`;

        salla.onReady()
            .then(() => salla.lang.onLoaded())
            .then(() => {
                this.menus = [];
                this.displayAllText = salla.lang.get('blocks.home.display_all');
                this.moreText = salla.lang.get('common.titles.more');
                this.visibleMenus = [];
                this.overflowMenus = [];

                return salla.api.component.getMenus()
                .then(({ data }) => {
                    this.menus = data;
                    return this.render()
                }).then(() => {
                    this.initializeResponsiveMenu();
                }).catch((error) => salla.logger.error('salla-menu::Error fetching menus', error));
            });
    }

    escapeHTML(value = '') {
        return String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
    }

    /**
    * Check if the menu has children
    * @param {Object} menu
    * @returns {Boolean}
    */
    hasChildren(menu) {
        return menu?.children?.length > 0;
    }

    /**
    * Check if the menu has products
    * @param {Object} menu
    * @returns {Boolean}
    */
    hasProducts(menu) {
        return menu?.products?.length > 0;
    }

    /**
    * Get the classes for desktop menu
    * @param {Object} menu
    * @param {Boolean} isRootMenu
    * @returns {String}
    */
    getDesktopClasses(menu, isRootMenu) {
        return `!hidden lg:!block ${isRootMenu ? 'root-level lg:!inline-block' : 'relative'} ${menu.products ? ' mega-menu' : ''}
        ${this.hasChildren(menu) ? ' has-children' : ''}`
    }

    /**
    * Get the mobile menu
    * @param {Object} menu
    * @param {String} displayAllText
    * @returns {String}
    */
    getMobileMenu(menu, displayAllText) {
        const menuImage = menu.image ? `<img src="${this.escapeHTML(menu.image)}" class="rounded-full" width="48" height="48" alt="${this.escapeHTML(menu.title)}" />` : '';

        return `
        <li class="lg:hidden text-sm font-bold" ${menu.attrs || ''}>
            ${!this.hasChildren(menu) ? `
                <a href="${this.escapeHTML(menu.url)}" aria-label="${this.escapeHTML(menu.title || 'category')}" class="text-gray-500 ${menu.image ? '!py-3' : ''}" ${menu.link_attrs || ''}>
                    ${menuImage}
                    <span>${this.escapeHTML(menu.title || '')}</span>
                </a>` :
                `
                <span class="${menu.image ? '!py-3' : ''}">
                    ${menuImage}
                    ${this.escapeHTML(menu.title)}
                </span>
                <ul>
                    <li class="text-sm font-bold">
                        <a href="${this.escapeHTML(menu.url)}" class="text-gray-500">${displayAllText}</a>
                    </li>
                    ${menu.children.map((subMenu) => this.getMobileMenu(subMenu, displayAllText)).join('')}
                </ul>
            `}
        </li>`;
    }

    /**
    * Get the desktop menu
    * @param {Object} menu
    * @param {Boolean} isRootMenu
    * @param {String} additionalClasses
    * @returns {String}
    */
    getDesktopMenu(menu, isRootMenu, additionalClasses = '') {
        return `
        <li class="${this.getDesktopClasses(menu, isRootMenu)} ${additionalClasses}" ${menu.attrs || ''} data-menu-item>
            <a href="${this.escapeHTML(menu.url)}" aria-label="${this.escapeHTML(menu.title || 'category')}" ${menu.link_attrs || ''}>
                <span>${this.escapeHTML(menu.title)}</span>
            </a>
            ${this.hasChildren(menu) ? `
                <div class="sub-menu ${this.hasProducts(menu) ? 'w-full left-0 flex' : 'w-56'}">
                    <ul class="${this.hasProducts(menu) ? 'w-56 shrink-0 m-8 rtl:ml-0 ltr:mr-0' : ''}">
                        ${menu.children.map((subMenu) => this.getDesktopMenu(subMenu, false)).join('\n')}
                    </ul>
                    ${this.hasProducts(menu) ? `
                    <salla-products-list
                    source="selected"
                    shadow-on-hover
                    source-value="[${menu.products}]"></salla-products-list>` : ''}
                </div>` : ''}
        </li>`;
    }

    /**
    * Get the menus
    * @returns {String}
    */
    getMenus() {
        return this.menus.map((menu) => `
            ${this.getMobileMenu(menu, this.displayAllText)}
            ${this.getDesktopMenu(menu, true)}
        `).join('\n');
    }

    /**
    * Create More dropdown menu
    * @returns {String}
    */
    createMoreDropdown() {
        if (this.overflowMenus.length === 0) return '';

        return `
        <li class="!hidden lg:!block root-level lg:!inline-block has-children relative" id="more-menu-dropdown">
            <a href="#" aria-label="${this.moreText}">
                <span>${this.moreText}</span>
            </a>
            <div class="sub-menu w-56">
                <ul>
                    ${this.overflowMenus.map((menu) => this.getDesktopMenu(menu, false)).join('\n')}
                </ul>
            </div>
        </li>`;
    }

    /*
    * Initialize responsive menu functionality
    */
    initializeResponsiveMenu() {
        if (!window.enable_more_menu || this.resizeHandler) return;
        this.resizeHandler = this.debounce(() => this.checkMenuOverflow(), 250);
        window.addEventListener('resize', this.resizeHandler);
        this.checkMenuOverflow();
        // Font loading can change the width of menu labels.
        document.fonts?.ready.then(() => {
            if (this.isConnected) this.checkMenuOverflow();
        });
    }

    disconnectedCallback() {
        if (this.resizeHandler) {
            window.removeEventListener('resize', this.resizeHandler);
            this.resizeHandler.cancel();
            this.resizeHandler = null;
        }
    }

    checkMenuOverflow() {
        // mmenu moves the mobile nav outside this custom element.
        if (window.innerWidth < 1024) return;
        const mainMenu = this.querySelector('.main-menu');
        if (!mainMenu) return;
        const availableWidth = mainMenu.clientWidth;
        if (!availableWidth) return;

        this.visibleMenus = [...this.menus];
        this.overflowMenus = [];
        mainMenu.querySelector('#more-menu-dropdown')?.remove();
        const menuItems = Array.from(mainMenu.querySelectorAll(':scope > .root-level[data-menu-item]'));
        menuItems.forEach(item => item.style.removeProperty('display'));
        const widths = menuItems.map(item => item.getBoundingClientRect().width);
        const gap = parseFloat(getComputedStyle(mainMenu).columnGap) || 0;
        if (widths.reduce((total, width) => total + width, 0) + gap * Math.max(0, widths.length - 1) <= availableWidth) return;

        // Measure the actual More label, including its padding and arrow.
        this.overflowMenus = [...this.menus];
        mainMenu.insertAdjacentHTML('beforeend', this.createMoreDropdown());
        const more = mainMenu.querySelector('#more-menu-dropdown');
        const moreWidth = more.getBoundingClientRect().width;
        let usedWidth = 0;
        let visibleCount = 0;
        for (const width of widths) {
            if (usedWidth + width + gap + moreWidth > availableWidth) break;
            usedWidth += width + gap;
            visibleCount++;
        }
        this.visibleMenus = this.menus.slice(0, visibleCount);
        this.overflowMenus = this.menus.slice(visibleCount);
        menuItems.slice(visibleCount).forEach(item => item.style.setProperty('display', 'none', 'important'));
        more.remove();
        mainMenu.insertAdjacentHTML('beforeend', this.createMoreDropdown());
    }

    /**
    * Debounce function to limit resize event calls
    * @param {Function} func
    * @param {Number} wait
    * @returns {Function}
    */
    debounce(func, wait) {
        let timeout;
        const debounced = function (...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
        debounced.cancel = () => clearTimeout(timeout);
        return debounced;
    }

    /**
    * Render the header menu
    */
    render() {
        this.innerHTML =  `
        <nav id="mobile-menu" class="mobile-menu">
            <ul class="main-menu">${this.getMenus()}</ul>
            <button class="btn--close close-mobile-menu sicon-cancel lg:hidden"></button>
        </nav>
        <button class="btn--close-sm close-mobile-menu sicon-cancel hidden"></button>`;
        // Keep customer access in the phone drawer while matching the compact header.
        if (document.body.classList.contains('ras-storefront')) {
            const actions = document.createElement('li');
            actions.className = 'ras-drawer-actions lg:hidden';
            const account = document.querySelector('.ras-account salla-user-menu')?.cloneNode(true);
            const wishlist = document.querySelector('.ras-wishlist')?.cloneNode(true);
            if (account) {
                account.removeAttribute('data-testid');
                actions.append(account);
            }
            if (wishlist) actions.append(wishlist);
            this.querySelector('#mobile-menu > .main-menu').prepend(actions);
        }
    }
}

customElements.define('custom-main-menu', NavigationMenu);
