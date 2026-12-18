interface Window {
  __tinkuGlobalBound?: boolean;
  tinku?: {
    toast(message: string): void;
    copy(value: string, label?: string): Promise<void>;
    openDialog(html: string): void;
  };
}
