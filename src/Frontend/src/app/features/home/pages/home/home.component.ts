import { Component, inject, PLATFORM_ID, ChangeDetectionStrategy } from '@angular/core';
import { WelcomeSectionComponent } from '../../components/welcome-section/welcome-section.component';
import { MotivationSectionComponent } from '../../components/motivation-section/motivation-section.component';
import { ProjectSectionComponent } from '../../components/project-section/project-section.component';
import {FooterComponent} from "../../components/footer/footer.component";

@Component({
    selector: 'app-home',
    imports: [WelcomeSectionComponent, MotivationSectionComponent, ProjectSectionComponent, FooterComponent],
    templateUrl: './home.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './home.component.scss'
})
export class HomeComponent {

}
