import { Component} from '@angular/core';
import { MapComponent } from './map.component/map.component'; 

@Component({
  selector: 'app-root',
  template: ` <app-map/> `,
  imports: [MapComponent],
})
export class App {}
