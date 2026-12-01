import { Component, HostBinding, input, ChangeDetectionStrategy } from '@angular/core';
import { NavigationComponent } from '../navigation/navigation.component';
import { HomeRouteNames } from '../../../features/home/home-route-names';


@Component({
  selector: 'app-navigation-bar-full',
  imports: [NavigationComponent],
  templateUrl: './navigation-bar-full.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './navigation-bar-full.component.scss'
})
export class NavigationBarFullComponent {
  homeUrl = HomeRouteNames.HomeUrl();
  purple = input(false);

  @HostBinding('class') get class() {
    return this.purple() ? "purpleStyle" : "";
  }
}
