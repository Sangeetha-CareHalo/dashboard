import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getWebinars } from "@/http/webinar";
import type { IWebinar } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { FaEdit, FaPlus, FaVideo } from "react-icons/fa";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import DeleteWebinar from "./components/DeleteWebinar";
import { convertTo12HourFormat } from "@/lib/utils";

const WebinarManagement = () => {
  const { data, isLoading } = useQuery<{
    webinars: IWebinar[];
  }>({
    queryKey: ["webinars"],
    queryFn: async () => {
      return getWebinars();
    },
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <div className="flex items-center mb-4 justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="text-xl font-medium">Webinar Management</h1>
          <p>Manage your scheduled webinars</p>
        </div>
        <Button asChild>
          <Link to="/dashboard/webinars-management/add">
            <FaPlus className="mr-2" />
            Schedule Webinar
          </Link>
        </Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow className="bg-secondary-foreground hover:bg-secondary-foreground/90">
            <TableHead>#</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Date & Time</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data?.webinars?.map((webinar, index: number) => {
            return (
              <TableRow key={webinar._id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{webinar.title}</TableCell>
                <TableCell>
                  {webinar.onDemand ? (
                    <p>On Demand</p>
                  ) : (
                    <>
                      {format(new Date(webinar.date), "PPP")} at{" "}
                      {convertTo12HourFormat(webinar.time)}
                    </>
                  )}
                </TableCell>

                <TableCell className="flex gap-2 items-center">
                  <div className="flex gap-2">
                    {webinar.link && (
                      <Button size="icon" asChild>
                        <a href={webinar.link} target="_blank" rel="noopener noreferrer">
                          <FaVideo />
                        </a>
                      </Button>
                    )}
                    <Button variant="warning" size="icon" asChild>
                      <Link to={`/dashboard/webinars-management/update/${webinar._id}`}>
                        <FaEdit />
                      </Link>
                    </Button>
                    <DeleteWebinar webinar={webinar} />
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
};

export default WebinarManagement;
