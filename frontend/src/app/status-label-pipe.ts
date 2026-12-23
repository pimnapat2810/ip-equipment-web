
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'statusLabel',
  standalone: true,
})
export class StatusLabelPipe implements PipeTransform {
  transform(status: string): string {
    switch (status) {
      case 'available':
        return 'พร้อมใช้งาน';

      case 'borrowed':
        return 'ถูกยืมแล้ว';

      default:
        return status;
    }
  }
}
