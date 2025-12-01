import { useForm } from "react-hook-form";
import { Card, CardHeader, CardTitle, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Textarea } from "./components/ui/textarea";

export default function AdminForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form Data:", data);
    alert("Admin Created Successfully!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 to-purple-100 p-10">
      <Card className="w-full max-w-2xl shadow-2xl rounded-2xl">
        <CardHeader>
          <CardTitle className="text-3xl font-semibold text-center text-gray-800">
            Create Admin Account
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div className="flex flex-col gap-1 col-span-2 md:col-span-1">
              <label className="font-medium">Full Name</label>
              <Input
                placeholder="Enter full name"
                {...register("name", { required: "Name is required" })}
              />
              {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1 col-span-2 md:col-span-1">
              <label className="font-medium">Email</label>
              <Input
                type="email"
                placeholder="admin@example.com"
                {...register("email", { required: "Email is required" })}
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1 col-span-2 md:col-span-1">
              <label className="font-medium">Password</label>
              <Input
                type="password"
                placeholder="••••••••"
                {...register("password", { required: "Password is required" })}
              />
              {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-1 col-span-2 md:col-span-1">
              <label className="font-medium">Phone Number</label>
              <Input
                placeholder="03XX-XXXXXXX"
                {...register("phone", { required: "Phone number is required" })}
              />
              {errors.phone && <p className="text-red-500 text-sm">{errors.phone.message}</p>}
            </div>

            {/* Address */}
            <div className="flex flex-col gap-1 col-span-2">
              <label className="font-medium">Address</label>
              <Textarea
                placeholder="Enter full address"
                {...register("address", { required: "Address is required" })}
              />
              {errors.address && <p className="text-red-500 text-sm">{errors.address.message}</p>}
            </div>

            {/* Role */}
            <div className="flex flex-col gap-1 col-span-2 md:col-span-1">
              <label className="font-medium">Role</label>
              <select
                className="border px-3 py-2 rounded-lg"
                {...register("role", { required: "Role is required" })}
              >
                <option value="">Select role</option>
                <option value="superadmin">Super Admin</option>
                <option value="editor">Editor</option>
                <option value="viewer">Viewer</option>
              </select>
              {errors.role && <p className="text-red-500 text-sm">{errors.role.message}</p>}
            </div>

            {/* Status */}
            <div className="flex flex-col gap-1 col-span-2 md:col-span-1">
              <label className="font-medium">Status</label>
              <select
                className="border px-3 py-2 rounded-lg"
                {...register("status", { required: "Status is required" })}
              >
                <option value="">Select status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
              {errors.status && <p className="text-red-500 text-sm">{errors.status.message}</p>}
            </div>

            {/* Submit Button */}
            <div className="col-span-2 mt-4">
              <Button className="w-full py-3 text-lg">Create Admin</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
