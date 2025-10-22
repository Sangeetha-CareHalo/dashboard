/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ImagePreview from "@/components/customs/image-preview";
import { getErrorMessage } from "@/lib/utils";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Textarea } from "@/components/ui/textarea";
import { addWebinar } from "@/http/webinar";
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

const AddWebinar = () => {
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

  const mutation = useMutation({
    mutationFn: (data: FormData) => {
      return addWebinar(data);
    },
    onSuccess: () => {
      toast.success("Webinar added successfully!");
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

    if (formData.image && formData.image !== null) {
      data.append("image", formData.image);
    }

    mutation.mutate(data);
  };

  const handleChange = (key: keyof FormState, value: string | Date | boolean) => {
    setFormData((prevData) => ({
      ...prevData,
      [key]: value,
    }));
  };

  return (
    <div>
      <div className="flex items-center mb-4 justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="text-xl font-medium">Add New Webinar</h1>
          <p>Schedule and manage your webinars</p>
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
                onDateChange={(date) => handleChange("date", date ?? new Date())}
                placeholder="Select date"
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
          />
        </div>

        <div className="flex justify-end gap-4 my-4">
          <Button disabled={mutation.isPending} type="submit">
            {mutation.isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : null}
            Schedule Webinar
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AddWebinar;
