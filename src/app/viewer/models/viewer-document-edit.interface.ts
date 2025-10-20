import {ViewerDocumentPageEdit} from './viewer-document-page-edit.interface';
import {ViewerDocument} from './viewer-document.interface';

export interface ViewerDocumentEdit extends ViewerDocument {
  pages: ViewerDocumentPageEdit[];
}
