import { useState, useEffect } from "react";
import { getUsers } from "../api/userService";

const useUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect (()=> {
        const fetchUsers = async () => {
            try {
                const response = await getUsers();
                console.log(response);
                setUsers(response.data);
            } catch (err) {
                setError("Failed to fetch users");
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);
    return { users, loading, setUsers, error, };
};
export default useUsers;