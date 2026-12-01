import { Component, input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-logo',
  imports: [],
  templateUrl: './logo.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './logo.component.scss'
})
export class LogoComponent {
  backgroundColor = input('#000000');
  elementColor = input('#000000');
}
