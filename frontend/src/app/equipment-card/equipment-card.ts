
import { Component, input } from '@angular/core';
import { Equipment } from '../models/equipment';

@Component({
  selector: 'app-equipment-card',
  imports: [],
  templateUrl: './equipment-card.html',
  styleUrl: './equipment-card.css',
})
export class EquipmentCard {
  item = input.required<Equipment>();
}
