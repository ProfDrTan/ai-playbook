# Standing instructions for this repo

## Mandarin material → Mandarin page (always)
When Prof gives Mandarin material (words, phrases, photos of menus, signs or screenshots), add it to `mandarin.html` without being asked:
1. Add entries to the `ZD` array as `["Group","中文","pinyin","English"]`. Use a group name that says where it came from (e.g. `Menu · 福华园 breakfast`). Put new entries at the end of the latest day block, before its closing `]]},` and before the next `{d:"…"` block.
2. Include pinyin for every Chinese item.
3. Check the inline script still parses (extract the `<script>` block and run `node --check` on it).
4. Commit to `main` with the attribution lines, then push. GitHub Pages serves it at https://profdrtan.github.io/ai-playbook/mandarin.html.
5. Reply with one line saying what was added and the link.

The separate `ProfDrTan/mandarin` repo is not part of this workflow.
