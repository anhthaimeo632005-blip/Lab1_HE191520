import FriendItem from './FriendItem';

function FriendList({ friends, onToggleFollow }) {
  return (
    <section className="friends" aria-label="My friends">
      <h2>My Friends</h2>
      <p>Total Friends: {friends.length}</p>
      <ul>
        {friends.map(friend => (
          <FriendItem key={friend.id} friend={friend} onToggleFollow={onToggleFollow} />
        ))}
      </ul>
    </section>
  );
}

export default FriendList;
