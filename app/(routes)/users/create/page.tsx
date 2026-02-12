import PageTitle from "@/app/(routes)/components/UI/PageTitle";
import UserForm from "../../components/users/UserForm";

export default function page() {
  return (
    <div className="p-4 md:p-4">
      <PageTitle title="Create New User">
        Please fill in the form below to create a new user.
      </PageTitle>
      <UserForm mode="create" />
    </div>
  );
}
