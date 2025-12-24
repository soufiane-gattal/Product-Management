import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import ProductForm from "./ProductForm";
import { useProducts } from "../context/ProductContext";

export default function EditProductDialog({ open, onClose, product }) {
  const { updateProduct, fetchProducts } = useProducts();

  const handleUpdate = async (formData) => {
    try {
      await updateProduct(product._id, formData);
      fetchProducts(); 
      onClose();
    } catch (err) {
      console.error("Update product failed:", err);
    }
  };

  if (!product) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Product</DialogTitle>
        </DialogHeader>
        <ProductForm initialData={product} onSuccess={handleUpdate} />
      </DialogContent>
    </Dialog>
  );
}