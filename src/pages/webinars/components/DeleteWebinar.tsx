/* eslint-disable @typescript-eslint/no-explicit-any */
import type { IWebinar } from "@/types";
import AlertModel from "@/components/customs/AlertModel";
import { Button } from "@/components/ui/button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { FaTrash } from "react-icons/fa";
import { toast } from "sonner";
import { deleteWebinar } from "@/http/webinar";

const DeleteWebinar = ({ webinar }: { webinar: IWebinar }) => {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const deleteMutation = useMutation({
    mutationFn: deleteWebinar,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["webinars"],
      });
    },
    onError: (error: any) => {
      console.error("Error deleting webinar:", error);
      toast.error("Error deleting webinar");
    },
  });

  const handleDelete = () => {
    deleteMutation.mutate(webinar._id);
  };
  return (
    <>
      <Button size={"icon"} variant={"destructive"} onClick={() => setIsModalOpen(true)}>
        <FaTrash />
      </Button>
      <AlertModel
        isOpen={isModalOpen}
        setIsOpen={setIsModalOpen}
        onConfirm={handleDelete}
        title="Delete Webinar"
        description={`Are you sure you want to delete the webinar "${webinar.title}" ?`}
      />
    </>
  );
};
export default DeleteWebinar;
