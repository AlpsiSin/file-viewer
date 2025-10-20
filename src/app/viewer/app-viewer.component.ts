import {ChangeDetectionStrategy, Component, computed, inject, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {DecimalPipe} from '@angular/common';

import {TuiButton, TuiTitle} from '@taiga-ui/core';
import {TuiHeader} from '@taiga-ui/layout';

import {PageClickEvent} from './models/page-click-event.interface';

import {AppViewerPageComponent} from './components/page/app-viewer-page.component';

import {AppViewerService} from './app-viewer.service';


@Component({
  selector: 'app-viewer',
  templateUrl: './app-viewer.component.html',
  styleUrls: ['./app-viewer.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [AppViewerService],
  imports: [
    TuiTitle,
    TuiButton,
    TuiHeader,
    AppViewerPageComponent,
    DecimalPipe,
  ]
})
export class AppViewerComponent implements OnInit {

  private readonly viewerService = inject(AppViewerService);

  private readonly route = inject(ActivatedRoute);

  protected readonly document = this.viewerService.document;

  protected readonly scale = this.viewerService.scale;

  protected readonly title = computed(() => this.document()?.name ?? 'Loading...');

  ngOnInit(): void {
    const documentId = this.route.snapshot.paramMap.get('id');
    if (documentId && Number.isInteger(+documentId)) {
      this.viewerService.loadDocument(+documentId);
    }
  }

  addAnnotation(event: PageClickEvent): void {
    this.viewerService.addAnnotation(event);
  }

  zoomIn(): void {
    this.viewerService.zoomIn();
  }

  zoomOut(): void {
    this.viewerService.zoomOut();
  }

  save(): void {
    this.viewerService.save();
  }
}
