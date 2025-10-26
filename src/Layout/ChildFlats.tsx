import { useContext, useState } from "react";
import { motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import ChildAreas from "./ChildAreas";
import type { ChildFlatsProps } from "@/Interface/componentInterface";
import { AppContext } from "@/Context";
import { Checkbox } from "@/components/ui/checkbox";
import type { Flat } from "@/Interface/layoutInterface";
import DropDown from "@/Animation/DropDown";

export default function ChildFlats({ flats }: ChildFlatsProps) {
  const { update, layout, setLayout, originalData } = useContext(AppContext);
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const checkedFn = (f: Flat) => {
    const temp = originalData
      .flatMap((floor) => floor.flats)
      .find((flat) => flat.id === f.id);

    return temp
      ? temp.areas.every((area) =>
          area.lineItems.every((item) => item.completed)
        )
      : false;
  };

  const checkAllChilds = (id: string) => {
    const arr = [...layout];
    const updatedLayout = arr.map((floor) => ({
      ...floor,
      flats: floor.flats.map((flat) =>
        flat.id === id
          ? {
              ...flat,
              areas: flat.areas.map((area) => ({
                ...area,
                lineItems: area.lineItems.map((li) => ({
                  ...li,
                  completed: !li.completed,
                })),
              })),
            }
          : flat
      ),
    }));

    setLayout(updatedLayout);
  };

  const checkedDuringEdit = (f: Flat) => {
    return f
      ? f.areas.every((area) => area.lineItems.every((item) => item.completed))
      : false;
  };
  return (
    <div className="mx-3">
      {flats.map((flat) => (
        <Card key={flat.id} className="rounded-md py-2 my-3 bg-gray-50">
          <CardContent
            onClick={() => toggleExpand(flat.id)}
            className="flex justify-between items-center cursor-pointer py-2 px-4"
          >
            <div className="flex items-center gap-2">
              {update && !checkedFn(flat) ? (
                <Checkbox
                  id="my-checkbox"
                  checked={checkedDuringEdit(flat)}
                  onCheckedChange={() => checkAllChilds(flat.id)}
                  onClick={(e) => e.stopPropagation()}
                />
              ) : (
                checkedFn(flat) && (
                  <Check className="text-emerald-600 w-4 h-4" />
                )
              )}
              <span>{flat.name}</span>
              <span className="text-sm text-gray-500">{flat.code}</span>
            </div>
            <motion.div
              animate={{ rotate: expandedIds.includes(flat.id) ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="w-5 h-5 text-gray-600" />
            </motion.div>
          </CardContent>
          <DropDown isOpen={expandedIds.includes(flat.id)}>
            <ChildAreas areas={flat.areas} />
          </DropDown>
        </Card>
      ))}
    </div>
  );
}
