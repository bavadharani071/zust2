import { useUserStore } from './store';

function Dashboard() {
  const username = useUserStore((state) => state.username);

  return (
    <div className='db'>
      <h1>Welcome {username} </h1>
    </div>
  );
}

export default Dashboard;
