import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { Context, UseSocket } from '../context/AppContext';

function Lobby() {
  const Navigate = useNavigate();
  const socket = UseSocket();
  const { users, setUsers, userData, setUserData } = useContext(Context);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(userData);
    socket.emit('user-join', userData);
    socket.on('joined', ({ success, msg }) => {
      if (success) {
        setUsers(() => [...users, userData]);
        Navigate(`/room/${userData.roomId}`);
        console.log(msg);
      }
    })
    socket.on('new-user', ({ name }) => {
      console.log(name);
    })
  }

  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4'>
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-indigo-700 mb-8">Quick Chat</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name:</label>
            <input
              type="text"
              name='name'
              id='name'
              placeholder='Enter Your Name'
              autoComplete='off'
              value={userData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              required
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="roomId" className="block text-sm font-medium text-gray-700">Room:</label>
            <input
              type="text"
              name='roomId'
              id='room'
              placeholder='Enter Your Room Id'
              autoComplete='off'
              value={userData.roomId}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Join
          </button>
        </form>
      </div>
    </div>
  )
}

export default Lobby;