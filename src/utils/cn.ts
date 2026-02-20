import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merges class names with tailwind-merge (if we were using tailwind) 
 * and clsx for conditional logic. 
 * Even without Tailwind, clsx is great for conditional classes.
 * We'll stick to simple clsx for now as we are using Vanilla CSS, 
 * but keeping the signature standard.
 */
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}
