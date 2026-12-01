import { Component, inject, input, ChangeDetectionStrategy } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-speech-bubble',
  imports: [],
  templateUrl: './speech-bubble.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './speech-bubble.component.scss'
})
export class SpeechBubbleComponent {
  translateService = inject(TranslateService);
  get language(){
    return this.translateService.currentLang;
  }
}
