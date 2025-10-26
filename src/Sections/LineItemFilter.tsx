import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AppContext } from "@/Context";
import { layoutData } from "@/Helper/data";
import { useContext, useEffect, useMemo, useState } from "react";

export default function LineItemFilter() {
  const { setLayout } = useContext(AppContext);
  const [selectedItem, setSelectedItem] = useState<string>("");

  const allLineItems = useMemo(() => {
    const names = new Set<string>();
    layoutData.forEach((floor) =>
      floor.flats.forEach((flat) =>
        flat.areas.forEach((area) =>
          area.lineItems.forEach((item) => names.add(item.name))
        )
      )
    );
    return Array.from(names);
  }, [layoutData]);

  // 🔹 Filter data based on selected item
  const filteredData = useMemo(() => {
    if (!selectedItem) return layoutData;

    return (
      layoutData
        .map((floor) => ({
          ...floor,
          flats: floor.flats
            .map((flat) => ({
              ...flat,
              areas: flat.areas
                .map((area) => ({
                  ...area,
                  lineItems: area.lineItems.filter(
                    (li) => li.name === selectedItem
                  ),
                }))
                .filter((area) => area.lineItems.length > 0),
            }))
            .filter((flat) => flat.areas.length > 0),
        }))
        .filter((floor) => floor.flats.length > 0)
    );
  }, [selectedItem]);

  useEffect(() => {
    setLayout(filteredData);
  }, [filteredData]);

  return (
    <div className="space-y-4 p-4">
      {/* Filter Section */}
      <div className="flex items-center gap-3">
        <label className="font-medium text-gray-700">Filter Line Items:</label>
        <Select
          onValueChange={(value) =>
            setSelectedItem(value === "all" ? "" : value)
          }
        >
          <SelectTrigger className="w-60">
            <SelectValue placeholder="Select an option" />
          </SelectTrigger>
          <SelectContent>
            {/* "All" Option — uses a non-empty value */}
            <SelectItem value="all">Show All</SelectItem>

            {allLineItems.map((item) => (
              <SelectItem key={item} value={item}>
                {item}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Results Section */}
      {/* {filteredData.map((floor) => (
        <Card key={floor.id} className="border rounded-lg">
          <CardHeader>
            <CardTitle>{floor.name}</CardTitle>
          </CardHeader>
          <CardContent>
            {floor.flats.map((flat) => (
              <div key={flat.id} className="ml-4 mb-4">
                <h3 className="font-semibold">
                  Flat {flat.name} <span className="text-gray-500">{flat.code}</span>
                </h3>
                {flat.areas.map(
                  (area) =>
                    area.lineItems.length > 0 && (
                      <div key={area.id} className="ml-4 mt-2">
                        <p className="font-medium text-gray-700">{area.name}</p>
                        <ul className="ml-4 list-disc">
                          {area.lineItems.map((li) => (
                            <li
                              key={li.id}
                              className={`${
                                li.completed ? "text-green-600" : "text-gray-800"
                              }`}
                            >
                              {li.name} — Qty: {li.qty}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      ))} */}
    </div>
  );
}
