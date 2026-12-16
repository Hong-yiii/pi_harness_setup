# T3 inline delivery

Keep the presentation in the parent thread. Build one self-contained HTML
document with inline CSS, no network calls or remote assets. Use fluid widths,
theme variables and a transparent outer frame. Wrap wide tables and code.
Include the evidence necessary to read it on a phone without local files.

1. Confirm both T3 tools are available. Pass the full document as `html` to
   `html_preview`. Inspect the preview, console and content height. Check the
   narrow layout at width 390. Fix clipping or errors before rendering.
2. Call `html_render` once with the same finished HTML and the preview height
   clamped to the tool's supported range. Check its result.
3. If either operation is unavailable or fails, report the failed step and
   leave delivery unverified. Never start a server, open a browser, publish
   externally or claim that creating a file delivered the artifact.

Keep research notes separate. Teach is disposable unless the user requested
a saved document. Use no persistent lesson file by default.
