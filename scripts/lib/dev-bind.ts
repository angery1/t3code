/** Return a numeric address so listener setup never resolves a hostname. */
export function devLoopbackAddress(host: string | boolean | undefined): string | undefined {
  if (host === undefined || host === false) return "127.0.0.1";
  if (typeof host !== "string") return undefined;
  switch (host.trim().toLowerCase()) {
    case "localhost":
    case "127.0.0.1":
      return "127.0.0.1";
    case "::1":
    case "[::1]":
      return "::1";
    default:
      return undefined;
  }
}
