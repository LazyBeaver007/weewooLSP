"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const node_1 = require("vscode-languageserver/node");
const vscode_languageserver_textdocument_1 = require("vscode-languageserver-textdocument");
const connection = (0, node_1.createConnection)(process.stdin, process.stdout);
const documents = new node_1.TextDocuments(vscode_languageserver_textdocument_1.TextDocument);
const WEEWOO_SYMBOLS = [
    {
        name: 'wee',
        type: 'keyword',
        description: 'Variable declaration keyword',
        usage: 'wee <variable_name> = <expression>',
        examples: [
            'wee x = 5',
            'wee name = "Hello"',
            'wee result = calculate(10, 20)'
        ],
        documentation: `# wee - Variable Declaration
  
  The \`wee\` keyword is used to declare and initialize variables in WeeWoo.
  
  ## Syntax
  \`\`\`weewoo
  wee variable_name = expression
  \`\`\`
  
  ## Examples
  \`\`\`weewoo
  wee count = 0
  wee temperature = 98.6
  wee message = "Hello, World!"
  wee total = price * quantity
  \`\`\`
  
  ## Notes
  - Variables must be initialized when declared
  - Variable names can contain letters, numbers, and underscores
  - Variable names cannot start with numbers`
    },
    {
        name: 'woo',
        type: 'keyword',
        description: 'Print output to console',
        usage: 'woo <expression>',
        examples: [
            'woo 42',
            'woo "Hello World"',
            'woo x + y',
            'woo calculate(5, 3)'
        ],
        documentation: `# woo - Print Statement
  
  The \`woo\` keyword prints values to the standard output.
  
  ## Syntax
  \`\`\`weewoo
  woo expression
  \`\`\`
  
  ## Examples
  \`\`\`weewoo
  woo 42                    # Prints: WeeWoo Output: 42
  woo "Hello"               # Prints: WeeWoo Output: Hello
  woo 2 + 3 * 4             # Prints: WeeWoo Output: 14
  woo fibonacci(10)         # Prints the result of function call
  \`\`\`
  
  ## Behavior
  - Prints "WeeWoo Output: " followed by the expression value
  - The printed value is also returned from the expression`
    },
    {
        name: 'weewoo',
        type: 'keyword',
        description: 'Conditional if statement',
        usage: 'weewoo (condition) { ... }',
        examples: [
            'weewoo (x > 10) { woo "Large" }',
            'weewoo (temperature < 0) { woo "Freezing" }',
            'weewoo (is_valid) { return true }'
        ],
        documentation: `# weewoo - If Statement
  
  The \`weewoo\` keyword executes a block of code if a condition is true.
  
  ## Syntax
  \`\`\`weewoo
  weewoo (condition) {
      // code to execute if condition is true
  }
  \`\`\`
  
  ## Examples
  \`\`\`weewoo
  weewoo (score >= 90) {
      grade = "A"
      woo "Excellent!"
  }
  
  weewoo (temperature > 100) {
      woo "Fever detected"
      emergency = true
  }
  
  weewoo (x != 0 && y != 0) {
      result = x / y
  }
  \`\`\`
  
  ## Notes
  - Condition must be in parentheses
  - Code block must be in curly braces
  - Returns the value of the last expression in the block`
    },
    {
        name: 'woowee',
        type: 'keyword',
        description: 'Else clause for if statements',
        usage: 'woowee { ... }',
        examples: [
            'weewoo (x > 10) { woo "Large" } woowee { woo "Small" }',
            'weewoo (is_raining) { take_umbrella() } woowee { wear_sunglasses() }'
        ],
        documentation: `# woowee - Else Statement
  
  The \`woowee\` keyword provides an alternative code block to execute when the \`weewoo\` condition is false.
  
  ## Syntax
  \`\`\`weewoo
  weewoo (condition) {
      // if block
  } woowee {
      // else block
  }
  \`\`\`
  
  ## Examples
  \`\`\`weewoo
  weewoo (age >= 18) {
      woo "Adult"
  } woowee {
      woo "Minor"
  }
  
  weewoo (number % 2 == 0) {
      woo "Even"
  } woowee {
      woo "Odd"
  }
  
  weewoo (is_weekend) {
      relax()
  } woowee {
      work()
  }
  \`\`\`
  
  ## Chaining
  You can chain multiple conditions:
  \`\`\`weewoo
  weewoo (score >= 90) {
      grade = "A"
  } woowee weewoo (score >= 80) {
      grade = "B"
  } woowee weewoo (score >= 70) {
      grade = "C"
  } woowee {
      grade = "F"
  }
  \`\`\``
    },
    {
        name: 'woowoo',
        type: 'keyword',
        description: 'Function definition',
        usage: 'woowoo function_name(parameters) { ... }',
        examples: [
            'woowoo main() { woo "Hello" }',
            'woowoo add(a, b) { weewoowee a + b }',
            'woowoo factorial(n) { weewoo (n <= 1) { weewoowee 1 } woowee { weewoowee n * factorial(n-1) } }'
        ],
        documentation: `# woowoo - Function Definition
  
  The \`woowoo\` keyword defines a new function with optional parameters.
  
  ## Syntax
  \`\`\`weewoo
  woowoo function_name(parameter1, parameter2, ...) {
      // function body
      weewoowee value  // optional return
  }
  \`\`\`
  
  ## Examples
  \`\`\`weewoo
  # Simple function without parameters
  woowoo greet() {
      woo "Hello, World!"
  }
  
  # Function with parameters and return value
  woowoo multiply(x, y) {
      weewoowee x * y
  }
  
  # Recursive function
  woowoo fibonacci(n) {
      weewoo (n <= 1) {
          weewoowee n
      } woowee {
          weewoowee fibonacci(n-1) + fibonacci(n-2)
      }
  }
  
  # Main function (entry point)
  woowoo main() {
      result = multiply(5, 10)
      woo result
      weewoowee 0
  }
  \`\`\`
  
  ## Notes
  - Functions can take zero or more parameters
  - Use \`weewoowee\` to return a value (optional)
  - All programs should have a \`main()\` function as entry point
  - Functions can be recursive`
    },
    {
        name: 'weewoowee',
        type: 'keyword',
        description: 'Return statement from functions',
        usage: 'weewoowee expression',
        examples: [
            'weewoowee 42',
            'weewoowee x + y',
            'weewoowee calculate_result(input)'
        ],
        documentation: `# weewoowee - Return Statement
  
  The \`weewoowee\` keyword returns a value from a function and exits the function execution.
  
  ## Syntax
  \`\`\`weewoo
  weewoowee expression
  \`\`\`
  
  ## Examples
  \`\`\`weewoo
  woowoo square(x) {
      weewoowee x * x
  }
  
  woowoo max(a, b) {
      weewoo (a > b) {
          weewoowee a
      } woowee {
          weewoowee b
      }
  }
  
  woowoo is_even(n) {
      weewoowee (n % 2 == 0)
  }
  
  woowoo early_return(x) {
      weewoo (x < 0) {
          weewoowee "Negative"  # Function exits here
      }
      weewoowee "Positive"      # Only reached if x >= 0
  }
  \`\`\`
  
  ## Behavior
  - Immediately exits the function
  - Returns the specified value to the caller
  - If no \`weewoowee\` is specified, function returns 0.0 by default
  - Can be used anywhere in the function body`
    },
    {
        name: 'weewee',
        type: 'keyword',
        description: 'While loop for repeated execution',
        usage: 'weewee (condition) { ... }',
        examples: [
            'weewee (x > 0) { woo x; x = x - 1 }',
            'weewee (true) { woo "Infinite loop!" }',
            'weewee (has_next()) { process(next_item()) }'
        ],
        documentation: `# weewee - While Loop
  
  The \`weewee\` keyword creates a loop that executes repeatedly while a condition is true.
  
  ## Syntax
  \`\`\`weewoo
  weewee (condition) {
      // code to repeat
  }
  \`\`\`
  
  ## Examples
  \`\`\`weewoo
  # Countdown from 10
  wee count = 10
  weewee (count > 0) {
      woo count
      count = count - 1
  }
  woo "Blastoff!"
  
  # Sum numbers from 1 to 100
  wee sum = 0
  wee i = 1
  weewee (i <= 100) {
      sum = sum + i
      i = i + 1
  }
  woo sum
  
  # Input validation loop
  wee input = -1
  weewee (input < 0 || input > 100) {
      woo "Enter a number between 0 and 100:"
      # (In real implementation, you'd read input here)
      input = 42  # simulated input
  }
  \`\`\`
  
  ## Important Notes
  - Make sure the loop condition eventually becomes false to avoid infinite loops
  - Use variables to control loop execution
  - Loop returns the value of the last expression in the final iteration`
    }
];
// Built-in functions
const BUILTIN_FUNCTIONS = [
    {
        name: 'main',
        type: 'builtin',
        description: 'Program entry point function',
        usage: 'woowoo main() { ... }',
        examples: [
            'woowoo main() { woo "Hello World"; weewoowee 0 }',
            'woowoo main() { wee result = calculate(); woo result; weewoowee result }'
        ],
        documentation: `# main() - Program Entry Point
  
  The \`main\` function is the starting point of every WeeWoo program.
  
  ## Syntax
  \`\`\`weewoo
  woowoo main() {
      // your program code here
      weewoowee exit_code  // optional
  }
  \`\`\`
  
  ## Examples
  \`\`\`weewoo
  # Simple main function
  woowoo main() {
      woo "Program started"
      weewoowee 0
  }
  
  # Main with calculations
  woowoo main() {
      wee a = 10
      wee b = 20
      wee sum = a + b
      woo sum
      weewoowee sum
  }
  
  # Main calling other functions
  woowoo main() {
      wee result = process_data()
      woo "Result: " + result
      weewoowee 0
  }
  \`\`\`
  
  ## Convention
  - Every WeeWoo program must have a \`main\` function
  - Return 0 for success, non-zero for error codes
  - Execution starts from the \`main\` function`
    },
    {
        name: 'print_double',
        type: 'builtin',
        description: 'Built-in function to print double values',
        usage: 'print_double(value)',
        examples: [
            'print_double(3.14)',
            'print_double(x)',
            'print_double(2 * 3.14159)'
        ],
        documentation: `# print_double() - Built-in Output Function
  
  The \`print_double\` function is the internal implementation of the \`woo\` keyword.
  
  ## Technical Details
  - This function is automatically called when you use \`woo\`
  - Takes a double-precision floating point number as argument
  - Prints to standard output with "WeeWoo Output: " prefix
  - Returns the input value (allowing chaining)
  
  ## Internal Usage
  \`\`\`weewoo
  # When you write:
  woo 42
  
  # It gets compiled to:
  print_double(42)
  \`\`\`
  
  ## Note
  You don't need to call this function directly - use the \`woo\` keyword instead.`
    }
];
connection.onInitialize((params) => {
    const result = {
        capabilities: {
            textDocumentSync: node_1.TextDocumentSyncKind.Incremental,
            completionProvider: {
                resolveProvider: true,
                triggerCharacters: ['.', '(', '=']
            },
            hoverProvider: true,
            definitionProvider: true,
            documentSymbolProvider: true
        }
    };
    console.error('WeeWoo LSP initialized ');
    return result;
});

