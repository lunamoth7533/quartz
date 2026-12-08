// Type-only shims for TypeScript 7, which resolves packages through their
// package.json "exports" alone ("moduleResolution": "bundler" in tsconfig.json).
// Two imports in Quartz's own files no longer find their types that way. They
// are declared here, so those files stay identical to upstream. Nothing in this
// file exists at run time.

// micromorph 0.4.5 ships index.d.ts, but its "exports" names no types.
// The declarations below are that file's.
declare module "micromorph" {
  export default function micromorph(from: Node, to: Node): Promise<void>

  export interface Patch {
    type: number
    [key: string]: any
  }
  export function diff(from: Node | undefined, to: Node | undefined): undefined | Patch
  export function patch(container: Node, patch: Patch): Promise<void>
}

// quartz/processors/parse.ts imports the Root type from "remark-parse/lib",
// a path remark-parse 11 does not export. There it is mdast's Root.
declare module "remark-parse/lib" {
  export type { Root } from "mdast"
}
