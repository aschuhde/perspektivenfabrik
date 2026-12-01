import {Component, model, ChangeDetectionStrategy} from '@angular/core';

@Component({
  selector: 'app-more-icon',
  imports: [],
  templateUrl: './more-icon.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './more-icon.component.scss'
})
export class MoreIconComponent {
  count = model.required<number>();
  tooltipContent = model.required<string>();
}
