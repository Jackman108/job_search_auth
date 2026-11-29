/** Must match client `features/legal` draft versions until lawyer signs off. */
export const LEGAL_DOC_VERSION = '0.1-draft';

export const CONSENT_TYPES = {
    privacy: 'privacy',
    terms: 'terms',
    pdn: 'pdn',
    hh: 'hh',
} as const;

export type ConsentType = (typeof CONSENT_TYPES)[keyof typeof CONSENT_TYPES];
