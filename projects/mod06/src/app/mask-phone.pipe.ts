// import { Pipe, PipeTransform } from '@angular/core';

// @Pipe({
//   name: 'maskPhone'
// })
// export class MaskPhonePipe implements PipeTransform {

//   transform(phone:string): string {
//     if (!phone || phone.length < 10) return phone;
//     return `${phone.slice(0, 4)}-***-${phone.slice(-3)}`;
//   }

// }


import { Pipe, PipeTransform } from '@angular/core';

// 定義支援的顯示模式，增加開發時的自動補全與型別安全
export type PhoneMaskMode = 'middle' | 'end' | 'front';

@Pipe({
  name: 'maskPhone'
})
export class MaskPhonePipe implements PipeTransform {
  /**
   * 遮罩台灣手機號碼
   * @param phone 原始手機號碼（支援 '0912345678' 或 '0912-345-678'）
   * @param mode 遮罩模式：
   *   - 'middle' (預設)：遮罩中間 -> 0912-***-678
   *   - 'end'：只留前四碼 -> 0912-***-***
   *   - 'front'：只留後三碼 -> ****-***-678
   * @param maskChar 自訂遮罩符號，預設為 '*'
   */
  transform(
    phone: string, 
    mode: PhoneMaskMode = 'middle', 
    maskChar: string = '*'
  ): string {
    if (!phone) return '';

    // 先清除可能存在的橫線或空白，確保純數字長度為 10 碼
    const digits = phone.replace(/\D/g, '');
    if (digits.length !== 10) return phone;

    const part1 = digits.slice(0, 4); // 0912
    const part2 = digits.slice(4, 7); // 345
    const part3 = digits.slice(7, 10); // 678

    const mask4 = maskChar.repeat(4);
    const mask3 = maskChar.repeat(3);

    switch (mode) {
      case 'front':
        return `${mask4}-${mask3}-${part3}`; // ****-***-678
      case 'end':
        return `${part1}-${mask3}-${mask3}`; // 0912-***-***
      case 'middle':
      default:
        return `${part1}-${mask3}-${part3}`; // 0912-***-678
    }
  }
}