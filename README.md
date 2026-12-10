# abuzaid-mailcraft
Coach Abuzaid Open Source Labs — Stable template generation API within the documented scope.

Escaped HTML and plain-text transactional email templates with RTL support

Renders a limited typed input into a simple email template; no delivery, tracking, arbitrary HTML or attachment support. HTTPS links only; caller must verify destination ownership, consent and recipient authorization. No guarantee of rendering parity in email clients; actual client tests are required.

Node.js 20+, no runtime dependencies. Run npm test. Review integration requirements before production use.

## License and attribution
Apache-2.0; see LICENSE and NOTICE. Brand names and logos are not licensed for implying endorsement. https://coachabuzaid.uk

## Release status

Stable HTML/text template generation API, including escaping and HTTPS CTA validation, for the documented input shape. No sending, delivery, tracking, arbitrary HTML, or guarantee of native email-client rendering. Browser rendering tested on Chrome, Edge, Firefox and WebKit; actual Gmail, Outlook and Apple Mail compatibility remains unverified.

Scope: stable public functions for the narrow documented API, not a certification of a complete application or independent security or clinical validation. Source logic unchanged from qualified alpha.3. Tested on Windows, Linux and macOS with Node 20, 22 and 24; Node 20 is a legacy compatibility test, use a currently supported runtime. Browser checks on Chrome, Edge, Firefox and WebKit; no claim of native device or email-client support.

Qualification: https://github.com/coachabuzaid-spec/abuzaid-intelligent-training-system/actions/runs/47681002368

Local source screening, artifact integrity and targeted adversarial checks passed. Future changes will follow semantic versioning for the documented API. No production guarantees. Use bounded inputs; callers own security boundaries and integration testing.

Installation from this GitHub release: npm install https://github.com/coachabuzaid-spec/abuzaid-mailcraft/releases/download/v1.0.0/abuzaid-mailcraft-1.0.0.tgz
Registry publication is separate and not yet confirmed.


## Alpha.3 changes
Rejects sparse content arrays and extends URL credential rejection, HTML escaping and RTL regression tests. Actual email-client rendering is not yet verified; 24 browser rendering cases passed.

## 1.1.0-beta.1: renderVerifiedEmail. Opt-in exact HTTPS origin allowlist for CTAs and bounded message content. Reject lookalike hosts and alternate ports. Preserves escaped HTML, plain text and RTL support. Does not verify domain ownership, redirects, recipient identity or delivery; does not send messages.
