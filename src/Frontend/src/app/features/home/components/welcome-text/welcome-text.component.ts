import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-welcome-text',
  imports: [TranslateModule],
  templateUrl: './welcome-text.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './welcome-text.component.scss'
})
export class WelcomeTextComponent {

}
