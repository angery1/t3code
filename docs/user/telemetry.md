# Local access and diagnostics

Builds from the `privacy/local-only` branch run the T3 server on loopback. Open the desktop app or the local browser interface on the machine running the server. LAN access, Tailscale Serve, T3 Connect tunnels and agent activity publishing are disabled.

On first start, previously issued remote pairing credentials and sessions may be revoked. A Windows desktop using a WSL backend now depends on WSL localhost forwarding. The native Windows backend works independently of WSL.

Product usage events, Connect traces, mobile crash reports and external OpenTelemetry exports are disabled. Existing preferences, managed settings and environment variables cannot opt this build back into reporting. Local logs and diagnostics remain available. Provider logs may contain prompts and responses, so review their contents before sharing them with anyone.

Coding agents and services you choose to use still make the network requests needed for their work. These settings apply to T3 Code itself. Install a build made from this branch on each device where you need these settings.

To update, install a new build from this branch manually. For a background service, unpack the complete standalone CLI build into the version directory shown by `t3 service install`, then run that executable to install the service. For foreground use, start the locally built server directly.
