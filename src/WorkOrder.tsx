import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChevronDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface Floor {
  name: string;
  done: number;
  total: number;
  status: "Pending" | "Completed";
}

export default function WorkOrder() {
  const [expanded, setExpanded] = useState<number>(-1);

  const floors: Floor[] = [
    { name: "Floor 1", done: 10, total: 19, status: "Pending" },
    { name: "Floor 2", done: 0, total: 6, status: "Pending" },
    { name: "Floor 3", done: 0, total: 2, status: "Pending" },
    { name: "Floor 4", done: 10, total: 10, status: "Completed" },
    { name: "Floor 5", done: 0, total: 4, status: "Pending" },
  ];

  const statusColor: Record<Floor["status"], string> = {
    Pending: "bg-orange-100 text-orange-700",
    Completed: "bg-emerald-100 text-emerald-700",
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">WORK-ORDER-Y-0016</h1>
        <div className="flex flex-wrap gap-2 mt-4">
          <Button variant="outline">Typical Area</Button>
          <Button variant="outline">Other Areas with Quantity</Button>
          <Button variant="outline">Other Areas without Quantity</Button>
        </div>
        <div className="mt-4">
          <Select>
            <SelectTrigger className="w-64">
              <SelectValue placeholder="Select an option" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="option1">Option 1</SelectItem>
              <SelectItem value="option2">Option 2</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Floor List */}
      <div className="space-y-3">
        {floors.map((floor, index) => (
          <Card
            key={index}
            className={cn(
              "border rounded-xl shadow-sm cursor-pointer transition",
              expanded === index && "border-emerald-400"
            )}
            onClick={() => setExpanded(expanded === index ? -1 : index)}
          >
            <CardContent className="flex justify-between items-center py-4 px-6">
              <div className="flex items-center gap-2">
                {floor.status === "Completed" && (
                  <Check className="text-emerald-600 w-4 h-4" />
                )}
                <span className="font-medium">{floor.name}</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-600">
                  [{floor.done} / {floor.total}]
                </span>
                <Badge
                  className={cn(
                    statusColor[floor.status],
                    "rounded-md px-2 py-1 text-sm"
                  )}
                >
                  {floor.status}
                </Badge>
                <ChevronDown
                  className={cn(
                    "transition-transform",
                    expanded === index ? "rotate-180" : ""
                  )}
                />
              </div>
            </CardContent>

            {expanded === index && (
              <div className="px-6 pb-4 text-sm text-gray-600">
                <p>More details for {floor.name}...</p>
                <Button className="mt-2" size="sm">
                  Update details
                </Button>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
