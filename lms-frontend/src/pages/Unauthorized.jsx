export default function Unauthorized() {
  return (
    <div className="alert alert-danger text-center mt-5">
      <h4>403 - Access Denied</h4>
      <p>You do not have permission to access this page.</p>
    </div>
  );
}
