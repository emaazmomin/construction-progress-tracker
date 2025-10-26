import Layout from "@/Layout/Floors";
import { useContext } from "react";
import { Button } from "@/components/ui/button";
import { AppContext } from "@/Context";
import Breadcrumb from "@/Sections/Breadcrumb";
import AreaTabs from "@/Sections/AreaTabs";
import LineItemFilter from "@/Sections/LineItemFilter";
import { toast, ToastContainer } from "react-toastify";

export default function LandingPage() {
  const { update, setUpdate, setOriginalData, layout } = useContext(AppContext);
  const breadcrumbItems = [
    "Projects",
    "Y by Sayba",
    "WORK-ORDER-Y-0016",
    "Updates",
  ];

  const triggerUpdate = () => {
    setUpdate(true);
  };

  const saveData = () => {
    const arr = JSON.parse(JSON.stringify(layout));
    setOriginalData(arr);
    setUpdate(false);
    toast.success("Task completed successfully!");
  };

  return (
    <div className="container mx-auto my-5 h-screen space-y-6">
      <Breadcrumb items={breadcrumbItems} />
      <h1 className="text-4xl">WORK-ORDER-Y-0016</h1>
      <AreaTabs />
      <LineItemFilter />
      <Layout />
      <div className="fixed bottom-10 right-7">
        {!update ? (
          <Button
            size={"lg"}
            className="cursor-pointer text-lg"
            onClick={triggerUpdate}
          >
            Update Details
          </Button>
        ) : (
          <div className="flex gap-x-5">
            <Button
              variant={"green"}
              size={"lg"}
              className="cursor-pointer text-lg"
              onClick={saveData}
            >
              Save
            </Button>
            <Button
              size={"lg"}
              variant={"secondary"}
              className="cursor-pointer text-lg border"
              onClick={() => {
                setUpdate(false);
              }}
            >
              Cancel
            </Button>
          </div>
        )}
      </div>
      <ToastContainer
        position="bottom-center"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </div>
  );
}
