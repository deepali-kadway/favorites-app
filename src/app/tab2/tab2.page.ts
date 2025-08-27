import { Component } from '@angular/core';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false,
})
export class Tab2Page {

  constructor() {}

  // Handle the reorder event
  handleReorder(event: any) {
    console.log('Dragged from index', event.detail.from, 'to', event.detail.to);
    
    // Complete the reorder operation
    event.detail.complete();
    
    console.log('Song reordered successfully!');
  }

}
