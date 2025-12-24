import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { LoaderIcon } from "lucide-react";
import { useProducts } from "../context/ProductContext";

export default function ProductForm({ initialData, onSuccess }) {
  const { addProduct } = useProducts();

  const [form, setForm] = useState({
    name: "",
    price: "",
    quantity: "",
    imageFile: null,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialData) {
      setForm({
        name: initialData.name,
        price: initialData.price,
        quantity: initialData.quantity,
        imageFile: null,
      });
    }
  }, [initialData]);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (form.price === "" || isNaN(form.price) || Number(form.price) < 0)
      errs.price = "Price must be a number ≥ 0";
    if (form.quantity === "" || isNaN(form.quantity) || Number(form.quantity) < 0)
      errs.quantity = "Quantity must be a number ≥ 0";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setForm({ ...form, imageFile: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("price", form.price);
      formData.append("quantity", form.quantity);
      if (form.imageFile) formData.append("image", form.imageFile);

      await addProduct(formData);
      toast.success("Product added successfully!");
      setForm({ name: "", price: "", quantity: "", imageFile: null });
      setErrors({});
      onSuccess?.();
    } catch (err) {
      toast.error(err.response?.data?.message || "Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <Input
          name="name"
          placeholder="Product name"
          value={form.name}
          onChange={handleChange}
        />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
      </div>

      <div>
        <Input
          name="price"
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
        />
        {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price}</p>}
      </div>

      <div>
        <Input
          name="quantity"
          type="number"
          placeholder="Quantity"
          value={form.quantity}
          onChange={handleChange}
        />
        {errors.quantity && (
          <p className="text-red-500 text-sm mt-1">{errors.quantity}</p>
        )}
      </div>

      <div className="flex flex-col">
        <label className="cursor-pointer inline-block">
          <div className="inline-flex items-center justify-center px-3 py-2 border rounded-md bg-white dark:bg-zinc-800 hover:bg-gray-100 dark:hover:bg-zinc-700">
            {form.imageFile ? form.imageFile.name : "Choose Image"}
          </div>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        {form.imageFile && (
          <div className="mt-2 relative inline-block">
            <img
              src={URL.createObjectURL(form.imageFile)}
              alt="Preview"
              className="h-24 w-24 object-cover rounded-md border"
              />
            <button
              type="button"
              onClick={() => setForm({ ...form, imageFile: null })}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
            >
              ×
            </button>
          </div>
        )}
      </div>

      <Button disabled={loading}>
        {loading && <LoaderIcon className="size-4 animate-spin" />}
        {loading ? "Saving..." : "Add Product"}
      </Button>
    </form>
  );
}