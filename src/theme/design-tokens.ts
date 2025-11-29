import designTokensJson from '../../shika_full_artefacts/design/design-tokens.json';

export interface DesignTokens {
  color?: {
    primary?: {
      orange?: string;
      [key: string]: any;
    };
    [key: string]: any;
  };
  typography?: {
    displayXL?: {
      size?: number;
      [key: string]: any;
    };
    [key: string]: any;
  };
  spacing?: {
    [key: string]: any;
  };
  shadows?: {
    [key: string]: any;
  };
  [key: string]: any;
}

export const designTokens: DesignTokens = designTokensJson;

