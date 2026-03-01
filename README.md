# web-spinner

一個可自訂的 Web Component loading spinner 元件。

## 安裝

### 套件管理

```bash
# 使用 npm
npm install @umon752/web-spinner

# 使用 pnpm
pnpm add @umon752/web-spinner

# 使用 yarn
yarn add @umon752/web-spinner
```

### CDN

```html
<!-- unpkg -->
<script src="https://unpkg.com/@umon752/web-spinner"></script>

<!-- jsDelivr -->
<script src="https://cdn.jsdelivr.net/npm/@umon752/web-spinner"></script>
```

## 使用方式

### TypeScript

```typescript
import '@umon752/web-spinner';
import type { ISpinnerEventDetail } from '@umon752/web-spinner';

// 建立 spinner 元素
const spinner = document.createElement('web-spinner');
document.body.appendChild(spinner);

// 顯示 spinner
spinner.show();

// 隱藏 spinner
spinner.hide();

// 監聽事件
spinner.addEventListener(
  'web-spinner:show',
  (event: CustomEvent<ISpinnerEventDetail>) => {
    console.log('Spinner shown:', event.detail.element);
  },
);

spinner.addEventListener(
  'web-spinner:hide',
  (event: CustomEvent<ISpinnerEventDetail>) => {
    console.log('Spinner hidden:', event.detail.element);
  },
);

// 移除 spinner
spinner.kill();
```

### HTML

```html
<!-- 使用 HTML 標籤 -->
<web-spinner>
  <!-- 自訂 spinner 內容 -->
  <div class="custom-spinner">Loading...</div>
</web-spinner>

<!-- 使用屬性控制顯示/隱藏 -->
<web-spinner spinner-show>
  <div class="loading-animation">⏳</div>
</web-spinner>
```

## API

### 屬性 (Attributes)

#### `spinner-show`

控制 spinner 的顯示與隱藏。

```html
<!-- 顯示 -->
<web-spinner spinner-show></web-spinner>

<!-- 隱藏 -->
<web-spinner></web-spinner>
```

### 方法 (Methods)

#### `show(): void`

顯示 spinner。

```typescript
spinner.show();
```

#### `hide(): void`

隱藏 spinner。

```typescript
spinner.hide();
```

#### `kill(): void`

隱藏並移除 spinner 元素。

```typescript
spinner.kill();
```

### 事件 (Events)

#### `web-spinner:show`

當 spinner 顯示時觸發。

```typescript
spinner.addEventListener(
  'web-spinner:show',
  (event: CustomEvent<ISpinnerEventDetail>) => {
    console.log('Spinner shown', event.detail.element);
  },
);
```

#### `web-spinner:hide`

當 spinner 隱藏時觸發。

```typescript
spinner.addEventListener(
  'web-spinner:hide',
  (event: CustomEvent<ISpinnerEventDetail>) => {
    console.log('Spinner hidden', event.detail.element);
  },
);
```

#### `web-spinner:kill`

當 spinner 被移除時觸發。

```typescript
spinner.addEventListener(
  'web-spinner:kill',
  (event: CustomEvent<ISpinnerEventDetail>) => {
    console.log('Spinner killed', event.detail.element);
  },
);
```

### CSS 自訂變數

```css
web-spinner {
  --spinner-z-index: 9999; /* z-index 層級 */
  --spinner-transition: 300ms ease; /* 過渡動畫時間 */
}
```

## TypeScript 支援

此套件完全使用 TypeScript 編寫，提供完整的型別定義。

```typescript
import type {
  ISpinnerEventDetail,
  ISpinnerCustomEvent,
  TSpinnerEventType,
} from '@umon752/web-spinner';
```

### 型別定義

#### `ISpinnerEventDetail`

事件詳細資訊介面。

```typescript
interface ISpinnerEventDetail {
  element: HTMLElement;
}
```

#### `TSpinnerEventType`

Spinner 事件類型。

```typescript
type TSpinnerEventType =
  | 'web-spinner:show'
  | 'web-spinner:hide'
  | 'web-spinner:kill';
```

## 瀏覽器支援

- Chrome 53+
- Firefox 63+
- Safari 10.1+
- Edge 79+

需要支援以下 Web 標準：

- Custom Elements
- Shadow DOM
- Constructable Stylesheets

## License

MIT
