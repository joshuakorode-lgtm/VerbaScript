/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <main className="h-screen w-screen overflow-hidden bg-[#09090B]">
      <iframe
        src="/VerbaScript-Offline.html"
        title="VerbaScript — Offline Pro Transcriber & Live Scripture Display"
        allow="microphone; display-capture; clipboard-write; autoplay; fullscreen"
        className="block h-full w-full border-0"
      />
    </main>
  );
}
