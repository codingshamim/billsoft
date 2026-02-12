import PageTitle from "../components/UI/PageTitle";
import UserForm from "../components/users/UserForm";

export default function page() {
  return (
    <div className="p-4 md:p-8">
      <PageTitle title="Your Profile">
        Here you can view and edit your profile information.
      </PageTitle>
      <UserForm mode="profile" />
    </div>
  );
}
