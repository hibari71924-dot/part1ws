# Angular 初學者學習文件

這份文件依照本 workspace 內的範例整理，建議一邊閱讀、一邊執行對應的專案。這個 workspace 使用 Angular CLI 19.2，並不是單一網站，而是把不同課程單元放在 `projects/` 下的多個 Angular app。

> 建議先熟悉 TypeScript、HTML 和基本 CSS。Angular 的重點是把畫面、資料和行為組織成元件，再透過路由、服務和表單等功能組成應用程式。

## 目錄

1. [先把專案跑起來](#1-先把專案跑起來)
2. [認識 workspace 與 app 結構](#2-認識-workspace-與-app-結構)
3. [建議學習順序與專案導覽](#3-建議學習順序與專案導覽)
4. [Angular 核心語法速查](#4-angular-核心語法速查)
5. [元件、資料傳遞與 Signal](#5-元件資料傳遞與-signal)
6. [Service、DI 與 Web API](#6-service-di-與-web-api)
7. [表單與驗證](#7-表單與驗證)
8. [生命週期與內容投影](#8-生命週期與內容投影)
   - [生命週期流程圖](#生命週期流程圖)
   - [Zone.js 與 Zoneless 模式](#zonejs-與-zoneless-模式)
   - [Signal 的更新週期](#signal-的更新週期)
9. [Pipe 與 Directive](#9-pipe-與-directive)
10. [mod11 會議室 CRUD 綜合實作](#10-mod11-會議室-crud-綜合實作)
11. [常見問題與練習建議](#11-常見問題與練習建議)

## 1. 先把專案跑起來

在 workspace 根目錄 `C:\mydemo\part1ws` 開啟終端機：

```powershell
npm install
npx ng serve mod02a
```

瀏覽器開啟 `http://localhost:4200/`。按 `Ctrl+C` 可停止伺服器。每次指定一個課程專案，例如：

```powershell
npx ng serve mod02c
npx ng serve mod05
npx ng serve mod06
npx ng serve mod07
npx ng serve mod08
npx ng serve mod10
npx ng serve mod11
```

`mod02b` 也是可執行的專案。此 workspace 有多個 app，初學時建議明確寫出專案名稱，不要只執行不帶名稱的 `ng serve`。

建置某個 app：

```powershell
npx ng build mod10
npx ng build mod11
```

執行測試：

```powershell
npx ng test mod10
```

Angular CLI 設定在根目錄的 [`angular.json`](../angular.json)，套件與常用指令在 [`package.json`](../package.json)。TypeScript 開啟嚴格檢查；欄位型別與可能為空的值要明確處理，不能只依賴瀏覽器執行時才發現錯誤。

## 2. 認識 workspace 與 app 結構

常見檔案分工：

| 檔案 | 用途 |
|---|---|
| `src/main.ts` | 啟動 Angular app；Standalone app 呼叫 `bootstrapApplication`，NgModule app 則啟動 `AppModule`。 |
| `src/app/app.component.ts` | 根元件，通常負責放置共用版面和 `<router-outlet>`。 |
| `src/app/app.config.ts` | Standalone app 的全域 providers，例如路由、HttpClient。 |
| `src/app/app.routes.ts` | 定義 URL 路徑對應到哪個頁面元件。 |
| `*.component.ts` | 元件類別與 `@Component` 設定；可使用外部 HTML，也可直接寫 inline `template`。 |
| `*.component.html` | 元件的 HTML 範本；`{{ }}`、`(click)`、`@if` 等 Angular 語法寫在這裡。 |
| `*.service.ts` | 可重用的資料或功能，例如 HTTP API 呼叫。 |
| `*.directive.ts` | 將行為附加到 HTML 元素。 |
| `*.pipe.ts` | 將值轉成適合顯示的格式。 |
| `model/` 或 `*.ts` 型別檔 | 定義資料形狀，例如 `Course`、`WeatherForecast` interface。 |

### Standalone 和 NgModule

這裡同時保留兩種 Angular 組織方式：

- `mod02a`、`mod02c`、`mod05`、`mod06`、`mod07`、`mod08`、`mod10`、`mod11` 主要採用 Standalone：元件直接在 `@Component({ imports: [...] })` 匯入它使用的元件、Pipe 或 Angular 功能。
- `mod02b` 示範傳統 NgModule：在 `AppModule` 的 `declarations` 宣告元件，在 `imports` 匯入模組，再由 `main.ts` 啟動模組。

Standalone app 通常透過 `app.config.ts` 的 `providers` 設定全域服務，並由 `main.ts` 呼叫 `bootstrapApplication(AppComponent, appConfig)`。閱讀舊專案時看到 `@NgModule` 不代表它是完全不同的框架，而是 Angular 的另一種組織方式。

### Angular 版本差異：本教材使用 Angular 19.2

Angular 的核心觀念大致延續，但建立專案時的預設值、範本語法及變更偵測選項會隨版本演進。以下列出和本 workspace 最相關的差異：

| 版本 | 相關演進 | 對學習的影響 |
|---|---|---|
| Angular 14 | Standalone API 開始以預覽方式提供。 | 舊教學常以 NgModule 為主；可用 `mod02b` 對照。 |
| Angular 16 | Signals 開始提供；仍有部分 Signal API 處於預覽階段。 | 開始看見 `signal()`、`computed()` 等響應式狀態寫法。 |
| Angular 17 | `@if`、`@for`、`@switch` 新控制流程推出；Standalone 成為 CLI 建立新元件的預設方向。 | 本 workspace 的新式範本控制流程可直接在 Angular 範本使用。 |
| Angular 18 | 新控制流程轉為穩定；提供實驗性的 zoneless 變更偵測。 | Zone.js 仍是一般 app 的常見預設；zoneless 尚屬實驗功能。 |
| Angular 19 | 本 workspace 使用的版本線；Standalone 預設為 true，Signal-based API 持續演進。 | 沒有標註 `standalone` 的一般元件通常仍是 Standalone；NgModule 元件要明確 `standalone: false`。 |
| Angular 20 | Zoneless 變更偵測成為穩定選項，多個 Signal API 也轉為穩定。 | 新版可評估 zoneless，但升級時要檢查應用及第三方套件相容性。 |

這不是完整的版本更新清單。閱讀網路教學時，先確認其 Angular 主版本：舊範例可能使用 `*ngIf`/`*ngFor`、`@Input()`/`@Output()` 或 NgModule；本 workspace 則大量使用 `@if`/`@for`、`input()`/`output()` 和 Standalone。不同寫法不一定代表其中一種不能使用，而是 API 與預設值有版本背景。可參考官方 [Angular v18](https://blog.angular.dev/angular-v18-is-now-available-e79d5ac0affe)、[v19](https://blog.angular.dev/meet-angular-v19-7b29dfd05b84) 和 [v20](https://blog.angular.dev/announcing-angular-v20-b5c9c06cf301) 發布說明。

## 3. 建議學習順序與專案導覽

| 順序 | 專案 | 可觀察的重點 |
|---|---|---|
| 1 | `mod02a` | 最小 Standalone app 的啟動與根元件。 |
| 2 | `mod02b` | `AppModule`、宣告與傳統模組啟動方式。 |
| 3 | `mod02c` | Router、頁面導覽、`@if`/`@for`/`@switch`、樣式綁定。 |
| 4 | `mod05` | DOM 事件、事件物件、`ngModel` 與基本頁面互動。 |
| 5 | `mod06` | Component 生命週期、內容投影、View/Content 查詢、Directive、Pipe、Signal。 |
| 6 | `mod07` | 子元件輸入、輸出，以及使用 `input`、`output`、`model` 的雙向資料傳遞。 |
| 7 | `mod08` | Template-driven form、欄位驗證與自訂驗證 Directive。 |
| 8 | `mod10` | Service、DI、Observable、HttpClient GET/POST。 |
| 9 | `mod11` | 綜合練習：會議室資料 CRUD、表單、共享 Service、Signal 統計與通知。 |

這些是分開執行的教學 app，並非一個 app 依序載入所有單元。要切換教學內容，請在 `ng serve` 命令中換專案名稱。

## 4. Angular 核心語法速查

### 插值：把資料顯示在畫面

```html
<h1>{{ title }}</h1>
<p>單價：{{ price() | currency }}</p>
```

插值通常用來呈現文字。普通欄位直接寫 `title`；Signal 欄位需呼叫 `price()` 讀取目前值。

### Property binding：把資料設到 HTML 屬性

```html
<button [disabled]="courseForm.invalid">送出</button>
<input [min]="startDate">
```

方括號左側是 HTML/Angular property，右側是 TypeScript 表達式。

### Event binding：回應使用者操作

```html
<button (click)="addQty()">+</button>
<input (input)="oninput($event)">
```

括號內是事件名稱；需要事件細節時傳入 `$event`。在 TypeScript 中可用 `Event`、`MouseEvent` 等型別描述事件。

### Two-way binding：畫面和資料互相更新

```html
<input [(ngModel)]="courseName">
```

這是 property binding 和 event binding 的合寫方式。使用 `ngModel` 要匯入 `FormsModule`；放在 `<form>` 裡的控制項也要有 `name`。

### Angular 19 範本控制流程

```html
@if (courses.length > 0) {
  <p>有課程</p>
} @else {
  <p>目前沒有課程</p>
}

@for (course of courses; track course.courseId) {
  <div>{{ course.courseName }}</div>
}
```

`@if` 條件顯示範本，`@for` 重複產生內容。`track` 告訴 Angular 如何辨認每一筆資料；有穩定唯一 ID 時，優先追蹤 ID。`mod02c` 和 `mod10` 有這些語法的範例。

`@switch`、`@case`、`@default` 可依值選擇不同區塊。這些新控制流程不需要像舊式 `*ngIf`、`*ngFor` 那樣匯入 `CommonModule`。

### Class 和 style binding

```html
<div [class.active]="isActive">狀態</div>
<div [style.color]="textColor">彩色文字</div>
```

`mod02c` 的 `content1` 展示 `[class]`、`[class.someName]`、`[ngClass]`、`[style]` 和 `[ngStyle]`。

### Pipe：在範本中格式化值

```html
{{ today | date:'yyyy-MM-dd' }}
{{ price | currency }}
{{ message | uppercase }}
```

Pipe 的輸入值經過轉換後顯示在畫面，通常不會直接改動原始資料。冒號後可傳入參數，例如日期格式或幣別。

## 5. 元件、資料傳遞與 Signal

元件由 TypeScript 類別和範本組成。Standalone 元件使用其他元件時，要在 `@Component` 的 `imports` 列出依賴。

### 父子元件的輸入、輸出

`mod07` 的 tag 範例示範：

```html
<tagButton [tag]="mytag" [canDelete]="true" (delete)="onDelete($event)">
</tagButton>
```

- `[tag]` 把父元件的資料傳給子元件。
- `(delete)` 接收子元件發出的事件。
- `$event` 是子元件輸出的值。

Angular 新式 Signal API：

```ts
tagName = input.required<string>({ alias: 'tag' });
canDelete = input<boolean, boolean>(false, { transform: booleanAttribute });
delete = output<string>();

onDelete() {
  this.delete.emit(this.tagName());
}
```

`input()` 建立唯讀輸入 Signal，讀取時呼叫 `tagName()`；`output()` 建立事件輸出。

### `model()` 與自訂雙向綁定

`mod07` 的 `TagListComponent` 使用：

```ts
tags = model<string[]>([], { alias: 'List' });
```

父元件可寫：

```html
<tagList [(List)]="tags"></tagList>
```

`model()` 適合子元件需要修改並回傳同一份狀態的情況。一般單向資料傳遞仍建議採用 input 傳入、output 回報變更。

### Signal 狀態

`mod06` 首頁示範 `signal`、`computed`、`effect`：

```ts
price = signal(5);
qty = signal(10);
total = computed(() => this.price() * this.qty());

this.price.set(100);
this.qty.update(value => value + 1);
```

- `signal(value)`：可讀寫的狀態；以 `signalName()` 讀取。
- `.set(value)`：直接設定新值。
- `.update(old => next)`：依目前值計算下一個值。
- `computed(() => ...)`：依賴其他 Signal 自動計算衍生值。
- `effect(() => ...)`：Signal 變動時執行副作用，例如範例中的 `console.log`；不要拿它取代所有一般計算。

## 6. Service、DI 與 Web API

### Service 和 Dependency Injection

Service 適合集中處理可重用邏輯或資料存取。Angular 的 Dependency Injection（DI，依賴注入）負責建立和提供 Service：

```ts
@Injectable({ providedIn: 'root' })
export class ConnToWebAPIService {
  // ...
}
```

注入方式之一是 constructor：

```ts
constructor(public service: Service1Service) {}
```

另一種是 `inject()`：

```ts
service = inject(ConnToWebAPIService);
```

`mod10/part1` 用 `Service1Service` 示範不同元件共享 Service；`Page2Component` 在元件自己的 `providers` 提供 Service，代表它有自己的注入範圍，不一定和 root 服務實例相同。

### 設定 HttpClient

在 Standalone app 中，先在 `app.config.ts` 提供 HttpClient：

```ts
providers: [
  provideHttpClient(),
  provideRouter(routes)
]
```

範例設定位於 [`mod10/app.config.ts`](../projects/mod10/src/app/app.config.ts)。

### 把 API 呼叫放在 Service

`mod10/part2/conn-to-web-api.service.ts` 使用 `HttpClient`：

```ts
GetWeatherForecast(): Observable<WeatherForecast[]> {
  return this.http.get<WeatherForecast[]>(`${this.rootUrl}`);
}

POSTWF(wf: WeatherForecast) {
  return this.http.post(`${this.rootUrl}`, wf, { responseType: 'text' });
}
```

- `get<T>()` 用泛型描述預期回傳資料；這是 TypeScript 型別提示，並不會在執行時自動驗證伺服器 JSON。
- `post(url, body)` 把資料送到 API。
- HttpClient 回傳 RxJS `Observable`。呼叫端通常要 `subscribe()` 才會發出 HTTP 請求。
- `subscribe({ next, error })` 分別處理成功資料和錯誤。
- `responseType: 'text'` 用在 API 回傳純文字的情況。
- `observe: 'body'` 取得回應本文；`observe: 'response'` 取得完整 HTTP response（範例將 response JSON 化後顯示）。

呼叫端模式（簡化自 `Part2Component`）：

```ts
this.connToAPI.GetWeatherForecast().subscribe({
  next: data => this.wfList = data,
  error: err => console.error('API 呼叫失敗', err)
});
```

### 本 workspace 的 API 前置條件

`mod10` 的 Service 根網址是 `http://localhost:5151/wf`；`mod11` 的根網址是 `http://localhost:5151/MeetingRooms`。執行這兩個範例的 API 功能前，需先啟動提供相應路徑的 Web API 伺服器；伺服器不在目前 Angular workspace 內。若伺服器沒啟動、路徑/連接埠不同或瀏覽器遇到 CORS 限制，API 呼叫會失敗。

`WeatherForecast` 型別目前包含 `date: string`、`temperatureC: number`、`temperatureF: number` 和 `summary: string`。前端介面要和實際 API 的 JSON 欄位、型別及大小寫相符。

## 7. 表單與驗證

`mod08` 的 `CourseComponent` 使用 **Template-driven forms（範本驅動表單）**，不是 Reactive Forms。主要檔案：

- [`course.component.ts`](../projects/mod08/src/app/course/course.component.ts)
- [`course.component.html`](../projects/mod08/src/app/course/course.component.html)
- [`course.ts`](../projects/mod08/src/app/model/course.ts)
- [`id-is-exist.directive.ts`](../projects/mod08/src/app/course/id-is-exist.directive.ts)
- [`check-end-date.directive.ts`](../projects/mod08/src/app/course/check-end-date.directive.ts)

### 表單基本骨架

```html
<form #courseForm="ngForm" (ngSubmit)="onSubmit(courseForm)">
  <input
    name="courseName"
    required
    minlength="5"
    [(ngModel)]="course().courseName"
    #nameControl="ngModel">

  <button type="submit" [disabled]="courseForm.invalid">送出</button>
</form>
```

1. 元件要匯入 `FormsModule`。
2. 表單欄位需加 `name`，Angular 才能把欄位註冊到表單。
3. `#courseForm="ngForm"` 取得整張表單狀態；`#nameControl="ngModel"` 取得單一控制項狀態。
4. `[(ngModel)]` 把欄位和資料雙向連結。
5. `(ngSubmit)` 在送出時呼叫元件方法。
6. `required`、`minlength`、`maxlength`、`pattern`、`min`、`max` 等屬性可建立常用驗證。

### 常用狀態和錯誤訊息

- `valid` / `invalid`：欄位或表單是否通過驗證。
- `dirty`：使用者是否改過值。
- `touched`：使用者是否進入後離開欄位。
- `errors`：驗證失敗的原因，例如 `required`、`pattern`、`minlength`。

常見 UX 是欄位已經被修改或碰過，而且仍 invalid 時才顯示錯誤：

```html
@if (nameControl.invalid && (nameControl.dirty || nameControl.touched)) {
  <p>請檢查課程名稱。</p>
}
```

範例也用 `ngModelGroup` 將開始/結束日期分組，並以 `CheckEndDateDirective` 驗證日期範圍；`IdIsExistDirective` 則示範自訂課程 ID 驗證。自訂 Validator 實作 `Validator`，`validate()` 回傳 `ValidationErrors` 代表不通過，回傳 `null` 代表通過。

若範本使用 `@if` 或 `@for` 顯示欄位錯誤，記得從欄位的 `errors` 讀取相對應的錯誤鍵。Angular 表單驗證只在前端提供使用者體驗；真正儲存資料時，伺服器仍必須再次驗證。

## 8. 生命週期與內容投影

Angular 建立元件、更新輸入、檢查畫面和移除元件時，會觸發生命週期 hook。初學時先掌握：

| Hook | 何時使用 |
|---|---|
| `constructor` | 建立類別、注入依賴；不要在這裡假設範本已完成初始化。 |
| `ngOnChanges` | `@Input` 輸入值改變時處理更新。 |
| `ngOnInit` | 元件初始化一次後執行初始化工作。 |
| `ngDoCheck` | 自訂變更檢查；執行頻繁，避免放重工作。 |
| `ngAfterContentInit` | 投影內容初始化完成後執行。 |
| `ngAfterContentChecked` | 投影內容檢查後執行，可能很頻繁。 |
| `ngAfterViewInit` | 元件自己的 view 初始化完成後執行。 |
| `ngAfterViewChecked` | 元件 view 檢查後執行，可能很頻繁。 |
| `ngOnDestroy` | 元件即將銷毀時清理訂閱、計時器或事件監聽器。 |

`mod06/lab04` 和 `life-cycle.component.ts` 示範輸入變更與 hook 呼叫順序。注意：目前範例最後的方法名稱是 `ngDoDestroy()`；Angular 正確的銷毀 hook 名稱是 **`ngOnDestroy()`**，前者不會被 Angular 當成生命週期 hook 自動呼叫。

### 生命週期流程圖

元件第一次建立時會先走「初始化」路徑；之後每次 Angular 執行變更偵測時走「更新」路徑；元件被移除時才走銷毀路徑。初始化期間第一個 `ngOnChanges`（若有輸入）會先於 `ngOnInit`。

```mermaid
flowchart TD
    A[建立元件] --> B[constructor]
    B --> C{輸入值有設定或改變?}
    C -- 是 --> D[ngOnChanges]
    C -- 否 --> E[ngOnInit]
    D --> E
    E --> F[ngDoCheck]
    F --> G[ngAfterContentInit]
    G --> H[ngAfterContentChecked]
    H --> I[ngAfterViewInit]
    I --> J[ngAfterViewChecked]
    J --> K[Angular 將範本更新到 DOM]
    K --> L{下一次變更偵測?}
    L -- 是 --> M{輸入值改變?}
    M -- 是 --> N[ngOnChanges]
    M -- 否 --> O[ngDoCheck]
    N --> O
    O --> P[ngAfterContentChecked]
    P --> Q[ngAfterViewChecked]
    Q --> K
    L -- 元件要移除 --> R[ngOnDestroy]
```

`ngDoCheck`、`ngAfterContentChecked` 和 `ngAfterViewChecked` 可能在多次變更偵測中反覆執行，不要在裡面做昂貴工作或反覆改動狀態。`ngAfterContentInit` 和 `ngAfterViewInit` 在元件的一次初始化階段各執行一次。需要在 DOM render 後執行操作時，較新的 Angular 版本也提供 `afterNextRender` / `afterEveryRender`；它們是 render callback，不是上述元件 hook。

### Zone.js 與 Zoneless 模式

本 workspace 的 `package.json` 有 `zone.js`，各 app 的 build 設定也載入 `zone.js`；`mod10/app.config.ts` 另外以 `provideZoneChangeDetection({ eventCoalescing: true })` 設定 Zone-based change detection。

**Zone.js 模式（本 workspace 的模式）**：Zone.js 追蹤常見非同步工作，例如 DOM 事件、計時器和 Promise callback。工作完成後，Angular 得知可能有資料變更，便執行 change detection，檢查範本並更新 DOM。這就是為何一般事件處理器中修改普通欄位也能更新畫面。

```text
使用者事件 / Timer / Promise
             ↓
       Zone.js 得知工作完成
             ↓
   Angular 執行 change detection
             ↓
      範本檢查並更新 DOM
```

**Zoneless 模式**不依賴 Zone.js 來推測非同步工作何時完成。Angular 改由明確通知來安排更新，例如 Signal 更新、Angular 範本事件、`AsyncPipe` 或 `ChangeDetectorRef.markForCheck()`。所以在外部 callback 中只改普通欄位時，不能假設 Angular 一定會知道要更新；可改用 Signal，或使用 Angular 提供的通知方式。Angular v18 曾提供實驗性 zoneless API；v20 起 `provideZonelessChangeDetection()` 為穩定選項。升級或切換前應查看當前 Angular 版本文件與套件相容性，不能只刪除 `zone.js` 就當作完成遷移。

### Signal 的更新週期

Signal 更新不是元件生命週期 hook 的另一種名稱；它是狀態變更和通知 Angular 的機制：

```mermaid
flowchart LR
    A[signal.set / update] --> B[Signal 相依關係失效]
    B --> C[computed 標記為需重新計算]
    B --> D[讀取 Signal 的範本被標記需更新]
    C --> E[Angular 排程更新]
    D --> E
    E --> F[change detection / render]
    F --> G[範本讀取最新值並更新 DOM]
    B -. 相依 Signal 改變時執行 .-> H[effect 執行副作用]
```

以 `mod06/home` 為例，`price.set(...)` 或 `qty.update(...)` 會讓依賴它們的 `total = computed(...)` 失效，也會通知讀取 Signal 的範本更新。`computed` 是衍生狀態；`effect` 用於記錄、同步外部狀態等副作用，不應用來取代 `computed` 或一般範本綁定。Signal 不會讓 `ngOnInit` 重新執行；元件生命週期和資料的響應式更新是不同層次。

更多細節可參考官方 [元件生命週期](https://angular.dev/guide/components/lifecycle)、[Signals](https://angular.dev/guide/signals) 和 [Zoneless](https://angular.dev/guide/zoneless) 文件。

### Content projection 和查詢

`mod06/lab03` 將父元件提供的 HTML 放進子元件的 `<ng-content>`：

```html
<app-demo-content1>
  <p>一般投影內容</p>
  <p tips>可用 selector 選取的內容</p>
</app-demo-content1>
```

子元件可用 `<ng-content select="[tips]">` 選擇特定內容。`@ContentChild` 查詢父層投影進來的內容；`@ViewChild` 查詢子元件自身範本中的元素或元件。`ElementRef` 可直接操作 DOM，但一般畫面更新優先使用 Angular binding，直接改 DOM 應謹慎。

## 9. Pipe 與 Directive

### 自訂 Pipe

Pipe 實作 `PipeTransform`，在範本用 `| pipeName`：

```html
{{ phone | maskPhone:'front' }}
{{ money | usd2ntd | currency }}
```

`mod06/lab07` 使用內建 `date`、`number`、`currency`、`uppercase` 等 Pipe，以及自訂 `MaskPhonePipe` 和 `Usd2ntdPipe`。Standalone 元件需在 `imports` 匯入要使用的 Pipe。

### 自訂 Directive

`mod06` 有兩類 Directive 範例：

- `InTheBoxDirective` 用 `@Input` 設定框線，透過 `@HostListener` 回應滑鼠進入/離開。
- `mod08` 的 Validator Directive 把自訂驗證接到 Angular 表單。

Directive 適合把可重用的元素行為或驗證邏輯封裝起來。簡單的條件顯示和互動通常先用範本語法，避免不必要地直接操作 DOM。

## 10. mod11 會議室 CRUD 綜合實作

`mod11` 是本 workspace 的綜合練習，將 Service、DI、HttpClient、範本驅動表單和 Signal 組合成「會議室基本資料設定」頁面。首頁同時放置清單和編輯表單，資料透過共用的 `MeetingRoomService` 傳遞。

| 檔案 | 負責內容 |
|---|---|
| [`meeting-room.ts`](../projects/mod11/src/app/shared/meeting-room.ts) | 定義會議室資料：`id`、`name`、`size`，以及可選的 `projector`、`tv`。 |
| [`meeting-room.service.ts`](../projects/mod11/src/app/shared/meeting-room.service.ts) | 集中保存表單資料和清單，呼叫 CRUD API，並計算清單統計。 |
| [`meeting-room-list.component.ts`](../projects/mod11/src/app/meeting-room-list/meeting-room-list.component.ts) | 載入清單、選取項目、開始新增與刪除。 |
| [`meeting-room-list.component.html`](../projects/mod11/src/app/meeting-room-list/meeting-room-list.component.html) | 使用 `@for` 顯示清單、統計筆數和總座位數。 |
| [`meeting-room-detail.component.ts`](../projects/mod11/src/app/meeting-room-detail/meeting-room-detail.component.ts) | 處理表單初始化、送出新增/更新，以及成功後重新載入清單。 |
| [`meeting-room-detail.component.html`](../projects/mod11/src/app/meeting-room-detail/meeting-room-detail.component.html) | 以 `FormsModule`、`ngModel`、`required` 和表單狀態建立編輯表單。 |

### CRUD 資料流

1. 清單元件建立時呼叫 `getList()`，以 `GET /MeetingRooms` 載入資料。
2. 點選清單資料時呼叫 `getByID(id)`，以 `GET /MeetingRooms/{id}` 取得資料並填入共用的 `formData`。
3. 新增按鈕建立空白 `MeetingRoom`，其 `id` 為 `0`；送出時依 `id` 判斷呼叫 `POST /MeetingRooms` 或 `PUT /MeetingRooms/{id}`。
4. 刪除資料前先詢問使用者，再呼叫 `DELETE /MeetingRooms/{id}`；成功後顯示通知並重新載入清單。

Service 的 `list` 是 `signal<MeetingRoom[]>([])`，`recordCount` 和 `totalSize` 則是 `computed()`，分別衍生資料筆數和總座位數。清單載入成功時呼叫 `list.set(resp)`，畫面和統計就會依 Signal 的相依關係更新。

`mod11/app.config.ts` 除了 `provideHttpClient()`，也設定 `provideToastr()` 和 `provideAnimations()`；新增的 `ngx-toastr` 用於成功通知。路由只有首頁和關於頁，表單與清單是首頁中的子元件，不是各自的路由頁面。

## 11. 常見問題與練習建議

### 常見問題

1. **畫面找不到元件/管線**：檢查該 Standalone 元件的 `imports` 是否包含它。
2. **`ngModel` 不作用**：確認匯入 `FormsModule`；表單中的控制項有 `name`。
3. **點擊後沒資料**：若是 HttpClient，確認 Service 已注入、Observable 有 `subscribe()`、API server 有啟動。
4. **API 有 CORS 錯誤**：這是瀏覽器與 API server 的跨來源設定問題，需在 API server 允許前端 origin。
5. **路由頁面空白**：確認 URL 路徑在 `app.routes.ts` 有設定，根元件版面包含 `<router-outlet>`，且已透過 `provideRouter(routes)` 註冊。
6. **欄位錯誤訊息不顯示**：檢查欄位是否取得 `#field="ngModel"`，以及範本讀取的錯誤鍵是否和 Validator 回傳的鍵相同。
7. **切換 app 的方式**：先停止目前的 `ng serve`，再以 `npx ng serve <project-name>` 啟動另一個專案。

### 推薦練習

1. 在 `mod02c` 增加一條路由，新增頁面元件並從導覽列進入。
2. 在 `mod07` 新增一個 tag 欄位，讓父子元件可以新增、刪除並同步資料。
3. 在 `mod08` 的課程表單增加一個必填欄位，並自行設計錯誤提示。
4. 在 `mod10/part2` 加上載入中的狀態和更清楚的錯誤訊息。
5. 為 API 呼叫的資料建立 interface，並確認欄位與伺服器回傳 JSON 一致。
6. 在 `mod11` 加上搜尋或篩選會議室的功能，並觀察清單更新後 `computed` 統計如何同步。

## 專案檔案導覽

- Angular workspace 與 scripts：[`angular.json`](../angular.json)、[`package.json`](../package.json)
- 最初的 Standalone app：[`mod02a`](../projects/mod02a/src/app)
- 傳統 NgModule app：[`mod02b`](../projects/mod02b/src/app)
- 樣式、路由與控制流程：[`mod02c`](../projects/mod02c/src/app)
- 事件與 `ngModel`：[`mod05`](../projects/mod05/src/app)
- Lifecycle、投影、Directive、Pipe、Signal：[`mod06`](../projects/mod06/src/app)
- 元件互動：[`mod07`](../projects/mod07/src/app)
- 範本驅動表單：[`mod08`](../projects/mod08/src/app)
- DI、Service 與 HttpClient：[`mod10`](../projects/mod10/src/app)
- 會議室 CRUD、Signal 統計與 Toastr 通知：[`mod11`](../projects/mod11/src/app)
