import 'lite-youtube-embed';
import BasePage from './base-page';
import Fslightbox from 'fslightbox';
window.fslightbox = Fslightbox;
import { zoom } from './partials/image-zoom';

class Product extends BasePage {
    onReady() {
        app.watchElements({
            totalPrice: '.total-price',
            productWeight: '.product-weight',
            beforePrice: '.before-price',
            startingPriceTitle: '.starting-price-title',
            productSku: '.product-sku',
            productBarcode: '.product-barcode',
        });

        this.initProductOptionValidations();
        this.initNativeGallery();

        if(imageZoom){
            // call the function when the page is ready
            this.initImagesZooming();
            // listen to screen resizing
            window.addEventListener('resize', () => this.initImagesZooming());
        }
    }

    initProductOptionValidations() {
      document.querySelector('.product-form')?.addEventListener('change', function(){
        // reportValidity() natively focuses/scrolls to the first empty required option mid-edit; read validity instead
        const isComplete = Array.from(this.elements).every(el => !el.willValidate || el.validity.valid);
        isComplete && salla.product.getPrice(new FormData(this));
      });
    }

    initNativeGallery() {
        const slider = document.querySelector('salla-slider.details-slider');
        const images = JSON.parse(slider?.dataset.images || '[]');
        if (!images.length) return;
        // capture phase: fslightbox binds via anchor.onclick, stopPropagation keeps it from firing
        slider.addEventListener('click', (event) => {
            const link = event.target.closest('a[data-fslightbox]');
            // swiper sets allowClick=false for the click that ends a swipe-drag
            if (!link || slider.querySelector('.swiper')?.swiper?.allowClick === false) return;
            if (!salla.mobile?.openGallery?.(images, images[+link.dataset.slidIndex])) return;
            event.preventDefault();
            event.stopPropagation();
        }, { capture: true });
    }

    initImagesZooming() {
        const slider = document.querySelector('salla-slider.details-slider');
        if (!slider) return;
        if (!this.zoomSlider) {
            this.zoomSlider = slider;
            slider.addEventListener('slideChange', () => this.scheduleImageZoom());
        }
        this.scheduleImageZoom();
    }

    scheduleImageZoom() {
        clearTimeout(this.zoomTimer);
        if (window.innerWidth < 1024) return;
        this.zoomTimer = setTimeout(() => {
            if (window.innerWidth < 1024) return;
            const active = this.zoomSlider?.querySelector('.magnify-wrapper.swiper-slide-active');
            if (!active || active.querySelector('.img-magnifier-glass')) return;
            const image = active.querySelector('img');
            if (image?.complete && image.naturalWidth) zoom(image.id, 2);
            else if (image) {
                if (this.zoomImage !== image) {
                    this.zoomImage?.removeEventListener('load', this.zoomLoadHandler);
                    this.zoomImage = image;
                    this.zoomLoadHandler = () => this.scheduleImageZoom();
                    image.addEventListener('load', this.zoomLoadHandler, { once: true });
                }
            }
        }, 250);
    }

    /**
     * Identifier rows (SKU / barcode) follow the selected variant. An empty value hides the whole
     * row instead of leaving a labelled empty one, and a value shows it again - the parent product
     * may have none while a variant does. `undefined` means the endpoint didn't send the field at
     * all, so the row keeps whatever it is already showing.
     *
     * textContent, not innerHTML: identifiers are merchant-supplied and render as plain text
     * exactly as recorded, so there is nothing to parse as markup.
     */
    updateIdentifier(elements, wrapperSelector, value) {
        if (value === undefined) return;

        elements?.forEach((el) => {el.textContent = value || ''});
        document.querySelectorAll(wrapperSelector).forEach((el) => el.classList.toggle('hidden', !value));
    }

    registerEvents() {
      salla.event.on('product::price.updated.failed',()=>{
        app.element('.price-wrapper').classList.add('hidden');
        const outOfStock = app.element('.out-of-stock');
        outOfStock.classList.remove('hidden');
        outOfStock.classList.remove('scale-pulse');
        void outOfStock.offsetWidth; // trigger reflow
        outOfStock.classList.add('scale-pulse');
      })
      salla.product.event.onPriceUpdated((res) => {

        app.element('.out-of-stock').classList.add('hidden')
        app.element('.price-wrapper').classList.remove('hidden')

        let data = res.data,
            is_on_sale = data.has_sale_price && data.regular_price > data.price;

        app.startingPriceTitle?.classList.add('hidden');

        app.productWeight.forEach((el) => {el.innerHTML = data.weight || ''});
        app.totalPrice.forEach((el) => {el.innerHTML = salla.money(data.price)});
        app.beforePrice.forEach((el) => {el.innerHTML = salla.money(data.regular_price)});
        this.updateIdentifier(app.productSku, '.product-sku-wrapper', data.sku);
        this.updateIdentifier(app.productBarcode, '.product-barcode-wrapper', data.barcode);

        app.toggleClassIf('.price_is_on_sale','showed','hidden', ()=> is_on_sale)
        app.toggleClassIf('.starting-or-normal-price','hidden','showed', ()=> is_on_sale)

        document.querySelectorAll('.total-price, .product-weight').forEach(el => {
          el.classList.remove('scale-pulse');
          void el.offsetWidth; // trigger reflow
          el.classList.add('scale-pulse');
        });
      });

      app.onClick('#btn-show-more', e => app.all('#more-content', div => {
        e.target.classList.add('is-expanded');
        div.style = `max-height:${div.scrollHeight}px`;
      }) || e.target.remove());
    }
}

Product.initiateWhenReady(['product.single']);
