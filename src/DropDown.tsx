import { motion } from "framer-motion";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, ChevronDown } from "lucide-react";
import LineItemTable from "./WorkOrder/LineItemTable";
import { layoutData } from "./Helper/data.ts";

function Child({obj}) {
  const [expanded, setExpanded] = useState(false);
  //   return <h1>Opened</h1>;
  return (
    <div>
      {obj.map((data,index)=><Card className="ml-4 border-l-4 border-gray-100">
        <CardContent
          onClick={() => setExpanded(!expanded)}
          className="flex justify-between items-center cursor-pointer py-2 px-4"
        >
          {"Testttt"}
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">
              {/* [{area.completed} / {area.total}] */}
            </span>
            <motion.div
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <ChevronDown className="w-5 h-5 text-gray-600" />
            </motion.div>
          </div>
        </CardContent>

        {expanded && <Child obj={data.areas} />}
      </Card>)}
    </div>
  );
}

export default function DropDown() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div>
      {layoutData.map((data, index) => (
        <Card key={index} className="ml-4 border-l-4 border-gray-100">
          <CardContent
            onClick={() => setExpanded(!expanded)}
            className="flex justify-between items-center cursor-pointer py-2 px-4"
          >
            <div className="flex items-center gap-2">
              {/* {area.status === "Completed" && ( */}
              <Check className="text-emerald-600 w-4 h-4" />
              {/* )} */}
              <span>{data.name}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">
                {/* [{area.completed} / {area.total}] */}
              </span>
              <Badge
              // className={cn(
              //   "rounded-md px-2 py-1 text-sm",
              //   area.status === "Completed"
              //     ? "bg-emerald-100 text-emerald-700"
              //     : "bg-orange-100 text-orange-700"
              // )}
              >
                {/* {area.status} */}
              </Badge>
              <motion.div
                animate={{ rotate: expanded ? 180 : 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <ChevronDown className="w-5 h-5 text-gray-600" />
              </motion.div>
            </div>
          </CardContent>

          {expanded && <Child obj={data.flats} />}
        </Card>
      ))}
    </div>
  );
}
