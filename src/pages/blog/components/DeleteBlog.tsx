/* eslint-disable @typescript-eslint/no-explicit-any */
import AlertModel from "@/components/customs/AlertModel";
import { Button } from "@/components/ui/button";
import { deleteBlog } from "@/http/blog";
import type { IBlog } from "@/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { FaTrash } from "react-icons/fa";
import { toast } from "sonner";

const DeleteBlog = ({ blog }: { blog: IBlog }) => {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const deleteMutation = useMutation({
    mutationFn: deleteBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["blogs"],
      });
    },
    onError: (error: any) => {
      console.error("Error deleting blog:", error);
      toast.error("Error deleting blog");
    },
  });

  const handleDelete = () => {
    deleteMutation.mutate(blog._id);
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
        title="Delete Blog"
        description={`Are you sure you want to delete the blog "${blog.title}" ?`}
      />
    </>
  );
};
export default DeleteBlog;
