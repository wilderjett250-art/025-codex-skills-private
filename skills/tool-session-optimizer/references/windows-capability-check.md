# Verify a Windows capability after a client update

Use after an observed regression, a client update, or a request to confirm that a component works. Separate the affected surfaces and report evidence for each one.

| Surface | Minimal check | What the result establishes |
| --- | --- | --- |
| Shell and sandbox | Run a harmless command through the actual task shell and check its working directory and exit result. If the fault involves writes, use a disposable path in the authorized workspace and check the resulting file. | Shell access and the tested workspace operation. |
| Browser | Inspect the requested browser and profile, then read a page and use a safe test page or field for click and input if requested. Re-read the resulting page state. | Read, click, and input for that browser session, separately. |
| Native desktop | Enumerate the requested app and inspect its controls. If interaction is requested, use the least disruptive authorized action and verify the resulting state. | Native app discovery or control, depending on what actually ran. |
| Target service | Replay the specific action in the correct account and folder. | The operation completed on that service. |

Prefer the current official browser or desktop surface and respect the specified browser. If a primary tool seems broken, verify availability and session identity before choosing a compatible route. Each check can fail independently. A passed shell check cannot establish desktop control, and opening an app does not prove input worked. Diagnose the failing component before considering relaunch or restart. Preserve active work and existing user permissions.
