import {ViewerAnnotationPosition} from './viewer-annotation-position.interface';

export interface ViewerAnnotation {
  id: number;
  pageId: number;
  text: string;
  position: ViewerAnnotationPosition
}
