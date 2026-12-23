
import {
  Component,
  signal,
  computed,
  effect,
  OnInit
} from '@angular/core';

import { DatePipe, UpperCasePipe } from '@angular/common';
import type { Equipment } from '../models/equipment';
import { EquipmentCard } from '../equipment-card/equipment-card';
import { StatusLabelPipe } from '../status-label-pipe';

@Component({
  imports: [
    EquipmentCard,
    StatusLabelPipe,
    UpperCasePipe,
    DatePipe
  ],
  selector: 'app-equipment-list',
  styleUrl: './equipment-list.css',
  templateUrl: './equipment-list.html',
})
export class EquipmentList implements OnInit {
  title = 'อุปกรณ์ทั้งหมด';

  currentDate = new Date();
  currentYearBE = new Date().getFullYear() + 543;

  equipments: Equipment[] = [
    { id: 1, name: 'กล้อง Canon EOS R50', category: 'กล้อง', status: 'available' },
    { id: 2, name: 'ขาตั้งกล้อง', category: 'กล้อง', status: 'borrowed' },
    { id: 3, name: 'โปรเจกเตอร์ Epson', category: 'นำเสนอ', status: 'available' },
    { id: 4, name: 'ไมโครโฟนไร้สาย', category: 'เสียง', status: 'available' },
    { id: 5, name: 'Arduino Uno Kit', category: 'อิเล็กทรอนิกส์', status: 'borrowed' },
    { id: 6, name: 'โน้ตบุ๊ก', category: 'คอมพิวเตอร์', status: 'available' },
  ];

  borrowCart = signal<Equipment[]>([]);

  cartCount = computed(() => this.borrowCart().length);

  constructor() {
    effect(() => {
      localStorage.setItem(
        'borrowCart',
        JSON.stringify(this.borrowCart())
      );
    });
  }

  ngOnInit(): void {
    const savedCart = localStorage.getItem('borrowCart');

    if (savedCart) {
      this.borrowCart.set(JSON.parse(savedCart));
    }
  }

  get availableCount(): number {
    return this.equipments.filter(
      (item) => item.status === 'available'
    ).length;
  }

  toggleBorrow(id: number): void {
    const item = this.equipments.find(
      (equipment) => equipment.id === id
    );

    if (item) {
      item.status =
        item.status === 'available' ? 'borrowed' : 'available';
    }
  }

  addToCart(id: number): void {
    const item = this.equipments.find(
      (equipment) => equipment.id === id
    );

    if (
      item &&
      !this.borrowCart().some((cartItem) => cartItem.id === id)
    ) {
      this.borrowCart.update((cart) => [...cart, item]);
    }
  }

  removeFromCart(id: number): void {
    this.borrowCart.update(
      (cart) => cart.filter((item) => item.id !== id)
    );
  }
}
