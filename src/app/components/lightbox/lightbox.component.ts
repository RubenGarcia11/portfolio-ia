import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-lightbox',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="lightbox-overlay" *ngIf="isOpen" (click)="close()" [@fadeIn]>
      <button class="lightbox-close" (click)="close()" aria-label="Cerrar">×</button>
      <img [src]="imageSrc" [alt]="imageAlt" class="lightbox-image" (click)="$event.stopPropagation()">
    </div>
  `,
    styles: [`
    .lightbox-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: rgba(0, 0, 0, 0.9);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10000;
      cursor: zoom-out;
      animation: fadeIn 0.2s ease;
    }
    
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    
    .lightbox-close {
      position: absolute;
      top: 20px;
      right: 30px;
      background: none;
      border: none;
      color: white;
      font-size: 3rem;
      cursor: pointer;
      opacity: 0.7;
      transition: opacity 0.2s;
      
      &:hover {
        opacity: 1;
      }
    }
    
    .lightbox-image {
      max-width: 90vw;
      max-height: 90vh;
      object-fit: contain;
      border-radius: 8px;
      cursor: default;
      animation: zoomIn 0.2s ease;
    }
    
    @keyframes zoomIn {
      from { transform: scale(0.9); }
      to { transform: scale(1); }
    }
  `]
})
export class LightboxComponent {
    isOpen = false;
    imageSrc = '';
    imageAlt = '';

    open(src: string, alt: string = '') {
        this.imageSrc = src;
        this.imageAlt = alt;
        this.isOpen = true;
        document.body.style.overflow = 'hidden';
    }

    close() {
        this.isOpen = false;
        document.body.style.overflow = '';
    }

    @HostListener('document:keydown.escape')
    onEscape() {
        this.close();
    }
}
