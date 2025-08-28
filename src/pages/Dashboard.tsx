import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { api } from "@/lib/api";

const getToken = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

const productSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  price: z.string().min(1, "Price is required"),
  quantity: z.string().min(1, "Quantity is required"),
});

type Product = z.infer<typeof productSchema>;

const Dashboard = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [subtotal, setSubtotal] = useState(0);
  const [total, setTotal] = useState(0);
  const form = useForm<Product>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      price: "0",
      quantity: "0",
    },
  });

  const fetchProducts = async () => {
    try {
      const res = await api.get("/invoice/product/list", getToken());
      setProducts(res.data.products);
    } catch {
      console.error("Failed to fetch products");
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");
    else fetchProducts();
  }, [navigate]);

  useEffect(() => {
    console.log(products);
    setSubtotal(
      products.reduce(
        (sum, p) =>
          sum + Number.parseInt(p.price) * Number.parseInt(p.quantity),
        0
      )
    );
    setTotal(subtotal + subtotal * 0.18);
  }, [products, subtotal]);

  const onSubmit = async (product: Product) => {
    try {
      const prodData = {
        name: product.name,
        price: Number.parseInt(product.price),
        quantity: Number.parseInt(product.quantity),
      };
      const { data } = await api.post(
        "/invoice/product/add",
        prodData,
        getToken()
      );
      console.log(data);
      setProducts([...products, data.newProduct]);
      form.reset();
    } catch {
      console.error("Error adding product");
    }
  };

  const handleGeneratePDF = async () => {
    setLoading(true);
    try {
      const res = await api.get("/invoice/download", {
        responseType: "blob",
        ...getToken(),
      });
      console.log(res);
      const url = window.URL.createObjectURL(
        new Blob([res.data], { type: "application/pdf" })
      );
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "invoice.pdf");
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch {
      console.error("Failed to generate PDF");
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveProduct = async (id: string) => {
    console.log(id);
    const result = await api.delete(
      `/invoice/product/delete/${id}`,
      getToken()
    );
    if (result.status === 200) {
      setProducts(products.filter((product) => product?._id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-black text-white px-4 py-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mt-20">Add Products</h1>
        <p className="text-gray-400 mb-6 text-sm w-2xs mt-2">
          This is basic dashboard page which is used for levitation assignment
          purpose.
        </p>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 m-auto"
          >
            <FormField<Product>
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product Name</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="Enter the product name"
                      className="bg-softDark text-white"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField<Product>
              control={form.control}
              name="price"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Price</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      {...field}
                      placeholder="Enter the price"
                      className="bg-softDark text-white"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField<Product>
              control={form.control}
              name="quantity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Quantity</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      {...field}
                      placeholder="Enter the Qty"
                      className="bg-softDark text-white"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className="col-span-full md:col-span-1 bg-gray-800 text-lime-300 hover:bg-lime-300 hover:text-black md:left-[100%] relative mt-4"
            >
              Add Product ➕
            </Button>
          </form>
        </Form>

        {/* Product Table */}
        <div className="overflow-x-auto mt-6">
          <table className="w-full border-separate border-spacing-y-2 text-sm">
            <thead className="bg-gray-800 text-left">
              <tr>
                <th className="px-4 py-2">Product name</th>
                <th className="px-4 py-2">Price</th>
                <th className="px-4 py-2">Quantity</th>
                <th className="px-4 py-2"></th>
                <th className="px-4 py-2">Total Price</th>
                <th className="px-4 py-2"></th>
              </tr>
            </thead>
            <tbody className="bg-gray-900">
              {products.map((product, index) => (
                <tr key={index} className="border-b border-gray-700">
                  <td className="px-4 py-2 italic">{product?.name}</td>
                  <td className="px-4 py-2">INR {product?.price}</td>
                  <td className="px-4 py-2">{product?.quantity}</td>
                  <td className="px-4 py-2"></td>
                  <td className="px-4 py-2">
                    INR{" "}
                    {Number.parseInt(product?.price) *
                      Number.parseInt(product?.quantity)}
                  </td>
                  <td className="px-4 py-2">
                    <button
                      className="border-red-700 border-1 px-2 py-1 hover:bg-gray-700"
                      onClick={() => handleRemoveProduct(product._id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
              {products.length > 0 && (
                <>
                  <tr>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td className="px-4 py-2">Sub-Total</td>
                    <td className="px-4 py-2">INR {subtotal.toFixed(2)}</td>
                    <td className="px-4 py-2"></td>
                  </tr>
                  <tr>
                    <td></td>
                    <td></td>
                    <td></td>
                    <td className="px-4 py-2" colSpan={1}>
                      Incl + GST 18%
                    </td>
                    <td className="px-4 py-2">INR {total.toFixed(2)}</td>
                    <td className="px-4 py-2"></td>
                  </tr>
                </>
              )}
            </tbody>
          </table>
        </div>

        {/* Generate PDF */}
        <div className="mt-10">
          <Button
            onClick={handleGeneratePDF}
            className="bg-gray-800 text-lime-300 hover:bg-lime-300 hover:text-black md:left-[40%] relative mt-4 w-full md:w-auto"
            disabled={loading}
          >
            {loading ? "Generating..." : "Generate PDF Invoice"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
