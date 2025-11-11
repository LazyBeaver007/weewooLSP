"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WeeWooLexer = exports.TokenType = void 0;
var TokenType;
(function (TokenType) {
    TokenType["Keyword"] = "keyword";
    TokenType["Identifier"] = "identifier";
    TokenType["Number"] = "number";
    TokenType["Operator"] = "operator";
    TokenType["String"] = "string";
    TokenType["Comment"] = "comment";
    TokenType["Punctuation"] = "punctuation";
})(TokenType || (exports.TokenType = TokenType = {}));
class WeeWooLexer {
    static tokenize(source) {
        const tokens = [];
        const lines = source.split('\n');
        lines.forEach((line, lineIndex) => {
            let column = 0;
            while (column < line.length) {
                const char = line[column];
                // Skip whitespace
                if (/\s/.test(char)) {
                    column++;
                    continue;
                }
                // Comments
                if (char === '#') {
                    tokens.push({
                        type: TokenType.Comment,
                        value: line.slice(column),
                        line: lineIndex,
                        column
                    });
                    break;
                }
                // Numbers
                if (/[0-9]/.test(char)) {
                    let number = '';
                    while (column < line.length && /[0-9.]/.test(line[column])) {
                        number += line[column];
                        column++;
                    }
                    tokens.push({
                        type: TokenType.Number,
                        value: number,
                        line: lineIndex,
                        column: column - number.length
                    });
                    continue;
                }
                // Identifiers and keywords
                if (/[a-zA-Z_]/.test(char)) {
                    let identifier = '';
                    while (column < line.length && /[a-zA-Z0-9_]/.test(line[column])) {
                        identifier += line[column];
                        column++;
                    }
                    const type = this.keywords.has(identifier)
                        ? TokenType.Keyword
                        : TokenType.Identifier;
                    tokens.push({
                        type,
                        value: identifier,
                        line: lineIndex,
                        column: column - identifier.length
                    });
                    continue;
                }
                // Operators
                if ('+-*/=<>!'.includes(char)) {
                    tokens.push({
                        type: TokenType.Operator,
                        value: char,
                        line: lineIndex,
                        column
                    });
                    column++;
                    continue;
                }
                // Punctuation
                if ('(){}[],;'.includes(char)) {
                    tokens.push({
                        type: TokenType.Punctuation,
                        value: char,
                        line: lineIndex,
                        column
                    });
                    column++;
                    continue;
                }
                // Unknown character, skip
                column++;
            }
        });
        return tokens;
    }
}
exports.WeeWooLexer = WeeWooLexer;
WeeWooLexer.keywords = new Set([
    'wee', 'woo', 'weewoo', 'woowee', 'woowoo', 'weewoowee', 'weewee'
]);
