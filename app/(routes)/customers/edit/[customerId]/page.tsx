import CustomerForm from "@/app/(routes)/components/customers/CustomerForm";
import PageTitle from "@/app/(routes)/components/UI/PageTitle";
import { getCustomerById } from "../../actions/customer.action";

export default async function page({
  params: { customerId },
}: {
  params: { customerId: string };
}) {
  const customer = await getCustomerById(customerId);

  return (
    <div className="p-4 md:p-">
      <PageTitle title="Update Customer ">
        Here you can update your customer
      </PageTitle>
      <CustomerForm role="" mode="edit" customer={customer?.data} />
    </div>
  );
}
