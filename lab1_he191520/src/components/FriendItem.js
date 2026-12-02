function FriendItem({ friend, onToggleFollow }) {
  return (
    <li className="friend">
      <span>{friend.name} - {friend.age} - {friend.address}</span>
      <button
        type="button"
        className={`follow-button${friend.isFollowing ? ' is-following' : ''}`}
        onClick={() => onToggleFollow(friend.id)}
        aria-label={`${friend.isFollowing ? 'Unfollow' : 'Follow'} ${friend.name}`}
        aria-pressed={friend.isFollowing}
      >
        {friend.isFollowing ? 'Unfollow' : 'Follow'}
      </button>
    </li>
  );
}

export default FriendItem;
