import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Clipboard } from "lucide-react";

export default function AreaTabs() {
  return (
    <Tabs defaultValue="typical" className="w-full">
      <TabsList className="bg-gray-50 p-1 rounded-md w-full justify-start">
        <TabsTrigger
          value="typical"
          className="flex items-center gap-2 data-[state=active]:bg-black data-[state=active]:text-white rounded-md px-4 py-4"
        >
          <Clipboard className="w-4 h-4" />
          Typical Area
        </TabsTrigger>

        <TabsTrigger
          value="withQty"
          className="flex items-center gap-2 data-[state=active]:bg-black data-[state=active]:text-white rounded-md px-4 py-4"
        >
          <Clipboard className="w-4 h-4" />
          Other Areas with Quantity
        </TabsTrigger>

        <TabsTrigger
          value="withoutQty"
          className="flex items-center gap-2 data-[state=active]:bg-black data-[state=active]:text-white rounded-md px-4 py-4"
        >
          <Clipboard className="w-4 h-4" />
          Other Areas without Quantity
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
