import { Cheerio, CheerioAPI } from 'cheerio';
import type { AnyNode } from 'domhandler';
import { BaseDomPlugin } from '../DomPlugin';
import { decodeHtmlEntities, extractMsoCommentNodes, replaceQueryString, type SourceCodeReplacement } from '../helpers';

export type ReplaceQueryStringOptions = {
    sourceCodes: SourceCodeReplacement[]
};

const MSO_HREF_PATTERN = /((?:^|\s)href\s*=\s*)(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/gi;

/**
 * Rewrites `href` attributes inside an MSO conditional comment in a single
 * pass, decoding HTML entities (such as `&amp;`) before parsing the URL so
 * links whose raw comment text contains entities are not skipped.
 */
function replaceMsoCommentHrefs(data: string, sourceCodes: SourceCodeReplacement[]): string {
    return data.replace(
        MSO_HREF_PATTERN,
        (full, prefix: string, doubleQuoted?: string, singleQuoted?: string, unquoted?: string) => {
            const raw = doubleQuoted ?? singleQuoted ?? unquoted ?? '';
            const quote = doubleQuoted !== undefined ? '"' : singleQuoted !== undefined ? "'" : '';
            const decoded = decodeHtmlEntities(raw);
            const updated = replaceQueryString(decoded, sourceCodes);

            if(updated === decoded) {
                return full;
            }

            return `${prefix}${quote}${updated}${quote}`;
        }
    );
}

export class ReplaceQueryStrings extends BaseDomPlugin<ReplaceQueryStringOptions> {

    defaultOptions(): ReplaceQueryStringOptions {
        return {
            sourceCodes: []
        };
    }

    async process($el: Cheerio<AnyNode>) {
        const href = $el.attr('href');

        if(href) {
            $el.attr('href', replaceQueryString(href, this.options.sourceCodes));
        }

        for(const node of extractMsoCommentNodes($el)) {
            node.data = replaceMsoCommentHrefs(node.data, this.options.sourceCodes);
        }
    }

    async postprocess($: CheerioAPI) {
        for(const node of extractMsoCommentNodes($.root())) {
            node.data = replaceMsoCommentHrefs(node.data, this.options.sourceCodes);
        }

        return $;
    }

}