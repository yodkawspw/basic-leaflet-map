// import "AfterViewInit" เพื่อรอให้ render map เสร็จก่อนที่จะแสดงผลบนหน้าเว็บไซต์
import { AfterViewInit, Component } from "@angular/core";
// import library leaflet และ class MapMarker
// จาก map.marker.ts ในโฟลเดอร์ features 
import * as L from 'leaflet';
import { MapMarker } from '../features/map.marker';

// แก้ปัญหา marker มีกรอบเทารอบๆ
delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: '/leaflet/marker-icon-2x.png',
  iconUrl: '/leaflet/marker-icon.png',
  shadowUrl: '/leaflet/marker-shadow.png',
});

@Component({
    selector: 'app-map',
    templateUrl: './map.component.html',
    styleUrl: './map.component.css',
})
export class MapComponent implements AfterViewInit {

    // ประกาศตัวแปร library leaflet และ class MapMarker
    // เพื่อนำไปใช้ในการแสดงแผนที่และจุดพิกัด
    private map!: L.Map;
    private marker!: MapMarker;

    private initMap(): void {
        // set พิกัดของแผนที่และแสดงผลเมื่อโหลดเสร็จ พร้อมกับระยะซูมของแผนที่
        this.map = L.map('map').setView([13.74400777906471, 100.56312114231248], 13);

        // เพิ่ม tile layer เพื่อโหลดแผนที่จาก OpenStreetMap และแสดงแผนที่ในตัวแปร 'map' ที่ตั้งค่าไว้
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        }).addTo(this.map);
    }

    private initMarker(): void {
        // สร้าง object สำหรับจัดการ marker บนแผนที่
        this.marker = new MapMarker(this.map);
    }

    private handleMapClick(): void {
        // เพิ่มจุดพิกัดบนแผนที่โดยการคลิ๊ก
        this.map.on('click', (e: L.LeafletMouseEvent) => {
            // ดึงข้อมูล lat, long จาก leaflet
            const lat = e.latlng.lat;
            const lng = e.latlng.lng;
            // สามารถเขียนในรูปแบบ destructing ได้
            // const {lat, lng} = e.latlng;
            this.marker.addMarker(lat, lng);
        });
    }

    // เรียงลำดับ method ที่ควรจะแสดงบนหน้าเว็บไซต์ก่อน
    // 'initMap' ก่อนเนื่องจาก method ที่เหลือต้องรอให้ map render ก่อนถึงจะใช้ได้
    ngAfterViewInit(): void {
        this.initMap();
        this.initMarker();
        this.handleMapClick();
    }
    
}