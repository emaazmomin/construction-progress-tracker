import { useContext } from "react";
import { Check, Eye } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AppContext } from "@/Context";
import { Checkbox } from "@/components/ui/checkbox";

interface LineItem {
  id: string;
  name: string;
  qty: number;
  completed: boolean;
  remarks?: string;
}

interface LineItemsProps {
  items: LineItem[];
}

export default function LineItems({ items }: LineItemsProps) {
  const { update, layout, setLayout, originalData } = useContext(AppContext);

  const checkFn = (id: string) => {
    const arr = [...layout];
    // layout.map((floor) => ({
    const updatedLayout = arr.map((floor) => ({
      ...floor,
      flats: floor.flats.map((flat) => ({
        ...flat,
        areas: flat.areas.map((area) => ({
          ...area,
          lineItems: area.lineItems.map((li) =>
            li.id === id
              ? {
                  ...li,
                  completed: !li.completed, // ✅ update here
                }
              : li
          ),
        })),
      })),
    }));

    setLayout(updatedLayout);
  };

  const checkedFn = (item: LineItem) => {
    const temp = originalData
      .flatMap((floor) => floor.flats)
      .flatMap((flat) => flat.areas)
      .flatMap((area) => area.lineItems)
      .find((lineItem) => lineItem.id === item.id);

    return temp ? temp.completed : false;
  };

  return (
    <div className="bg-white border">
      <Table>
        <TableHeader className="bg-gray-50">
          <TableRow>
            {(update || items.find((item) => item.completed)) && (
              <TableHead className="w-[10%] text-left">Completed</TableHead>
            )}
            <TableHead className="w-[40%] text-left">Line Item</TableHead>
            <TableHead className="w-[15%] text-center">Planned Qty</TableHead>
            <TableHead className="w-[20%] text-center">Remarks</TableHead>
            <TableHead className="w-[15%] text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {items.map((item) => (
            <TableRow key={item.id} className="hover:bg-gray-50 transition">
              {(items.find((itm) => itm.completed) || update) && (
                <TableCell className="flex items-center justify-center gap-2">
                  {update && !checkedFn(item) ? (
                    <Checkbox
                      id="my-checkbox"
                      checked={item.completed}
                      onClick={(e) => e.stopPropagation()}
                      onCheckedChange={() => checkFn(item.id)}
                    />
                  ) : (
                    checkedFn(item) && (
                      <Check className="text-emerald-600 w-4 h-4" />
                    )
                  )}
                </TableCell>
              )}

              <TableCell className="text-left">{item.name}</TableCell>

              <TableCell className="text-center">{item.qty}</TableCell>

              <TableCell className="text-center text-gray-500">
                {item.remarks || "-"}
              </TableCell>

              <TableCell className="text-right">
                <button
                  className="p-2 rounded hover:bg-gray-100 transition"
                  aria-label="View details"
                >
                  <Eye className="w-5 h-5 text-gray-500" />
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
