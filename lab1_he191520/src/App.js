import { useState } from 'react';
import StudentProfile from './components/StudentProfile';
import FriendList from './components/FriendList';
import student from './data/student';
import friends from './data/friends';
import './App.css';

function App() {
  const [isOnline, setIsOnline] = useState(student.isOnline);
  const [friendList, setFriendList] = useState(friends);

  function toggleFollow(id) {
    setFriendList(current => current.map(friend =>
      friend.id === id ? { ...friend, isFollowing: !friend.isFollowing } : friend
    ));
  }

  return (
    <main className="page">
      <StudentProfile student={student} isOnline={isOnline} onToggleStatus={() => setIsOnline(current => !current)} />
      <FriendList friends={friendList} onToggleFollow={toggleFollow} />
    </main>
  );
}

export default App;
