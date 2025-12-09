import { useEffect, useState, useCallback } from "react";
import { getUsersByAddedBy } from "../services/userService";

export const useUsersByAddedBy = (addedBy: string) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  // Fonction pour récupérer les utilisateurs
  const fetchUsers = useCallback(async () => {
    if (!addedBy) return;
    try {
      setLoading(true);
      const data = await getUsersByAddedBy(addedBy);
      setUsers(data);
      setError(null);
    } catch (err: any) {
      console.error(err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [addedBy]);

  // Appel au montage ou quand addedBy change
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return { data: users, loading, error, refetch: fetchUsers };
};
