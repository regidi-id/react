# @regidi-id/react

Release candidate 0.1.0-rc.4 for React 18 and 19. Configure the server first. No credentials belong in React.

```jsx
import { RegidiButton } from "@regidi-id/react"
export function Login() { return <RegidiButton /> }
```

Set lang, dir, className, style, disabled, onError and theme as needed. Use unstyled for your own design system. Use onStart with a separate authentication adapter. [Server setup](https://github.com/regidi-id/docs) · [Examples](https://github.com/regidi-id/examples).

[Candidate archive and checksums](https://github.com/regidi-id/react/releases/tag/v0.1.0-rc.4) · [Setup instructions](https://github.com/regidi-id/docs#quickstart)

## Button appearance

The updated source on `main` uses the monochrome Regidi-ID mark, an 8px corner radius and a 56px minimum height. For a light page use `theme="light"` (dark button); for a dark page use `theme="dark"` (ivory button). The default `theme="auto"` follows the browser color scheme. The default button starts login directly; it does not open a menu. The `unstyled`, `style` and `className` options remain available.

RC4 changes the button presentation and uses the same JavaScript SDK 0.1.0-rc.3. Install the reviewed RC4 archive from GitHub until the package is available on npm.
