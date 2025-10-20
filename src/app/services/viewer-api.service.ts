import {Injectable} from '@angular/core';
import {Observable, of} from 'rxjs';
import {DOCUMENT_MOCK} from './document.mock';
import {ViewerDocument} from '../viewer/models/viewer-document.interface';

@Injectable({providedIn: 'root'})
export class ViewerApiService {
  getDocument(id: number): Observable<ViewerDocument> {
    return of(DOCUMENT_MOCK);
  }
}
