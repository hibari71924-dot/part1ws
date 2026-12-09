import { Course } from "./course";

export const courses: Course[] = [
    {
        courseId: "UN2447",
        courseName: "Angular 網頁應用程式開發",
        hours: 18,
        startDate: new Date("2026-07-01"),
        endDate: new Date("2026-07-31"),
        location: "台北",
        staffEmail: "angular@example.com",
        description: "學習使用 Angular 建置前端網頁應用程式。",
        isActive: true
    },
    {
        courseId: "UN3812",
        courseName: "TypeScript 程式設計入門",
        hours: 12,
        startDate: new Date("2026-08-01"),
        endDate: new Date("2026-08-31"),
        location: "台中",
        staffEmail: "typescript@example.com",
        description: "認識 TypeScript 型別系統與基本程式設計。",
        isActive: true
    }
];

export const locations = ["台北", "台中", "台南", "高雄", "新竹", "桃園", "宜蘭", "花蓮", "台東"];