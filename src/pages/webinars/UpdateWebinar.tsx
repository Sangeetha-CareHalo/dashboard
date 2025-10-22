/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ImagePreview from "@/components/customs/image-preview";
import { getWebinar, updateWebinar } from "@/http/webinar";
import { getErrorMessage } from "@/lib/utils";
import type { IWebinar } from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { Textarea } from "@/components/ui/textarea";
import { DatePicker } from "@/components/customs/DatePicker";
import { Checkbox } from "@/components/ui/checkbox";

interface FormState {
  title: string;
  description: string;
  date: Date;
  time: string;
  image: string | File | null;
  link: string;
  onDemand: boolean;
}

const UpdateWebinar = () => {
  const { id } = useParams<{ id: string }>();
  const [formData, setFormData] = useState<FormState>({
    title: "",
    description: "",
    date: new Date(),
    time: "",
    image: null,
    link: "",
    onDemand: false,
  });

  const queryClient = useQueryClient();
  const navigate = useNavigate();

  // Fetch webinar data
  const { data: webinarData, isLoading } = useQuery<IWebinar>({
    queryKey: ["webinar", id],
    queryFn: () => getWebinar(id!),
    enabled: !!id,
  });

  // Populate form when webinar data loads
  useEffect(() => {
    if (webinarData) {
      setFormData({
        title: webinarData.title,
        description: webinarData.description || "",
        date: new Date(webinarData.date),
        time: webinarData.time,
        image: webinarData.image,
        link: webinarData.link || "",
        onDemand: webinarData.onDemand,
      });
    }
  }, [webinarData]);

  const handleChange = (key: keyof FormState, value: string | Date | boolean) => {
    setFormData((prevData) => ({
      ...prevData,
      [key]: value,
    }));
  };

  const mutation = useMutation({
    mutationFn: (data: FormData) => {
      return updateWebinar(id!, data);
    },
    onSuccess: () => {
      toast.success("Webinar updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["webinars"] });
      navigate("/dashboard/webinars-management");
    },
    onError: (err: any) => {
      const { message, type } = getErrorMessage(err);
      toast.error(message, {
        description: type,
      });
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData();
    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("date", formData.date.toISOString());
    data.append("time", formData.time);
    data.append("link", formData.link);
    data.append("onDemand", String(formData.onDemand));

    // Only append image if it's a File (new image)
    if (formData.image && formData.image instanceof File) {
      data.append("image", formData.image);
    } else if (formData.image === null) {
      // Handle case where image was removed
      data.append("removeImage", "true");
    }

    mutation.mutate(data);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!webinarData) {
    return (
      <div className="flex items-center justify-center h-64">
        <p>No webinar found</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center mb-4 justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="text-xl font-medium">Update Webinar: {webinarData.title}</h1>
          <p>Edit your webinar details</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex gap-4">
          <div className="flex-1">
            <Label>Title</Label>
            <Input
              placeholder="Enter webinar title"
              value={formData.title}
              onChange={(e) => handleChange("title", e.target.value)}
              required
            />
          </div>

          <div className="flex-1">
            <Label>Registration Link</Label>
            <Input
              placeholder="Enter registration link"
              value={formData.link}
              onChange={(e) => handleChange("link", e.target.value)}
              type="url"
            />
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Checkbox
            id="onDemand"
            checked={formData.onDemand}
            onCheckedChange={(checked) => handleChange("onDemand", checked ?? false)}
            className="w-5 h-5"
          />
          <label
            htmlFor="onDemand"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            On-Demand
          </label>
        </div>
        {!formData.onDemand && (
          <div className="flex gap-4">
            <div className="flex-1">
              <Label>Date</Label>
              <DatePicker
                date={formData.date}
                onDateChange={(date) => handleChange("date", date || new Date())}
                fromDate={new Date()}
              />
            </div>

            <div className="flex-1">
              <Label>Time</Label>
              <Input
                type="time"
                value={formData.time}
                onChange={(e) => handleChange("time", e.target.value)}
                required
              />
            </div>
          </div>
        )}

        <div>
          <Label>Description</Label>
          <Textarea
            placeholder="Enter webinar description"
            value={formData.description}
            onChange={(e) => handleChange("description", e.target.value)}
            rows={5}
          />
        </div>

        <div>
          <Label>Webinar Image</Label>
          <ImagePreview
            id="webinar-image"
            image={formData.image}
            onEdit={(file) => {
              setFormData((prevData) => ({
                ...prevData,
                image: file,
              }));
            }}
            onRemove={() => {
              setFormData((prevData) => ({
                ...prevData,
                image: null,
              }));
            }}
          />
        </div>

        <div className="flex justify-end gap-4 my-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/dashboard/webinars-management")}
          >
            Cancel
          </Button>
          <Button disabled={mutation.isPending} type="submit">
            {mutation.isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : null}
            Update Webinar
          </Button>
        </div>
      </form>
    </div>
  );
};

export default UpdateWebinar;