connection.onCompletion((textDocumentPosition) => {
    const items = [];
    // Add keywords with enhanced information
    WEEWOO_SYMBOLS.forEach(symbol => {
        items.push({
            label: symbol.name,
            kind: symbol.type === 'keyword' ? node_1.CompletionItemKind.Keyword : node_1.CompletionItemKind.Function,
            detail: `WeeWoo ${symbol.type}: ${symbol.description}`,
            documentation: {
                kind: 'markdown',
                value: symbol.documentation
            },
            insertText: getInsertText(symbol.name)
        });
    });
    // Add built-in functions
    BUILTIN_FUNCTIONS.forEach(func => {
        items.push({
            label: func.name,
            kind: node_1.CompletionItemKind.Function,
            detail: `WeeWoo built-in: ${func.description}`,
            documentation: {
                kind: 'markdown',
                value: func.documentation
            }
        });
    });
    return items;
});
// Smart insert text for better UX
function getInsertText(keyword) {
    const insertTexts = {
        'wee': 'wee ${1:variable} = ${2:value}',
        'woo': 'woo ${1:expression}',
        'weewoo': 'weewoo (${1:condition}) {\n\t${2:// code}\n}',
        'woowee': 'woowee {\n\t${1:// code}\n}',
        'woowoo': 'woowoo ${1:function_name}(${2:parameters}) {\n\t${3:// code}\n}',
        'weewoowee': 'weewoowee ${1:value}',
        'weewee': 'weewee (${1:condition}) {\n\t${2:// code}\n}'
    };
    return insertTexts[keyword] || keyword;
}
// Enhanced hover with full documentation
connection.onHover((textDocumentPosition) => {
    const document = documents.get(textDocumentPosition.textDocument.uri);
    if (!document)
        return null;
    const position = textDocumentPosition.position;
    const text = document.getText();
    const lines = text.split('\n');
    const line = lines[position.line];
    const wordRange = getWordAtPosition(line, position.character);
    const word = line.substring(wordRange.start, wordRange.end);
    // Find symbol in both keywords and built-ins
    const symbol = [...WEEWOO_SYMBOLS, ...BUILTIN_FUNCTIONS].find(s => s.name === word);
    if (symbol) {
        return {
            contents: {
                kind: 'markdown',
                value: `## \`${symbol.name}\`\n\n**${symbol.description}**\n\n### Usage\n\`\`\`weewoo\n${symbol.usage}\n\`\`\`\n\n### Examples\n${symbol.examples.map(ex => `\`\`\`weewoo\n${ex}\n\`\`\``).join('\n')}\n\n${symbol.documentation}`
            }
        };
    }
    return null;
});

connection.onDefinition((params) => {
    
    return [];
});

documents.onDidChangeContent(change => {
    validateTextDocument(change.document);
});
async function validateTextDocument(textDocument) {
    const text = textDocument.getText();
    const diagnostics = [];
    const lines = text.split('\n');
    lines.forEach((line, lineNumber) => {
        // Check for common WeeWoo-specific issues
        if (line.includes('wee') && !line.includes('=') && line.trim() !== 'wee') {
            diagnostics.push({
                severity: node_1.DiagnosticSeverity.Warning,
                range: {
                    start: { line: lineNumber, character: 0 },
                    end: { line: lineNumber, character: line.length }
                },
                message: "Variable declaration 'wee' should include an assignment with '='",
                source: 'weewoo'
            });
        }
        
        if (line.includes('woowoo') && !line.includes('(')) {
            diagnostics.push({
                severity: node_1.DiagnosticSeverity.Error,
                range: {
                    start: { line: lineNumber, character: 0 },
                    end: { line: lineNumber, character: line.length }
                },
                message: "Function definition 'woowoo' requires parentheses for parameters",
                source: 'weewoo'
            });
        }
        
        if (line.includes('weewoo') && !line.includes('(')) {
            diagnostics.push({
                severity: node_1.DiagnosticSeverity.Error,
                range: {
                    start: { line: lineNumber, character: 0 },
                    end: { line: lineNumber, character: line.length }
                },
                message: "If statement 'weewoo' requires condition in parentheses",
                source: 'weewoo'
            });
        }
    });
    connection.sendDiagnostics({ uri: textDocument.uri, diagnostics });
}
function getWordAtPosition(line, position) {
    let start = position;
    let end = position;
    while (start > 0 && /[a-zA-Z_]/.test(line[start - 1]))
        start--;
    while (end < line.length && /[a-zA-Z_]/.test(line[end]))
        end++;
    return { start, end };
}
// Listen on the connection
documents.listen(connection);
connection.listen();
console.error('WeeWoo LSP server started with comprehensive documentation');
