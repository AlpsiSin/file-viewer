import {
  ChangeDetectionStrategy,
  Component,
  computed, DestroyRef, effect, ElementRef,
  inject,
  input, output, signal, viewChild,
} from '@angular/core';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';

import {fromEvent, takeUntil} from 'rxjs';

import {ViewerAnnotationPosition} from '../../models/viewer-annotation-position.interface';
import {ViewerAnnotation} from '../../models/viewer-annotation.interface';

import {AppViewerService} from '../../app-viewer.service';

@Component({
  selector: 'app-viewer-annotation',
  templateUrl: './app-viewer-annotation.component.html',
  styleUrls: ['./app-viewer-annotation.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppViewerAnnotationComponent {

  private readonly viewerService = inject(AppViewerService);

  private readonly destroyRef = inject(DestroyRef);

  private clickTimer?: number;

  readonly annotation = input.required<ViewerAnnotation>();

  readonly positionChanged = output<ViewerAnnotationPosition>();

  private readonly annotationRef = viewChild<ElementRef<HTMLDivElement>>('annotation');

  protected readonly inputRef = viewChild<ElementRef>('input');

  protected readonly left = computed(() =>
    this.annotation().position.x + '%');

  protected readonly top = computed(() =>
    this.annotation().position.y + '%');

  protected readonly text = computed(() =>
    this.annotation().text);

  protected readonly topTransform = signal('0');

  protected readonly leftTransform = signal('0');

  private readonly scale = this.viewerService.scale;

  protected isEditing = true;

  private originalText = '';

  constructor() {
    effect(() => {
      this.inputRef()?.nativeElement.focus();
    });
  }

  handleDbClick(event: MouseEvent): void {
    event.stopPropagation();
    clearTimeout(this.clickTimer);
    this.startEditing();
  }

  startEditing(): void {
    this.isEditing = true;
    this.originalText = this.annotation().text;
  }

  cancelEdit(): void {
    this.isEditing = false;
  }

  saveEdit(newText: string): void {
    this.isEditing = false;
    if (newText.trim() && newText !== this.originalText) {
      const updatedAnnotation = {
        ...this.annotation(),
        text: newText.trim()
      };
      this.viewerService.updateAnnotation(updatedAnnotation);
    }
  }

  remove(): void {
    this.viewerService.removeAnnotation(this.annotation().id);
  }

  handleClick(event: MouseEvent): void {
    clearTimeout(this.clickTimer);
    event.stopPropagation();
  }

  handleMouseDown(event: MouseEvent): void {
    clearTimeout(this.clickTimer);
    this.clickTimer = setTimeout(() => {
      this.startDrag(event);
    }, 170);
  }

  private startDrag(event: MouseEvent): void {
    if (this.isEditing) return;

    const annotationEl = this.annotationRef()?.nativeElement;
    if (!annotationEl) return;

    let topStart = event.y;
    let leftStart = event.x;
    let topEnd = 0;
    let leftEnd = 0;

    const rect = annotationEl.getBoundingClientRect();
    const offsetX = leftStart - (rect.x + rect.width / 2);
    const offsetY = topStart - (rect.y + rect.height / 2);

    fromEvent(document, 'mousemove').pipe(
      takeUntil(fromEvent(document, 'mouseup')),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe({
      next: event => {
        event.stopPropagation();
        const _event = event as MouseEvent;
        this.topTransform.set(`${(_event.y - topStart) / this.scale()}px`);
        this.leftTransform.set(`${(_event.x - leftStart) / this.scale()}px`);
        topEnd = _event.y;
        leftEnd = _event.x;
      },
      complete: () => {
        this.topTransform.set(`0`);
        this.leftTransform.set(`0`);
        this.positionChanged.emit({
          y: topEnd - offsetY,
          x: leftEnd - offsetX,
        });
      }
    });
  }
}
