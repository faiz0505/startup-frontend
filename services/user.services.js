import api from "@/lib/axios";

export const updateRole = (role) => api.patch(`/users/role`, { role });
