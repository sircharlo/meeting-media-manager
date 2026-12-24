// Stands in for pdf-parse in the demos (see vite.config.mts): the app reads
// PDFs' pages with it, the demos have no PDF, and it's the biggest part of
// the app's download. The app sets its worker as it loads; anything else
// fails, as a PDF that can't be read does in the app.
export class PDFParse {
  static setWorker(): string {
    return '';
  }

  getInfo(): Promise<never> {
    return Promise.reject(new Error('No PDFs in the docs demos'));
  }
}
