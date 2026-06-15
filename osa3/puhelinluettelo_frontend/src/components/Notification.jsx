const Notification = ({ message, style }) => {
  if (message === null) {
    return null;
  }
  /* voisiko error messageen insline style? */
  return (
    <div style={style} className="notification">
      {message}
    </div>
  );
};

export default Notification;
