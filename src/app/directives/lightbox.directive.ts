import { Directive, HostListener, ElementRef, Renderer2 } from '@angular/core';

@Directive({
    selector: 'img[appLightbox]',
    standalone: true
})
export class LightboxDirective {
    private overlay: HTMLDivElement | null = null;

    constructor(private el: ElementRef, private renderer: Renderer2) {
        // Make images clickable
        this.renderer.setStyle(this.el.nativeElement, 'cursor', 'zoom-in');
    }

    @HostListener('click')
    onClick() {
        this.openLightbox();
    }

    private openLightbox() {
        // Create overlay
        this.overlay = this.renderer.createElement('div');
        this.renderer.setStyle(this.overlay, 'position', 'fixed');
        this.renderer.setStyle(this.overlay, 'top', '0');
        this.renderer.setStyle(this.overlay, 'left', '0');
        this.renderer.setStyle(this.overlay, 'width', '100vw');
        this.renderer.setStyle(this.overlay, 'height', '100vh');
        this.renderer.setStyle(this.overlay, 'background', 'rgba(0, 0, 0, 0.9)');
        this.renderer.setStyle(this.overlay, 'display', 'flex');
        this.renderer.setStyle(this.overlay, 'alignItems', 'center');
        this.renderer.setStyle(this.overlay, 'justifyContent', 'center');
        this.renderer.setStyle(this.overlay, 'zIndex', '10000');
        this.renderer.setStyle(this.overlay, 'cursor', 'zoom-out');
        this.renderer.setStyle(this.overlay, 'animation', 'lightboxFadeIn 0.2s ease');

        // Clone image
        const img = this.renderer.createElement('img');
        this.renderer.setAttribute(img, 'src', this.el.nativeElement.src);
        this.renderer.setAttribute(img, 'alt', this.el.nativeElement.alt);
        this.renderer.setStyle(img, 'maxWidth', '90vw');
        this.renderer.setStyle(img, 'maxHeight', '90vh');
        this.renderer.setStyle(img, 'objectFit', 'contain');
        this.renderer.setStyle(img, 'borderRadius', '8px');
        this.renderer.setStyle(img, 'animation', 'lightboxZoomIn 0.2s ease');

        // Close button
        const closeBtn = this.renderer.createElement('button');
        this.renderer.setProperty(closeBtn, 'innerHTML', '×');
        this.renderer.setStyle(closeBtn, 'position', 'absolute');
        this.renderer.setStyle(closeBtn, 'top', '20px');
        this.renderer.setStyle(closeBtn, 'right', '30px');
        this.renderer.setStyle(closeBtn, 'background', 'none');
        this.renderer.setStyle(closeBtn, 'border', 'none');
        this.renderer.setStyle(closeBtn, 'color', 'white');
        this.renderer.setStyle(closeBtn, 'fontSize', '3rem');
        this.renderer.setStyle(closeBtn, 'cursor', 'pointer');

        this.renderer.appendChild(this.overlay, img);
        this.renderer.appendChild(this.overlay, closeBtn);
        this.renderer.appendChild(document.body, this.overlay);

        // Close handlers
        this.renderer.listen(this.overlay, 'click', () => this.closeLightbox());
        this.renderer.listen(closeBtn, 'click', (e: Event) => {
            e.stopPropagation();
            this.closeLightbox();
        });
        this.renderer.listen(img, 'click', (e: Event) => e.stopPropagation());

        // ESC key
        const escListener = this.renderer.listen('document', 'keydown', (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                this.closeLightbox();
                escListener();
            }
        });

        document.body.style.overflow = 'hidden';
    }

    private closeLightbox() {
        if (this.overlay) {
            this.renderer.removeChild(document.body, this.overlay);
            this.overlay = null;
            document.body.style.overflow = '';
        }
    }
}
