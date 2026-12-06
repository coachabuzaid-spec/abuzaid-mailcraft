# abuzaid-mailcraft
Coach Abuzaid Open Source Labs — Experimental alpha. Not production-ready.

Escaped HTML and plain-text transactional email templates with RTL support

Renders a limited typed input into a simple email template; no delivery, tracking, arbitrary HTML or attachment support. HTTPS links only; caller must verify destination ownership, consent and recipient authorization. No guarantee of rendering parity in email clients; actual client tests are required.

Node.js 20+, no runtime dependencies. Run npm test. Review security, documentation, license and test coverage before a stable release.

## License and attribution
Apache-2.0; see LICENSE and NOTICE. Brand names and logos are not licensed for implying endorsement. https://coachabuzaid.uk

## Status
Early experimental source preview, no package registry publication. Actual email-client rendering and accessibility review remain outstanding. No guarantees are made.

## Alpha.3 changes
Rejects sparse content arrays and extends URL credential rejection, HTML escaping and RTL regression tests. Email-client rendering is not yet verified.
