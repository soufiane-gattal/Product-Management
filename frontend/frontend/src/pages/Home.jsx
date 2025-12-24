import { useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import ProductForm from "../components/ProductForm";
import ProductList from "../components/ProductList";
import ProductSkeleton from "../components/ProductSkeleton";
import { useProducts } from "../context/ProductContext";
import { toast } from "sonner";
import EditProductDialog from "../components/EditProductDialog";

export default function Home() {
  const { products, loading, addProduct, updateProduct, deleteProduct } =
    useProducts();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [editOpen, setEditOpen] = useState(false);

  const handleEdit = (product) => {
    setSelectedProduct(product);
    setEditOpen(true);
  };

  const handleDelete = async (id) => {
    try {
      await deleteProduct(id);
      toast.success("Product deleted");
    } catch {
      toast.error("Delete failed");
    }
  };

  const handleEditSuccess = async (updatedData) => {
    try {
      await updateProduct(selectedProduct._id, updatedData);
      toast.success("Product updated");
      setEditOpen(false);
      setSelectedProduct(null);
    } catch {
      toast.error("Update failed");
    }
  };

  return (
    <div className="space-y-6">
      {/* Add Product */}
      <Card>
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold mb-4">Add Product</h2>
          <ProductForm onSuccess={addProduct} />
        </CardContent>
      </Card>

      {/* Products List */}
      <Card>
        <CardContent className="p-6  ">
          <h2 className="text-lg font-semibold mb-4">
            Products List
          </h2>
          {loading ? (
            <ProductSkeleton />
          ) : (
            <ProductList
              products={products}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <EditProductDialog
        open={editOpen}
        product={selectedProduct}
        onClose={() => setEditOpen(false)}
        onSuccess={handleEditSuccess}
      />
    </div>
  );
}
