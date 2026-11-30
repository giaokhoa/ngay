# D6 — Validate 73 Q11 original headings at API ingress before route mapping

**30/11/2026 — source-only, never a Q10 auspiciousness verdict.**

The existing `layDanhMucDungSuQ11` checked only aggregate counts; the downstream legacy source-link adapter separately checked 73 identities. A fabricated or reordered source row could reach other public UI consumers before the adapter ever ran.

The shared `xacNhanDanhMucQ11TuApi` now guards **both** entry points: HTTP catalog ingress and route→Q11 source links. It checks the exact 01..73 sequential Q11 IDs, source heading fields and WYG page-label shape, **38 distinct registered vertical IDs**, 35 source-only headings, exact booleans, and forbidden navigation codes.

Tested with actual 38 route identities. Deliberate corruptions of row IDs, duplicate/unknown routes, flags, page labels, empty Han heading, counts, and non-array payload all fail closed before UI. **This is an input-validation contract**, not a guarantee that any section has a complete day-rule oracle or that the text is an independently certified source revision.

No new verticals, date verdicts, or browser route paths. **D6 Gate remains blocked** pending canonical/legacy dual-run and source-oracle parity.
