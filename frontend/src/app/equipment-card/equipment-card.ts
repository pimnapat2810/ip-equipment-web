
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Equipment } from '../models/equipment';

@Component({
  selector: 'app-equipment-card',
  imports: [],
  templateUrl: './equipment-card.html',
  styleUrl: './equipment-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EquipmentCard {
  item = input.required<Equipment>();

  toggleBorrow = output<number>();
}
