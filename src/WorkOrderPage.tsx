import FloorDropdown from "./WorkOrder/FloorDropdown";

export default function WorkOrderPage() {
  const floors = [
    {
      name: "Floor 1",
      status: "Pending",
      completed: 10,
      total: 19,
      flats: [
        {
          name: "101 [1-BHK]",
          status: "Completed",
          completed: 6,
          total: 6,
          areas: [
            {
              name: "Kitchen",
              completed: 3,
              total: 3,
              status: "Completed",
              lineItems: [
                { name: "TILE-01 (sqm)", qty: 2, remarks: "-", status: "Completed" },
                { name: "PAINT-01 (sqm)", qty: 3, remarks: "-", status: "Completed" },
                { name: "LIT-02 (lit)", qty: 1, remarks: "-", status: "Completed" },
              ],
            },
            {
              name: "Common Toilet",
              completed: 3,
              total: 3,
              status: "Completed",
              lineItems: [
                { name: "TILE-01 (sqm)", qty: 2, remarks: "-", status: "Completed" },
              ],
            },
          ],
        },
      ],
    },
  ];

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Work Order Progress</h1>

      {floors.map((floor, idx) => (
        <FloorDropdown key={idx} floor={floor} />
      ))}
    </div>
  );
}
