import {inject, Injectable, signal} from '@angular/core';

import {ViewerDocument} from './models/viewer-document.interface';
import {PageClickEvent} from './models/page-click-event.interface';
import {ViewerAnnotation} from './models/viewer-annotation.interface';
import {ViewerDocumentEdit} from './models/viewer-document-edit.interface';

import {ViewerApiService} from '../services/viewer-api.service';

@Injectable()
export class AppViewerService {
  private readonly viewerApiService = inject(ViewerApiService);

  private readonly _document = signal<ViewerDocument | null>(null);

  private readonly _annotations = signal<ViewerAnnotation[]>([]);

  private readonly _scale = signal<number>(1.0);

  readonly document = this._document.asReadonly();

  readonly annotations = this._annotations.asReadonly();

  readonly scale = this._scale.asReadonly();

  loadDocument(id: number): void {
    this.viewerApiService.getDocument(id).subscribe(document => {
      this._document.set(document);
    });
  }

  addAnnotation(event: PageClickEvent): void {
    const newAnnotation: ViewerAnnotation = {
      id: Date.now(),
      pageId: event.pageId,
      text: '',
      position: {
        x: event.x,
        y: event.y,
      }
    };
    this._annotations.update(annotations => [
      ...annotations
        .filter(annotation => annotation.text),
      newAnnotation
    ]);
  }

  updateAnnotation(updatedAnnotation: ViewerAnnotation): void {
    this._annotations.update(annotations =>
      annotations.map(annotation =>
        annotation.id === updatedAnnotation.id ? updatedAnnotation : annotation
      )
    );
  }

  removeAnnotation(id: number): void {
    this._annotations.update(annotations =>
      annotations.filter(annotation => annotation.id !== id));
  }

  zoomIn(): void {
    this._scale.update(scale => Math.min(scale + 0.1, 3.0));
  }

  zoomOut(): void {
    this._scale.update(scale => Math.max(scale - 0.1, 0.5));
  }

  save(): void {
    const document = this.document();
    if (document) {
      const params: ViewerDocumentEdit = {
        ...document,
        pages: document.pages.map(page => ({
          ...page,
          annotations: this.annotations().filter(annotation => annotation.pageId === page.number)
        })),
      };
      console.log(params);
    }
  }
}
