
import { Component, signal, computed } from '@angular/core';
import type { Equipment } from '../models/equipment';
import { EquipmentCard } from '../equipment-card/equipment-card';

@Component({
  imports: [EquipmentCard],
  selector: 'app-equipment-list',
  styleUrl: './equipment-list.css',
  templateUrl: './equipment-list.html',
})
export class EquipmentList {
  title = 'อุปกรณ์ทั้งหมด';

  equipments: Equipment[] = [
    { id: 1, name: 'กล้อง Canon EOS R50', category: 'กล้อง', status: 'available' },
    { id: 2, name: 'ขาตั้งกล้อง', category: 'กล้อง', status: 'borrowed' },
    { id: 3, name: 'โปรเจกเตอร์ Epson', category: 'นำเสนอ', status: 'available' },
    { id: 4, name: 'ไมโครโฟนไร้สาย', category: 'เสียง', status: 'available' },
    { id: 5, name: 'Arduino Uno Kit', category: 'อิเล็กทรอนิกส์', status: 'borrowed' },
    { id: 6, name: 'โน้ตบุ๊ก', category: 'คอมพิวเตอร์', status: 'available' },
  ];

  // P3: เก็บรายการอุปกรณ์ในตะกร้าด้วย signal()
  borrowCart = signal<Equipment[]>([]);

  // P3: คำนวณจำนวนอุปกรณ์ในตะกร้าด้วย computed()
  cartCount = computed(() => this.borrowCart().length);

  get availableCount(): number {
    return this.equipments.filter(
      (item) => item.status === 'available'
    ).length;
  }

  // P2: รับ Event เพื่อเปลี่ยนสถานะอุปกรณ์
  toggleBorrow(id: number): void {
    const item = this.equipments.find(
      (equipment) => equipment.id === id
    );

    if (item) {
      item.status =
        item.status === 'available' ? 'borrowed' : 'available';
    }
  }

  // P3: เพิ่มอุปกรณ์ลงตะกร้า
  addToCart(id: number): void {
    const item = this.equipments.find(
      (equipment) => equipment.id === id
    );

    if (item && !this.borrowCart().some((cartItem) => cartItem.id === id)) {
      this.borrowCart.update((cart) => [...cart, item]);
    }
  }

  // P3: ลบอุปกรณ์ออกจากตะกร้า
  removeFromCart(id: number): void {
    this.borrowCart.update((cart) =>
      cart.filter((item) => item.id !== id)
    );
  }
}
