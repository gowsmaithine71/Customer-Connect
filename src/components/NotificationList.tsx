import useNotificationStore from "../store/notificationStore";

function NotificationList() {
  const notifications = useNotificationStore((state) =>
    state.notifications.filter((n) => !n.read)
  );

  const markAsRead = useNotificationStore((state) => state.markAsRead);
  const clearNotifications = useNotificationStore(
    (state) => state.clearNotifications
  );

  if (notifications.length === 0) {
    return <p>No unread notifications 🎉</p>;
  }

  return (
    <div>
      <h2>Unread Notifications</h2>
      <ul>
        {notifications.map((n) => (
          <li key={n.id}>
            <strong>[{n.type.toUpperCase()}]</strong> {n.message}
            <button onClick={() => markAsRead(n.id)}>
              Mark as Read
            </button>
          </li>
        ))}
      </ul>

      <button onClick={clearNotifications}>
        Clear All</button>
    </div>
  );
}

export default NotificationList;
