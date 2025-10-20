import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  output,
  viewChild
} from '@angular/core';

import {ViewerDocumentPage} from '../../models/viewer-document-page.interface';
import {PageClickEvent} from '../../models/page-click-event.interface';
import {ViewerAnnotationPosition} from '../../models/viewer-annotation-position.interface';
import {ViewerAnnotation} from '../../models/viewer-annotation.interface';

import {AppViewerAnnotationComponent} from '../annotation/app-viewer-annotation.component';

import {AppViewerService} from '../../app-viewer.service';

@Component({
  selector: 'app-viewer-page',
  templateUrl: './app-viewer-page.component.html',
  styleUrls: ['./app-viewer-page.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    AppViewerAnnotationComponent
  ]
})
export class AppViewerPageComponent {
  readonly page = input.required<ViewerDocumentPage>();

  readonly pageClick = output<PageClickEvent>();

  private readonly pageContainer = viewChild<ElementRef<HTMLDivElement>>('pageContainer');

  private readonly viewerService = inject(AppViewerService);

  protected readonly id = computed(() => this.page().number);

  protected readonly url = computed(() => this.page().imageUrl);

  protected readonly annotations = computed(() =>
    this.viewerService.annotations()
      .filter(annotation => annotation.pageId === this.id())
  );

  onPageClick(event: MouseEvent): void {
    const container = this.pageContainer()?.nativeElement;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    this.pageClick.emit({
      pageId: this.id(),
      x,
      y
    });
  }

  onChangeAnnotationPosition(annotation: ViewerAnnotation, position: ViewerAnnotationPosition): void {
    const container = this.pageContainer()?.nativeElement;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const x = ((position.x - rect.left) / rect.width) * 100;
    const y = ((position.y - rect.top) / rect.height) * 100;

    this.viewerService.updateAnnotation({
      ...annotation,
      position: {
        x: Math.max(0, Math.min(100, x)),
        y: Math.max(0, Math.min(100, y)),
      },
    });
  }
}
