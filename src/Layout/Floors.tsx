import { useContext, useState } from "react";
import { motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import ChildFlats from "./ChildFlats";
import type { Floor } from "@/Interface/layoutInterface";
import { Checkbox } from "@/components/ui/checkbox";
import { AppContext } from "@/Context";
import DropDown from "@/Animation/DropDown";

export default function Layout() {
  const [expandedIds, setExpandedIds] = useState<string[]>([]);
  const { update, layout, setLayout, originalData } = useContext(AppContext);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };
  const checkAllChilds = (id: string, check: boolean) => {
    const arr = [...layout];
    const updatedLayout = arr.map((floor) =>
      floor.id === id
        ? {
            ...floor,
            flats: floor.flats.map((flat) => ({
              ...flat,
              areas: flat.areas.map((area) => ({
                ...area,
                lineItems: area.lineItems.map((li) => ({
                  ...li,
                  completed: check,
                })),
              })),
            })),
          }
        : floor
    );
    setLayout(updatedLayout);
  };

  const checkedDuringEdit = (data: Floor) => {
    return data.flats.every((e) =>
      e.areas.every((e) => e.lineItems.every((e) => e.completed))
    );
  };

  const checkedFn = (data: Floor) => {
    const temp = originalData.find((e) => e.id === data.id);
    if (temp) {
      return temp.flats.every((e) =>
        e.areas.every((e) => e.lineItems.every((e) => e.completed))
      );
    }
    return false;
  };

  return (
    <div>
      {layout.map((data) => (
        <Card key={data.id} className="my-2 ml-4 rounded-md py-2">
          <CardContent
            onClick={() => toggleExpand(data.id)}
            className="flex justify-between items-center cursor-pointer py-2 px-4"
          >
            <div className="flex items-center gap-2">
              {update && !checkedFn(data) ? (
                <Checkbox
                  id="my-checkbox"
                  onCheckedChange={() =>
                    checkAllChilds(data.id, !checkedDuringEdit(data))
                  }
                  checked={checkedDuringEdit(data)}
                  onClick={(e) => e.stopPropagation()}
                />
              ) : (
                checkedFn(data) && (
                  <Check className="text-emerald-600 w-4 h-4" />
                )
              )}
              <span>{data.name}</span>
            </div>

            <motion.div
              animate={{
                rotate: expandedIds.includes(data.id) ? 180 : 0,
              }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <ChevronDown className="w-5 h-5 text-gray-600" />
            </motion.div>
          </CardContent>
          <DropDown isOpen={expandedIds.includes(data.id)}>
            <ChildFlats flats={data.flats} />
          </DropDown>
        </Card>
      ))}
    </div>
  );
}
