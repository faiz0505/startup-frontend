import { updateRole } from "@/services/user.services";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";

export const useUpdateRole = () => {
  return useMutation({
    mutationFn: ({ role }) => updateRole(role),

    onSuccess: () => {
      toast.success("Role updated successfully");
    },

    onError: (err) => {
      toast.error(err?.response?.data?.message || "Failed to update role");
    },
  });
};
