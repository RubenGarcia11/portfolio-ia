import { Injectable, ComponentRef, ApplicationRef, createComponent, EnvironmentInjector } from '@angular/core';
import { LightboxComponent } from '../components/lightbox/lightbox.component';

@Injectable({
    providedIn: 'root'
})
export class LightboxService {
    private lightboxRef: ComponentRef<LightboxComponent> | null = null;

    constructor(
        private appRef: ApplicationRef,
        private injector: EnvironmentInjector
    ) { }

    open(src: string, alt: string = '') {
        if (!this.lightboxRef) {
            this.lightboxRef = createComponent(LightboxComponent, {
                environmentInjector: this.injector
            });
            document.body.appendChild(this.lightboxRef.location.nativeElement);
            this.appRef.attachView(this.lightboxRef.hostView);
        }
        this.lightboxRef.instance.open(src, alt);
    }

    close() {
        if (this.lightboxRef) {
            this.lightboxRef.instance.close();
        }
    }
}
