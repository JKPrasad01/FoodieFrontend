export default function AdditionalInfo({ user }) {
  return (
    <div className="mt-8">
      <h3 className="text-xl font-semibold">Additional Information</h3>
      <p>Created: {user.createdDate}</p>
      <p>Updated: {user.lastUpdateTime}</p>
    </div>
  );
}
