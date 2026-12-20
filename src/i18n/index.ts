import es from './es';
import en from './en';

export type Dict = typeof es;
export const dicts = { es, en } as const;
export type Lang = keyof typeof dicts;
export { site } from './site';
