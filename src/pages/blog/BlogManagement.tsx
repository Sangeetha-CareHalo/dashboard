import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getBlogs } from "@/http/blog";
import type { IBlog } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { FaEdit, FaEye, FaPlus } from "react-icons/fa";
import { Link } from "react-router-dom";
import DeleteBlog from "./components/DeleteBlog";

const BlogManagement = () => {
  const { data, isLoading } = useQuery<{
    blogs: IBlog[];
  }>({
    queryKey: ["blogs"],
    queryFn: async () => {
      return getBlogs();
    },
  });
  if (isLoading) {
    return <div>Loading...</div>;
  }
  return (
    <div>
      <div className="flex items-center mb-4 justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="text-xl font-medium">Blog Management</h1>
          <p>Manage your blog.</p>
        </div>
        <Button asChild>
          <Link to="/dashboard/blog-management/add">
            <FaPlus />
            Add Blog
          </Link>
        </Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow className="bg-secondary-foreground hover:bg-secondary-foreground/90">
            <TableHead>#</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data?.blogs?.map((blog, index: number) => (
            <TableRow key={blog._id}>
              <TableCell>{index + 1}</TableCell>
              <TableCell>{blog.title}</TableCell>
              <TableCell>{blog.category?.name}</TableCell>

              <TableCell className="flex gap-2 items-center">
                <div className="flex gap-2">
                  <Button size="icon" asChild>
                    <a
                      href={`${import.meta.env.VITE_WEBSITE_DOMAIN}/blog/${
                        blog.SEO?.slug
                      }`}
                      target="_blank"
                    >
                      <FaEye />
                    </a>
                  </Button>
                  <Button variant="warning" size="icon" asChild>
                    <Link to={`/dashboard/blog-management/update/${blog._id}`}>
                      <FaEdit />
                    </Link>
                  </Button>
                  <DeleteBlog blog={blog} />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
export default BlogManagement;
