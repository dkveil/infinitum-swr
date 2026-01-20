import VirtualListScratchRaw from "@/components/virtual-list-scratch-raw";
import VirtualListScratchSWR from "@/components/virtual-list-scratch-swr";
import VirtualListTanstack from "@/components/virtual-list-tanstack";

export default function Home() {
  return (
    <section className="space-y-4">
      <div>
        <h2>Virtual List SWR</h2>
        <VirtualListScratchSWR />
      </div>
      <div>
        <h2>Virtual List Raw</h2>
        <VirtualListScratchRaw />
      </div>
      <div>
        <h2>Virtual List Tanstack</h2>
        <VirtualListTanstack />
      </div>
    </section>
  );
}
