function FriendItem({ friend, onToggleFollow }) {
  return (
    <li className="friend">
      <span>{friend.name} - {friend.age} - {friend.address}</span>
      <button type="button" onClick={() => onToggleFollow(friend.id)} aria-label={`${friend.isFollowing ? 'Unfollow' : 'Follow'} ${friend.name}`}>
        {friend.isFollowing ? 'Unfollow' : 'Follow'}
      </button>
    </li>
  );
}

export default FriendItem;
