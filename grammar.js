/**
 * @file JSON Lines grammar for tree-sitter
 * @author Aidan De Angelis
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

const json = require("tree-sitter-json/grammar");

module.exports = grammar(json, {
  name: "jsonl",


  rules: {
    // New root rule that handles multiple lines
    document: $ => repeat(seq(
      field('line', $._value),
      /\n/
    )),
  }
});
