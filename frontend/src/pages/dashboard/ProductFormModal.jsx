import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ImagePlus } from "lucide-react";
import toast from "react-hot-toast";
import Modal from "../../components/ui/Modal";
import Input from "../../components/ui/Input";
import Textarea from "../../components/ui/Textarea";
import Button from "../../components/ui/Button";
import Alert from "../../components/ui/Alert";
import { productSchema } from "../../validations/shop.schema";
import { productService } from "../../services/product.service";
import { getErrorMessage } from "../../lib/api";

const MAX_IMAGE = 5 * 1024 * 1024;

// product=null => naya product, product={...} => edit
export default function ProductFormModal({ open, onClose, product }) {
  const queryClient = useQueryClient();
  const isEdit = Boolean(product);
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState("");
  const [preview, setPreview] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(productSchema) });

  // Modal khulte hi form ko product ki values se bharo
  useEffect(() => {
    if (!open) return;
    reset({
      name: product?.name ?? "",
      price: product ? String(product.price) : "",
      stock: product ? String(product.stock) : "",
      weight: product?.weight ?? "",
      description: product?.description ?? "",
    });
    setFile(null);
    setFileError("");
    setPreview(product?.image ?? "");
  }, [open, product, reset]);

  // Preview ke liye banaya object URL cleanup
  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const mutation = useMutation({
    mutationFn: (formData) => (isEdit ? productService.update(product._id, formData) : productService.create(formData)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success(isEdit ? "Product updated" : "Product added");
      onClose();
    },
  });

  const onPickFile = (e) => {
    const picked = e.target.files?.[0];
    if (!picked) return;
    if (!picked.type.startsWith("image/")) return setFileError("Choose an image file (JPG, PNG or WebP).");
    if (picked.size > MAX_IMAGE) return setFileError("Image must be 5 MB or smaller.");
    setFileError("");
    setFile(picked);
  };

  // Baqi fields galat hon tab bhi image ka error saath dikhao
  const onInvalid = () => {
    if (!isEdit && !file) setFileError("Add a product image.");
  };

  const onSubmit = (values) => {
    if (!isEdit && !file) return setFileError("Add a product image.");
    const fd = new FormData();
    Object.entries(values).forEach(([k, v]) => fd.append(k, v));
    if (file) fd.append("image", file);
    mutation.mutate(fd);
  };

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? "Edit product" : "Add product"}>
      <form onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate className="space-y-4">
        {mutation.isError && <Alert>{getErrorMessage(mutation.error, "Could not save the product.")}</Alert>}

        <div>
          <span className="mb-1.5 block text-sm font-semibold text-ink">Image</span>
          <label className="flex cursor-pointer items-center gap-4 rounded-md border border-dashed border-mist-300 p-3 hover:bg-mist-50 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brand-500">
            {preview ? (
              <img src={preview} alt="Product preview" className="size-16 rounded object-cover" />
            ) : (
              <span className="grid size-16 place-items-center rounded bg-mist-100 text-navy-700">
                <ImagePlus className="size-6" aria-hidden="true" />
              </span>
            )}
            <span className="text-sm text-muted">{file ? file.name : "Choose an image (max 5 MB)"}</span>
            <input type="file" accept="image/*" onChange={onPickFile} className="sr-only" />
          </label>
          {fileError && <p className="mt-1.5 text-sm text-red-600">{fileError}</p>}
        </div>

        <Input label="Name" error={errors.name?.message} {...register("name")} />
        <div className="grid grid-cols-2 gap-4">
          <Input label="Price (PKR)" inputMode="decimal" error={errors.price?.message} {...register("price")} />
          <Input label="Stock" inputMode="numeric" error={errors.stock?.message} {...register("stock")} />
        </div>
        <Input label="Weight" placeholder="500 g" error={errors.weight?.message} {...register("weight")} />
        <Textarea label="Description" rows={3} error={errors.description?.message} {...register("description")} />

        <div className="flex justify-end gap-3 pt-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={mutation.isPending}>
            {isEdit ? "Save changes" : "Add product"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
