import { Cheerio } from 'cheerio';
import type { AnyNode } from 'domhandler';
import { BaseDomPlugin } from '../DomPlugin';

export class FixFontColor extends BaseDomPlugin {

    async process($el: Cheerio<AnyNode>) {
        if($el.css('color')) {
            $el.attr('color', $el.css('color'));
        }
    }

};