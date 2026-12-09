import { Cheerio } from 'cheerio';
import type { AnyNode } from 'domhandler';
import { BaseDomPlugin } from '../DomPlugin';

export class FixBackgroundColor extends BaseDomPlugin {

    async process($el: Cheerio<AnyNode>) {
        if($el.css('background-color')) {
            $el.attr('bgcolor', $el.css('background-color'));
        }
    }

}