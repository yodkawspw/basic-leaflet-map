// import library leaflet
import * as L from 'leaflet';

export class MapMarker {

  // ประกาศตัวแปร
  private map: L.Map;

  // รับค่าพิกัด 'map' จาก map.component.ts มาเก็บไว้ใน this.map
  constructor(map: L.Map) {
    this.map = map;
  }
  // สามารถเขียนแบบย่อได้
  // constructor(private map: L.Map) {}

  // เพิ่ม method สำหรับสร้าง marker ลงในแผนที่โดยจะรับค่าละติจูดและลองจิจูด
  // ส่วน popup หรือข้อความไม่จำเป็นต้องส่งมาก็ได้
  addMarker(lat: number, lng: number, popup?: string) {
      L.marker([lat, lng])
        .addTo(this.map)
        .bindPopup(
          popup ?? `Lat: ${lat.toFixed(5)}, Long: ${lng.toFixed(5)}` // แสดงพิกัดให้มีจุดทศนิยม 5 ตำแหน่ง
        )
        .openPopup(); // เพิ่ม marker แล้วข้อความจะ popup ขึ้นมาทันที
  }
}