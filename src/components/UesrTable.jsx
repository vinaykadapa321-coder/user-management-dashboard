function UserTable({ users =[] }) {
    return (
        <table border="1" 
        cellPadding="10" cellSpacing="0" width="100%">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>

                    <th>Email</th>
                    <th>Phone</th>
                    <th>Website</th>
                </tr>
            </thead>
            <tbody>
                {users.map((user)=> (
                    <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>{user.phone}</td>
                        <td>{user.website}</td>


                    </tr>
                ))}
            </tbody>
        </table>
    );
}
export default UserTable;