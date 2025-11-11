export enum TokenType {
    Keyword = 'keyword',
    Identifier = 'identifier',
    Number = 'number',
    Operator = 'operator',
    String = 'string',
    Comment = 'comment',
    Punctuation = 'punctuation'
  }
  
  export interface Token {
    type: TokenType;
    value: string;
    line: number;
    column: number;
  }
  
  export class WeeWooLexer {
    private static keywords = new Set([
      'wee', 'woo', 'weewoo', 'woowee', 'woowoo', 'weewoowee', 'weewee'
    ]);
  
    static tokenize(source: string): Token[] {
      const tokens: Token[] = [];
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