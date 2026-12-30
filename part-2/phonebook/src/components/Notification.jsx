export const Notification = ({ message, type }) => {
  if (!message) return null;

  return (
    <p className={`notification ${type ? 'success' : 'error'}`}>
      {message}
    </p>
  )
}