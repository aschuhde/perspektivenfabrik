import { Component, inject, model, output, ChangeDetectionStrategy } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';
import { RequirementPersonInput } from '../../models/requirement-person-input';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { FormsModule } from '@angular/forms';
import { EditRequirementPersonComponent } from '../../dialogs/edit-requirement-person/edit-requirement-person.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-input-requirement-person',
  imports: [FormsModule, MatIcon, MatAutocompleteModule, TranslateModule],
  templateUrl: './input-requirement-person.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './input-requirement-person.component.scss'
})
export class InputRequirementPersonComponent {
  readonly dialog = inject(MatDialog);

  requirementPerson = model.required<RequirementPersonInput>();
  remove = output<RequirementPersonInput>();  
  requirementIndex = model.required<number>();
    onChanged = output();

  get requirementNumber(){
    return this.requirementIndex() + 1;
  }

  get subText(){
    return this.requirementPerson().selectedSkills.map(x => x.text).join(", ");
  }

  openInDialog(){
    this.dialog.open(EditRequirementPersonComponent, {
      data: {
        requirementPerson: this.requirementPerson(),
        requirementIndex: this.requirementIndex(),
          onChanged: () => { this.onChanged.emit(); }
      }
    });
  }
  removeClicked(){
    this.remove.emit(this.requirementPerson());
  }  

}
