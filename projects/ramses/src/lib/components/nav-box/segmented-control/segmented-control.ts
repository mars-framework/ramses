import { Component, input } from '@angular/core';
import { TabsPrimitive } from '../tabs-primitive/tabs-primitive';

@Component({
  imports: [],
  selector: 'm-segmented-control',
  styleUrl: './segmented-control.scss',
  templateUrl: './segmented-control.html',
  host: {
    '[class.m-grow]': 'grow()',
  }
})
export class SegmentedControl extends TabsPrimitive {
  grow = input<boolean>(false);
}
