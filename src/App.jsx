import Header from "./components/Header";
import useUsers from "./hooks/useUsers";
import UserTable from "./components/UesrTable";


function App() {
  const { users, loading, error } = useUsers();
  return (
    <div>
      <Header />
        <div style={{
          padding: "20px"
        }}
        >
          {loading && <h2>loading...</h2>}
          {error && <h2>{error}</h2>}
          {!loading && !error && (
            <>
           <h2>Total: Users: {users.length}</h2>
           <UserTable users={users}/>
            </>
          )}

        </div>
      
    </div>
  );
}
export default App;