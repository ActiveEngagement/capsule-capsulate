import { Cheerio } from 'cheerio';
import type { AnyNode } from 'domhandler';

declare module 'cheerio' {
    interface Cheerio<T> {
        height(this: Cheerio<T>): string|undefined;
    }
}

export function height(this: Cheerio<AnyNode>) {
    if(this.attr('height')) {
        return this.attr('height');
    }
    
    return this.css('height') || this.css('max-height');
};