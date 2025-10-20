import {ViewerDocumentPage} from './viewer-document-page.interface';
import {ViewerAnnotation} from './viewer-annotation.interface';

export interface ViewerDocumentPageEdit extends ViewerDocumentPage {
  annotations: ViewerAnnotation[];
}
