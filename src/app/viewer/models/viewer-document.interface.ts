import {ViewerDocumentPage} from './viewer-document-page.interface';

export interface ViewerDocument {
  readonly name: string;
  readonly pages: ViewerDocumentPage[];
}
