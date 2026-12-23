// Cheerio and css-select expect the node type guards removed in domutils 4.
export * from "domutils-patched";
export { isTag, isCDATA, isText, isComment, isDocument, hasChildren } from "domhandler";
