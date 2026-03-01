/**
 * Web Spinner 事件型別定義
 */

/**
 * Spinner 事件詳細資訊介面
 */
export interface ISpinnerEventDetail {
  element: HTMLElement;
}

/**
 * Spinner 自訂事件型別
 */
export type TSpinnerEventType = 'web-spinner:show' | 'web-spinner:hide' | 'web-spinner:kill';

/**
 * Spinner 自訂事件介面
 */
export interface ISpinnerCustomEvent extends CustomEvent<ISpinnerEventDetail> {
  detail: ISpinnerEventDetail;
}
