/**
 * @file JSON Lines grammar for tree-sitter
 * @author Aidan De Angelis
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

module.exports = grammar({
  name: "jsonl",

  rules: {
    // TODO: add the actual grammar rules
    source_file: $ => "hello"
  }
});
