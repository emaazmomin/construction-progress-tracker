import { useContext, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import LineItems from "./LineItems";
import type { ChildAreasProps } from "@/Interface/componentInterface";
import { Checkbox } from "@/components/ui/checkbox";
import { AppContext } from "@/Context";
import type { Area } from "@/Interface/layoutInterface";
import DropDown from "@/Animation/DropDown";

export default function ChildAreas({ areas }: ChildAreasProps) {
  const { update, layout, setLayout, originalData } = useContext(AppContext);
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const checkedDuringEdit = (area: Area) => {
    return area.lineItems.every((e) => e.completed);
  };

  const checkedFn = (a: Area) => {
    const temp = originalData
      .flatMap((floor) => floor.flats)
      .flatMap((flat) => flat.areas)
      .find((area) => area.id === a.id);

    return temp ? temp.lineItems.every((item) => item.completed) : false;
  };

  const checkAllChilds = (id: string) => {
    const arr = [...layout];
    const updatedLayout = arr.map((floor) => ({
      ...floor,
      flats: floor.flats.map((flat) => ({
        ...flat,
        areas: flat.areas.map((area) =>
          area.id === id
            ? {
                ...area,
                lineItems: area.lineItems.map((li) => ({
                  ...li,
                  completed: !li.completed,
                })),
              }
            : area
        ),
      })),
    }));

    setLayout(updatedLayout);
  };

  return (
    <div className="mx-3">
      {areas.map((area) => (
        <Card key={area.id} className="rounded-md py-2 my-3">
          <CardContent
            onClick={() => toggleExpand(area.id)}
            className="flex justify-between items-center cursor-pointer py-2 px-4"
          >
            <div className="flex items-center gap-2">
              {update && !checkedFn(area) ? (
                <Checkbox
                  id="my-checkbox"
                  checked={checkedDuringEdit(area)}
                  onClick={(e) => e.stopPropagation()}
                  onCheckedChange={() => {
                    checkAllChilds(area.id);
                  }}
                />
              ) : (
                checkedFn(area) && (
                  <Check className="text-emerald-600 w-4 h-4" />
                )
              )}
              <span>{area.name}</span>
            </div>
            <motion.div
              animate={{ rotate: expandedIds.includes(area.id) ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="w-5 h-5 text-gray-600" />
            </motion.div>
          </CardContent>

          <DropDown isOpen={expandedIds.includes(area.id)}>
            <LineItems items={area.lineItems} />
          </DropDown>
        </Card>
      ))}
    </div>
  );
}
