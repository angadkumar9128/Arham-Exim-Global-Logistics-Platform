declare module "google-translate-api-browser" {
  type TranslateOptions = {
    to: string;
    from?: string;
  };

  type TranslateResult = {
    text: string;
    from?: {
      language?: {
        iso?: string;
      };
    };
  };

  export default function translate(
    text: string,
    options: TranslateOptions
  ): Promise<TranslateResult>;
}
