# Graph Report - /Users/mikhail/portfolio-website  (2026-12-22)

## Corpus Check
- 1 files · ~248,388 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 12 nodes · 22 edges · 3 communities detected
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]

## God Nodes (most connected - your core abstractions)
1. `apply()` - 5 edges
2. `translateValue()` - 4 edges
3. `applyText()` - 4 edges
4. `applyAttrs()` - 4 edges
5. `norm()` - 3 edges
6. `applyAttr()` - 3 edges
7. `setLang()` - 3 edges
8. `saveLang()` - 2 edges
9. `remember()` - 2 edges
10. `syncButtons()` - 2 edges

## Surprising Connections (you probably didn't know these)
- `translateValue()` --calls--> `norm()`  [EXTRACTED]
  /Users/mikhail/portfolio-website/i18n.js → /Users/mikhail/portfolio-website/i18n.js  _Bridges community 2 → community 1_
- `apply()` --calls--> `applyText()`  [EXTRACTED]
  /Users/mikhail/portfolio-website/i18n.js → /Users/mikhail/portfolio-website/i18n.js  _Bridges community 2 → community 0_
- `apply()` --calls--> `applyAttrs()`  [EXTRACTED]
  /Users/mikhail/portfolio-website/i18n.js → /Users/mikhail/portfolio-website/i18n.js  _Bridges community 1 → community 0_

## Communities

### Community 0 - "Community 0"
Cohesion: 0.53
Nodes (4): apply(), saveLang(), setLang(), syncButtons()

### Community 1 - "Community 1"
Cohesion: 1.0
Nodes (3): applyAttr(), applyAttrs(), translateValue()

### Community 2 - "Community 2"
Cohesion: 0.67
Nodes (3): applyText(), norm(), remember()

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `apply()` connect `Community 0` to `Community 1`, `Community 2`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Why does `applyText()` connect `Community 2` to `Community 0`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Why does `translateValue()` connect `Community 1` to `Community 0`, `Community 2`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._