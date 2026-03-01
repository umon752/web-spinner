/**
 * Web Spinner - A customizable web component for loading indicators
 * @packageDocumentation
 */

// 型別匯出 (使用 type 關鍵字)
export type { ISpinnerEventDetail, ISpinnerCustomEvent, TSpinnerEventType } from './types';

// 型別匯入
import type { ISpinnerEventDetail } from './types';

// 檢查是否已註冊
if (typeof window === 'undefined' || !window.customElements) {
  console.warn('Web Components are not supported in this environment.');
  throw new Error('Web Components are not supported in this environment.');
} else if (window.customElements.get('web-spinner')) {
  console.warn('web-spinner is already registered.');
  throw new Error('web-spinner is already registered.');
}

/**
 * Spinner Web Component 類別
 * 繼承自 HTMLElement，提供標準的 Custom Element 介面
 */
class WebSpinner extends HTMLElement {
  private static readonly OBSERVED_ATTRS = ['spinner-show'] as const;
  
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  /**
   * 定義觀察的屬性
   * 當這些屬性變更時會觸發 attributeChangedCallback
   */
  static get observedAttributes(): string[] {
    return [...WebSpinner.OBSERVED_ATTRS];
  }
  
  /**
   * 元件連接到 DOM 時的回調
   */
  connectedCallback(): void {
    this._createShadowDom();
  }

  /**
   * 屬性變更時的回調
   */
  attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null): void {
    if (name === 'spinner-show' && oldValue !== newValue) {
      this._updateShow(newValue);
    }
  }

  /**
   * 建立 shadow dom
   */
  private _createShadowDom(): void {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(`
      :host {
        --spinner-z-index: 9999;
        --spinner-transition: 300ms ease;

        opacity: 0;
        pointer-events: none;
        z-index: var(--spinner-z-index);
        transition: opacity var(--spinner-transition);
      }
      :host([spinner-show]) {
        opacity: 1;
        pointer-events: auto;
      }
    `);

    this.shadowRoot!.adoptedStyleSheets = [sheet];
    
    const slot = document.createElement('slot');
    this.shadowRoot!.appendChild(slot);
  }

  /**
   * 更新顯示隱藏狀態
   */
  private _updateShow(newValue: string | null): void {
    if (newValue !== null) {
      this.show();

      const showEvent = new CustomEvent<ISpinnerEventDetail>('web-spinner:show', {
        detail: {
          element: this,
        },
        bubbles: true,
        cancelable: true
      });
      this.dispatchEvent(showEvent);
    } else {
      this.hide();

      const hideEvent = new CustomEvent<ISpinnerEventDetail>('web-spinner:hide', {
        detail: {
          element: this,
        },
        bubbles: true,
        cancelable: true
      });
      this.dispatchEvent(hideEvent);
    }
  }

  // --- Public Methods ---
  /**
   * 顯示 spinner
   */
  public show(): void {
    this.setAttribute('spinner-show', '');
  }

  /**
   * 隱藏 spinner
   */
  public hide(): void {
    this.removeAttribute('spinner-show');
  }

  /**
   * 移除元素
   */
  public kill(): void {
    const killEvent = new CustomEvent<ISpinnerEventDetail>('web-spinner:kill', {
      detail: {
        element: this,
      },
      bubbles: true,
      cancelable: true
    });
    this.dispatchEvent(killEvent);
    this.hide();
    this.remove();
  }
}

customElements.define('web-spinner', WebSpinner);

export { WebSpinner };
export default WebSpinner;
