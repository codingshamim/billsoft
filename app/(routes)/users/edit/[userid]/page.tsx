import PageTitle from "@/app/(routes)/components/UI/PageTitle";
import UserForm from "@/app/(routes)/components/users/UserForm";
import { getUserById } from "../../actions/user.action";

export default async function userEditPage({
  params,
}: {
  params: { userid: string };
}) {
  const userId = params.userid;
  const userDetails = await getUserById(userId);

  if (!userDetails || !userDetails.data) {
    return (
      <div className="p-4 md:p-4 text-center text-red-500">User not found.</div>
    );
  }

  return (
    <div className="p-4 md:p-4">
      <PageTitle title="Edit your existing user">
        Please fill in the form below to edit an existing user.
      </PageTitle>
      <UserForm mode="edit" userDetails={userDetails.data} />
    </div>
  );
}
