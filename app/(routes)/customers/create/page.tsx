import CustomerForm from "@/app/(routes)/components/customers/CustomerForm";

import PageTitle from "../../components/UI/PageTitle";
import { getUserFromCookie } from "@/app/login/actions/login.action";

export default async function page() {
  const user = await getUserFromCookie();

  return (
    <div className="p-4 md:p-8">
      <PageTitle title="Create Customer">
        Add a new customer to the system
      </PageTitle>
      <div className="w-full">
        {" "}
        <CustomerForm role={user?.role || ""} mode="create" />
      </div>
    </div>
  );
}
